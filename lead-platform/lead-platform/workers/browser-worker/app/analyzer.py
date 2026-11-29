"""Analiz orkestrasyonu: dogrula -> robots -> getir -> sinyaller -> siniflandir."""

from __future__ import annotations

import asyncio
from datetime import datetime, timezone
from typing import Any

from . import __version__
from .classify import (
    Outcome,
    Signals,
    classify_error,
    classify_http,
    extract_signals,
    is_stale,
)
from .config import Settings
from .fetcher import Fetcher, FetchResult
from .models import AnalyzeRequest, AnalyzeResponse
from .robots import RobotsChecker
from .url_safety import Resolver, UrlRejected, system_resolver, validate_url

SLOW_LOAD_MS = 8000


class Analyzer:
    def __init__(
        self,
        settings: Settings,
        fetcher: Fetcher,
        robots: RobotsChecker | None = None,
        resolver: Resolver = system_resolver,
        warnings_prefix: list[str] | None = None,
    ) -> None:
        self._s = settings
        self._fetcher = fetcher
        self._robots = robots or RobotsChecker(settings, resolver)
        self._resolver = resolver
        self._prefix = warnings_prefix or []

    @property
    def version(self) -> str:
        return f"browser-worker-{__version__} ({self._fetcher.engine})"

    async def analyze(self, req: AnalyzeRequest) -> AnalyzeResponse:
        try:
            async with asyncio.timeout(self._s.total_budget_seconds):
                return await self._analyze(req)
        except TimeoutError:
            return self._error(req, "timeout", extra=["Toplam tarama butcesi asildi."])

    # ---------------------------------------------------------------
    async def _analyze(self, req: AnalyzeRequest) -> AnalyzeResponse:
        try:
            target = await validate_url(req.website_url, self._resolver, self._s.allow_private_network)
        except UrlRejected as exc:
            return self._error(req, exc.kind, extra=[exc.message])

        if not await self._robots.allowed(target.url):
            return self._error(req, "robots_disallowed")

        home = await self._fetcher.fetch(target.url)
        if home.error_kind:
            return self._error(req, home.error_kind, home)

        signals = extract_signals(home.html or "", home.final_url or target.url,
                                  deep_text=req.analysis_profile != "basic")
        outcome = classify_http(home.status_code, signals)
        warnings = [*self._prefix, *outcome.warnings]
        evidence: dict[str, Any] = {
            "engine": self._fetcher.engine,
            "redirects": home.redirects,
            "loadMs": home.elapsed_ms,
            "textLength": signals.text_length,
        }

        if outcome.status != "Active":
            return self._build(req, outcome, home, signals, warnings, evidence, mobile="NotChecked")

        if home.final_url and _registrable(home.final_url) != _registrable(target.url):
            warnings.append("redirects_to_other_domain")
            evidence["redirectedToDomain"] = _registrable(home.final_url)
        if home.elapsed_ms > SLOW_LOAD_MS:
            warnings.append("slow_load")
        if is_stale(signals):
            warnings.append("stale_content_suspected")
            evidence["copyrightYear"] = signals.stale_year

        mobile = "NotChecked"
        if req.analysis_profile in ("standard", "deep"):
            evidence["hasVisiblePhone"] = signals.has_visible_phone
            evidence["hasVisibleEmail"] = signals.has_visible_email
            if self._fetcher.supports_mobile_check:
                m = await self._fetcher.fetch(home.final_url or target.url, mobile=True)
                if m.error_kind or m.mobile_overflow is None:
                    warnings.append("mobile_check_failed_to_run")
                else:
                    ok = (not m.mobile_overflow) and bool(m.has_viewport_meta)
                    mobile = "Passed" if ok else "Failed"
                    evidence["mobile"] = {"horizontalOverflow": m.mobile_overflow, "viewportMeta": m.has_viewport_meta}
            else:
                warnings.append("mobile_check_requires_browser")

        if req.analysis_profile == "deep":
            await self._deep(signals, home, evidence, warnings)

        return self._build(req, outcome, home, signals, warnings, evidence, mobile=mobile)

    async def _deep(self, signals: Signals, home: FetchResult, evidence: dict[str, Any], warnings: list[str]) -> None:
        pages: list[dict[str, Any]] = []
        budget = max(0, self._s.max_pages_per_business - 1)
        for kind, link in list(signals.internal_links.items())[:budget]:
            if not await self._robots.allowed(link):
                pages.append({"kind": kind, "skipped": "robots_disallowed"})
                continue
            r = await self._fetcher.fetch(link)
            entry: dict[str, Any] = {"kind": kind, "status": r.status_code, "error": r.error_kind, "loadMs": r.elapsed_ms}
            pages.append(entry)
            if r.error_kind or (r.status_code and r.status_code >= 400):
                if "broken_links" not in warnings:
                    warnings.append("broken_links")
        evidence["pages"] = pages

    # ---------------------------------------------------------------
    def _build(self, req: AnalyzeRequest, o: Outcome, home: FetchResult, s: Signals,
               warnings: list[str], evidence: dict[str, Any], *, mobile: str) -> AnalyzeResponse:
        active = o.status == "Active"
        standard = req.analysis_profile != "basic"
        return AnalyzeResponse(
            business_id=req.business_id, status=o.status, final_url=home.final_url, http_status_code=home.status_code,
            title=s.title, meta_description=s.meta_description if standard else None,
            has_contact_page=s.has_contact_page if active else None,
            has_services_page=s.has_services_page if active else None,
            has_about_page=s.has_about_page if active else None,
            has_booking_flow=s.has_booking_flow if active else None,
            mobile_viewport_check=mobile, failure_kind=o.failure_kind, confidence=o.confidence,
            warnings=warnings, evidence=evidence, analyzer_version=self.version,
            checked_at=datetime.now(timezone.utc),
        )

    def _error(self, req: AnalyzeRequest, kind: str, home: FetchResult | None = None,
               extra: list[str] | None = None) -> AnalyzeResponse:
        o = classify_error(kind)
        warnings = [*self._prefix, *o.warnings, *(extra or [])]
        return AnalyzeResponse(
            business_id=req.business_id, status=o.status, final_url=home.final_url if home else None,
            http_status_code=home.status_code if home else None, failure_kind=kind, confidence=o.confidence,
            warnings=list(dict.fromkeys(warnings)),
            evidence={"engine": self._fetcher.engine, **({"redirects": home.redirects, "loadMs": home.elapsed_ms} if home else {})},
            analyzer_version=self.version, checked_at=datetime.now(timezone.utc),
        )


def _registrable(url: str) -> str:
    from urllib.parse import urlsplit

    host = (urlsplit(url).hostname or "").lower()
    host = host[4:] if host.startswith("www.") else host
    parts = host.split(".")
    if len(parts) >= 3 and parts[-2] in {"com", "net", "org", "gov", "edu", "gen", "web", "av", "bel", "k12"}:
        return ".".join(parts[-3:])
    return ".".join(parts[-2:]) if len(parts) >= 2 else host
