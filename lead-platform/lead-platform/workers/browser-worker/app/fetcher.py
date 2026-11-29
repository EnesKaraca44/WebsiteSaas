"""Sayfa getirme katmani. Iki uygulama:

- HttpxFetcher: DNS->IP sabitleme (pinning) ile; her yonlendirme adiminda yeniden dogrulama. DNS rebinding'e karsi
  baglanti dogrulanan IP'ye yapilir (TLS icin SNI/dogrulama orijinal host adiyla).
- PlaywrightFetcher: gercek Chromium; her ag istegi route ile dogrulanir. Chromium baglanti sirasinda tekrar
  cozumleme yapar; bu nedenle DNS rebinding icin kalan (dar) bir zaman penceresi vardir (docs/SECURITY.md).
"""

from __future__ import annotations

import asyncio
import ssl
import time
from dataclasses import dataclass
from typing import Protocol
from urllib.parse import urljoin

import httpx

from .config import Settings
from .url_safety import Resolver, UrlRejected, system_resolver, validate_url


@dataclass
class FetchResult:
    status_code: int | None = None
    final_url: str | None = None
    html: str | None = None
    content_type: str | None = None
    redirects: int = 0
    elapsed_ms: int = 0
    error_kind: str | None = None
    mobile_overflow: bool | None = None
    has_viewport_meta: bool | None = None


class Fetcher(Protocol):
    supports_mobile_check: bool
    engine: str

    async def fetch(self, url: str, *, mobile: bool = False) -> FetchResult: ...


class HostThrottle:
    """Ayni host'a minimum istek araligi (nazik tarama)."""

    def __init__(self, min_interval: float) -> None:
        self._min = min_interval
        self._last: dict[str, float] = {}
        self._lock = asyncio.Lock()

    async def wait(self, host: str) -> None:
        if self._min <= 0:
            return
        async with self._lock:
            now = time.monotonic()
            wait = self._last.get(host, 0) + self._min - now
            if wait > 0:
                await asyncio.sleep(wait)
            self._last[host] = time.monotonic()


def _is_html(content_type: str | None) -> bool:
    if not content_type:
        return True  # bilinmiyorsa govdeye bakilir
    ct = content_type.lower()
    return "html" in ct or "xml" in ct or "text/plain" in ct


class HttpxFetcher:
    supports_mobile_check = False
    engine = "httpx"

    def __init__(
        self,
        settings: Settings,
        resolver: Resolver = system_resolver,
        transport: httpx.AsyncBaseTransport | None = None,
        throttle: HostThrottle | None = None,
    ) -> None:
        self._s = settings
        self._resolver = resolver
        self._transport = transport
        self._throttle = throttle or HostThrottle(settings.min_request_interval_seconds)

    async def fetch(self, url: str, *, mobile: bool = False) -> FetchResult:  # noqa: ARG002
        started = time.monotonic()
        current = url
        redirects = 0
        timeout = httpx.Timeout(self._s.page_timeout_seconds)
        headers_base = {
            "User-Agent": self._s.user_agent,
            "Accept": "text/html,application/xhtml+xml;q=0.9,*/*;q=0.5",
            "Accept-Language": "tr,en;q=0.8",
        }
        async with httpx.AsyncClient(
            transport=self._transport, timeout=timeout, follow_redirects=False, trust_env=False
        ) as client:
            while True:
                try:
                    target = await validate_url(current, self._resolver, self._s.allow_private_network)
                except UrlRejected as exc:
                    return FetchResult(final_url=current, redirects=redirects, error_kind=exc.kind,
                                       elapsed_ms=_ms(started))
                await self._throttle.wait(target.host)

                ip = target.ips[0]
                ip_host = f"[{ip}]" if ":" in ip else ip
                default_port = 443 if target.scheme == "https" else 80
                netloc = ip_host if target.port == default_port else f"{ip_host}:{target.port}"
                pinned = f"{target.scheme}://{netloc}{target.path_query}"
                host_header = target.host if target.port == default_port else f"{target.host}:{target.port}"
                try:
                    async with client.stream(
                        "GET", pinned, headers={**headers_base, "Host": host_header},
                        extensions={"sni_hostname": target.host},
                    ) as resp:
                        if resp.status_code in (301, 302, 303, 307, 308) and "location" in resp.headers:
                            redirects += 1
                            if redirects > self._s.max_redirects:
                                return FetchResult(final_url=current, redirects=redirects,
                                                   error_kind="too_many_redirects", elapsed_ms=_ms(started))
                            current = urljoin(current, resp.headers["location"])
                            continue
                        ctype = resp.headers.get("content-type")
                        body = bytearray()
                        async for chunk in resp.aiter_bytes():
                            body.extend(chunk)
                            if len(body) > self._s.max_body_bytes:
                                return FetchResult(resp.status_code, current, None, ctype, redirects,
                                                   _ms(started), error_kind="too_large")
                        if not _is_html(ctype) and resp.status_code < 400:
                            return FetchResult(resp.status_code, current, None, ctype, redirects,
                                               _ms(started), error_kind="non_html")
                        encoding = resp.encoding or "utf-8"
                        text = bytes(body).decode(encoding, errors="replace")
                        return FetchResult(resp.status_code, current, text, ctype, redirects, _ms(started))
                except (httpx.ConnectTimeout, httpx.ReadTimeout, httpx.PoolTimeout, httpx.WriteTimeout):
                    return FetchResult(final_url=current, redirects=redirects, error_kind="timeout", elapsed_ms=_ms(started))
                except httpx.ConnectError as exc:
                    kind = "tls_error" if _is_tls(exc) else "connection_error"
                    return FetchResult(final_url=current, redirects=redirects, error_kind=kind, elapsed_ms=_ms(started))
                except (httpx.RemoteProtocolError, httpx.ReadError, httpx.NetworkError):
                    return FetchResult(final_url=current, redirects=redirects, error_kind="connection_error", elapsed_ms=_ms(started))
                except ssl.SSLError:
                    return FetchResult(final_url=current, redirects=redirects, error_kind="tls_error", elapsed_ms=_ms(started))


