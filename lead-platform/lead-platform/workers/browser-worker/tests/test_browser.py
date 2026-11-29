"""Gercek Chromium ile entegrasyon testleri (kurulu degilse atlanir).

Yerel test sunucusu 127.0.0.1'de calisir; bu yuzden allow_private_network yalnizca bu testlerde acilir.
SSRF testi ayni sunucuyu allow_private=False ile dener ve sunucuya HIC istek gitmedigini dogrular.
"""

from __future__ import annotations

import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import pytest

from app.analyzer import Analyzer
from app.config import Settings
from app.fetcher import PlaywrightFetcher
from app.models import AnalyzeRequest
from app.robots import RobotsChecker

pytestmark = pytest.mark.browser

INDEX = b"""<!doctype html><html><head><title>Test Otel</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="Test aciklamasi"></head><body>
<a href="/iletisim">Iletisim</a><a href="/hakkimizda">Hakkimizda</a><a href="/odalar">Odalar</a>
<p>""" + b"Merhaba, test sayfasina hos geldiniz. " * 20 + b"""</p></body></html>"""

WIDE = b"""<!doctype html><html><head><title>Genis Sayfa</title></head><body>
<div style="width:2400px;background:#ccc">""" + b"sabit genislik icerik " * 40 + b"""</div>
<a href="/iletisim">Iletisim</a></body></html>"""

SPA = b"""<!doctype html><html><head><title>SPA</title>
<meta name="viewport" content="width=device-width, initial-scale=1"></head><body><div id="app"></div>
<script>document.getElementById('app').innerHTML =
  '<a href="/iletisim">Iletisim</a><p>' + 'JS ile olusan icerik. '.repeat(40) + '</p>';</script></body></html>"""


class Handler(BaseHTTPRequestHandler):
    log: list[str] = []

    def log_message(self, *args):  # sessiz
        pass

    def do_GET(self):  # noqa: N802
        Handler.log.append(self.path)
        if self.path == "/robots.txt":
            self.send_response(404); self.end_headers(); return
        routes = {"/": INDEX, "/wide": WIDE, "/spa": SPA, "/iletisim": INDEX, "/hakkimizda": INDEX, "/odalar": INDEX}
        if self.path == "/slow":
            time.sleep(3)
        if self.path == "/missing":
            self.send_response(404); self.send_header("Content-Type", "text/html"); self.end_headers()
            self.wfile.write(b"<html><body>yok</body></html>"); return
        if self.path == "/file":
            self.send_response(200)
            self.send_header("Content-Type", "application/octet-stream")
            self.send_header("Content-Disposition", "attachment; filename=x.bin")
            self.end_headers(); self.wfile.write(b"\x00" * 100); return
        if self.path == "/redir1":
            self.send_response(302); self.send_header("Location", "/redir2"); self.end_headers(); return
        if self.path == "/redir2":
            self.send_response(302); self.send_header("Location", "/"); self.end_headers(); return
        body = routes.get(self.path, INDEX if self.path in ("/slow",) else None)
        if body is None:
            self.send_response(404); self.end_headers(); return
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers(); self.wfile.write(body)


@pytest.fixture
def server():
    Handler.log = []
    httpd = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    yield f"http://127.0.0.1:{httpd.server_address[1]}", Handler.log
    httpd.shutdown()


async def run(url: str, profile: str = "basic", *, allow_private: bool = True, timeout: float = 8.0):
    from playwright.async_api import async_playwright

    settings = Settings(allow_private_network=allow_private, respect_robots=True, page_timeout_seconds=timeout,
                        total_budget_seconds=40, min_request_interval_seconds=0, max_redirects=3,
                        max_pages_per_business=4)
    async with async_playwright() as pw:
        try:
            browser = await pw.chromium.launch(headless=True)
        except Exception as exc:  # noqa: BLE001
            pytest.skip(f"Chromium kurulu degil: {exc}")
        try:
            fetcher = PlaywrightFetcher(settings, browser)
            analyzer = Analyzer(settings, fetcher, RobotsChecker(settings))
            return await analyzer.analyze(AnalyzeRequest(business_id="b", website_url=url, analysis_profile=profile))
        finally:
            await browser.close()


async def test_real_browser_active_site_with_link_signals(server):
    base, _ = server
    r = await run(base + "/")
    assert (r.status, r.http_status_code, r.title) == ("Active", 200, "Test Otel")
    assert (r.has_contact_page, r.has_about_page, r.has_services_page) == (True, True, True)
    assert r.evidence["engine"] == "playwright"


async def test_javascript_rendered_content_is_seen(server):
    base, _ = server
    r = await run(base + "/spa")
    assert r.status == "Active" and r.has_contact_page is True


async def test_mobile_check_passes_for_responsive_and_fails_for_overflowing_pages(server):
    base, _ = server
    ok = await run(base + "/", "standard")
    assert ok.mobile_viewport_check == "Passed"
    assert ok.meta_description == "Test aciklamasi"
    bad = await run(base + "/wide", "standard")
    assert bad.mobile_viewport_check == "Failed"


async def test_404_and_redirect_chain(server):
    base, _ = server
    missing = await run(base + "/missing")
    assert (missing.status, missing.failure_kind, missing.http_status_code) == ("Inaccessible", "http_404", 404)
    chained = await run(base + "/redir1")
    assert chained.status == "Active" and chained.evidence["redirects"] == 2


async def test_timeout_is_reported(server):
    base, _ = server
    r = await run(base + "/slow", timeout=1.0)
    assert (r.status, r.failure_kind) == ("Inaccessible", "timeout")


async def test_download_is_never_executed(server):
    base, _ = server
    r = await run(base + "/file")
    assert r.status in {"Unverified", "Inaccessible"}  # indirme baslatilmaz/calistirilmaz


async def test_ssrf_protection_blocks_local_server_when_private_not_allowed(server):
    base, log = server
    # Rastgele port izinli listede degil -> reddedilir; sunucuya hicbir istek gitmez.
    r = await run(base + "/", allow_private=False)
    assert r.status == "Unverified" and r.failure_kind in {"invalid_url", "blocked_ssrf"}
    # Izinli portta loopback: ozel adres oldugu icin blocked_ssrf.
    r2 = await run("http://127.0.0.1:8080/", allow_private=False)
    assert (r2.status, r2.failure_kind) == ("Unverified", "blocked_ssrf")
    assert log == []  # test sunucusuna hicbir istek gitmedi


async def test_dns_nxdomain_against_real_resolver():
    r = await run("https://this-domain-does-not-exist-9f8e7d.invalid/", allow_private=False)
    assert r.failure_kind in {"dns_nxdomain", "dns_error"}
    assert r.status == "Inaccessible"
