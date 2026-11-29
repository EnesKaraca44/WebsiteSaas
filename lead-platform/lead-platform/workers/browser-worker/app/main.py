"""FastAPI uygulamasi: POST /analyze, GET /health."""

from __future__ import annotations

import asyncio
import hmac
import json
import logging
import sys
import time
import uuid
from contextlib import asynccontextmanager

from fastapi import FastAPI, Header, HTTPException, Request

from .analyzer import Analyzer
from .config import Settings
from .fetcher import Fetcher, HostThrottle, HttpxFetcher, PlaywrightFetcher
from .models import AnalyzeRequest, AnalyzeResponse
from .robots import RobotsChecker
from .url_safety import Resolver, system_resolver


class JsonFormatter(logging.Formatter):
    def format(self, record: logging.LogRecord) -> str:
        payload = {
            "timestamp": time.strftime("%Y-%m-%dT%H:%M:%S", time.gmtime(record.created)) + "Z",
            "level": record.levelname,
            "service": "browser-worker",
            "message": record.getMessage(),
        }
        for key in ("correlationId", "businessId", "operation", "durationMs", "result", "errorCode"):
            if hasattr(record, key):
                payload[key] = getattr(record, key)
        if record.exc_info:
            payload["exception"] = self.formatException(record.exc_info)
        return json.dumps(payload, ensure_ascii=False)


def _configure_logging() -> logging.Logger:
    handler = logging.StreamHandler(sys.stdout)
    handler.setFormatter(JsonFormatter())
    logger = logging.getLogger("worker")
    logger.handlers = [handler]
    logger.setLevel(logging.INFO)
    logger.propagate = False
    return logger


def create_app(settings: Settings | None = None, fetcher: Fetcher | None = None,
               resolver: Resolver = system_resolver) -> FastAPI:
    settings = settings or Settings.from_env()
    log = _configure_logging()
    state: dict = {"fetcher": fetcher, "browser": None, "pw": None, "prefix": []}
    semaphore = asyncio.Semaphore(max(1, settings.max_concurrent))

    @asynccontextmanager
    async def lifespan(_: FastAPI):
        if state["fetcher"] is None:
            if settings.engine == "playwright":
                try:
                    from playwright.async_api import async_playwright

                    pw = await async_playwright().start()
                    args = ["--no-sandbox"] if settings.no_sandbox else []
                    browser = await pw.chromium.launch(headless=True, args=args)
                    state.update(pw=pw, browser=browser)
                    state["fetcher"] = PlaywrightFetcher(settings, browser, resolver=resolver,
                                                       throttle=HostThrottle(settings.min_request_interval_seconds))
                    log.info("Playwright Chromium baslatildi")
                except Exception as exc:  # noqa: BLE001
                    log.error(f"Chromium baslatilamadi, httpx motoruna dusuldu: {exc}")
                    state["fetcher"] = HttpxFetcher(settings, resolver=resolver)
                    state["prefix"] = ["browser_unavailable_httpx_fallback"]
            else:
                state["fetcher"] = HttpxFetcher(settings, resolver=resolver)
        if not settings.shared_secret:
            log.warning("WORKER_SHARED_SECRET tanimli degil; /analyze kimlik dogrulamasiz (yalnizca yerel gelistirme icin).")
        yield
        if state["browser"] is not None:
            await state["browser"].close()
            await state["pw"].stop()

    app = FastAPI(title="Browser Analysis Worker", version="1.0.0", lifespan=lifespan)

    @app.get("/health")
    async def health() -> dict:
        f = state["fetcher"]
        return {"status": "ok", "engine": f.engine if f else "starting"}

    @app.post("/analyze", response_model=AnalyzeResponse, response_model_by_alias=True)
    async def analyze(
        body: AnalyzeRequest,
        request: Request,
        x_worker_token: str | None = Header(default=None),
    ) -> AnalyzeResponse:
        if settings.shared_secret and not hmac.compare_digest(x_worker_token or "", settings.shared_secret):
            raise HTTPException(status_code=401, detail="Gecersiz worker token.")
        cid = request.headers.get("x-correlation-id") or uuid.uuid4().hex
        started = time.monotonic()
        async with semaphore:
            analyzer = Analyzer(settings, state["fetcher"], RobotsChecker(settings, resolver), resolver=resolver,
                                warnings_prefix=state["prefix"])
            result = await analyzer.analyze(body)
        log.info(
            "analiz tamamlandi",
            extra={"correlationId": cid, "businessId": body.business_id, "operation": "analyze",
                   "durationMs": int((time.monotonic() - started) * 1000), "result": result.status,
                   "errorCode": result.failure_kind},
        )
        return result

    return app


app = create_app()