def _is_tls(exc: BaseException) -> bool:
    cur: BaseException | None = exc
    while cur is not None:
        if isinstance(cur, ssl.SSLError):
            return True
        cur = cur.__cause__ or cur.__context__
    return "ssl" in str(exc).lower() or "certificate" in str(exc).lower()


def _ms(started: float) -> int:
    return int((time.monotonic() - started) * 1000)


class PlaywrightFetcher:
    supports_mobile_check = True
    engine = "playwright"

    BLOCKED_RESOURCES = {"media", "font", "websocket", "image"}

    def __init__(self, settings: Settings, browser, resolver: Resolver = system_resolver,
                 throttle: HostThrottle | None = None) -> None:
        self._s = settings
        self._browser = browser
        self._resolver = resolver
        self._throttle = throttle or HostThrottle(settings.min_request_interval_seconds)

    async def fetch(self, url: str, *, mobile: bool = False) -> FetchResult:
        started = time.monotonic()
        blocked: dict[str, str] = {}
        host_cache: dict[str, str | None] = {}

        context_args: dict = {
            "user_agent": self._s.user_agent,
            "accept_downloads": False,
            "service_workers": "block",
            "java_script_enabled": True,
            "locale": "tr-TR",
            "permissions": [],
        }
        if mobile:
            context_args.update({"viewport": {"width": 390, "height": 844}, "is_mobile": True,
                                 "has_touch": True, "device_scale_factor": 2})
        else:
            context_args["viewport"] = {"width": 1366, "height": 768}
        context = await self._browser.new_context(**context_args)

        async def route_handler(route) -> None:
            request = route.request
            if request.resource_type in self.BLOCKED_RESOURCES:
                await route.abort()
                return
            req_url = request.url
            if req_url.startswith(("data:", "blob:", "about:")):
                await route.continue_()
                return
            key = req_url.split("/")[2] if "://" in req_url else req_url
            if key not in host_cache:
                try:
                    await validate_url(req_url, self._resolver, self._s.allow_private_network)
                    host_cache[key] = None
                except UrlRejected as exc:
                    host_cache[key] = exc.kind
            kind = host_cache[key]
            if kind is not None:
                blocked.setdefault("main" if request.is_navigation_request() else "sub", kind)
                await route.abort()
                return
            if request.is_navigation_request():
                await self._throttle.wait(key)
            await route.continue_()

        await context.route("**/*", route_handler)
        page = await context.new_page()
        page.on("download", lambda d: asyncio.ensure_future(d.cancel()))
        timeout_ms = int(self._s.page_timeout_seconds * 1000)
        try:
            response = await page.goto(url, wait_until="domcontentloaded", timeout=timeout_ms)
            try:
                await page.wait_for_load_state("networkidle", timeout=min(4000, timeout_ms))
            except Exception:  # noqa: BLE001 - networkidle opsiyonel
                pass
            status = response.status if response else None
            redirects = 0
            req = response.request if response else None
            while req is not None and req.redirected_from is not None:
                redirects += 1
                req = req.redirected_from
            ctype = (await response.header_value("content-type")) if response else None
            if redirects > self._s.max_redirects:
                return FetchResult(status, page.url, None, ctype, redirects, _ms(started), "too_many_redirects")
            if not _is_html(ctype) and (status or 0) < 400:
                return FetchResult(status, page.url, None, ctype, redirects, _ms(started), "non_html")
            html = await page.content()
            if len(html.encode("utf-8", errors="ignore")) > self._s.max_body_bytes:
                html = html[: self._s.max_body_bytes]
            overflow = viewport = None
            if mobile:
                overflow = await page.evaluate(
                    "document.documentElement.scrollWidth > window.innerWidth + 1")
                viewport = await page.evaluate("!!document.querySelector('meta[name=viewport]')")
            return FetchResult(status, page.url, html, ctype, redirects, _ms(started),
                               mobile_overflow=overflow, has_viewport_meta=viewport)
        except Exception as exc:  # noqa: BLE001 - Playwright hatalari metin tabanli ayrilir
            return FetchResult(final_url=url, elapsed_ms=_ms(started), error_kind=_map_playwright_error(exc, blocked))
        finally:
            await context.close()


def _map_playwright_error(exc: Exception, blocked: dict[str, str]) -> str:
    if "main" in blocked:
        return blocked["main"]
    msg = str(exc)
    name = type(exc).__name__
    if "TimeoutError" in name or "Timeout" in msg:
        return "timeout"
    if "ERR_NAME_NOT_RESOLVED" in msg:
        return "dns_nxdomain"
    if "ERR_TOO_MANY_REDIRECTS" in msg:
        return "too_many_redirects"
    if "ERR_CERT" in msg or "ERR_SSL" in msg or "SSL" in msg:
        return "tls_error"
    if "ERR_CONNECTION_TIMED_OUT" in msg or "ERR_TIMED_OUT" in msg:
        return "timeout"
    if "ERR_ABORTED" in msg and "sub" in blocked:
        return blocked["sub"]
    return "connection_error"
