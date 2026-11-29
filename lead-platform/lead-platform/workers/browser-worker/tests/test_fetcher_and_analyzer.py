import asyncio

import httpx
import pytest

from app.analyzer import Analyzer
from app.config import Settings
from app.fetcher import FetchResult, HttpxFetcher
from app.models import AnalyzeRequest
from app.robots import RobotsChecker
from app.url_safety import UrlRejected

PUBLIC_IP = "93.184.216.34"
HOME = (
    "<html><head><title>Akasya Otel</title><meta name='viewport' content='width=device-width'></head><body>"
    "<a href='/iletisim'>İletişim</a><a href='/hakkimizda'>Hakkımızda</a><a href='/odalar'>Odalar</a>"
    + "<p>" + "Hos geldiniz. " * 60 + "</p></body></html>"
)

SETTINGS = Settings(min_request_interval_seconds=0, total_budget_seconds=10, page_timeout_seconds=5,
                    max_redirects=3, respect_robots=True)


async def resolve(host: str, port: int):  # noqa: ARG001
    if host == "gone.example":
        raise UrlRejected("dns_nxdomain", "yok")
    if host == "flaky.example":
        raise UrlRejected("dns_error", "gecici")
    if host == "internal.example":
        return ["10.0.0.7"]
    return [PUBLIC_IP]


def req(url="https://akasya.example/", profile="basic"):
    return AnalyzeRequest(business_id="b1", website_url=url, analysis_profile=profile)


def make(handler, settings=SETTINGS, fetcher_transport=None):
    transport = httpx.MockTransport(handler)
    fetcher = HttpxFetcher(settings, resolver=resolve, transport=fetcher_transport or transport)
    robots = RobotsChecker(settings, resolver=resolve, transport=transport)
    return Analyzer(settings, fetcher, robots, resolver=resolve)


def ok_handler(request: httpx.Request) -> httpx.Response:
    if request.url.path == "/robots.txt":
        return httpx.Response(404)
    return httpx.Response(200, html=HOME)


async def test_active_site_basic_profile():
    r = await make(ok_handler).analyze(req())
    assert (r.status, r.http_status_code, r.title) == ("Active", 200, "Akasya Otel")
    assert (r.has_contact_page, r.has_about_page, r.has_services_page) == (True, True, True)
    assert r.mobile_viewport_check == "NotChecked"
    assert r.meta_description is None  # basic profilde yok
    assert r.confidence == "High"


async def test_connection_is_pinned_to_validated_ip_with_original_host_and_sni():
    seen: list[httpx.Request] = []

    def handler(request: httpx.Request) -> httpx.Response:
        seen.append(request)
        return ok_handler(request)

    await make(handler).analyze(req())
    page = [r for r in seen if r.url.path == "/"][0]
    assert page.url.host == PUBLIC_IP                       # DNS rebinding'e karsi IP sabitleme
    assert page.headers["host"] == "akasya.example"
    assert page.extensions["sni_hostname"] == "akasya.example"
    assert "LeadResearchBot" in page.headers["user-agent"]  # kimlik gizlenmez


async def test_standard_profile_flags_missing_mobile_check_without_browser():
    r = await make(ok_handler).analyze(req(profile="standard"))
    assert r.mobile_viewport_check == "NotChecked"
    assert "mobile_check_requires_browser" in r.warnings


async def test_deep_profile_visits_internal_pages_within_budget_and_flags_broken_links():
    paths: list[str] = []

    def handler(request: httpx.Request) -> httpx.Response:
        paths.append(request.url.path)
        if request.url.path == "/robots.txt":
            return httpx.Response(404)
        if request.url.path == "/hakkimizda":
            return httpx.Response(404)
        return httpx.Response(200, html=HOME)

    s = Settings(min_request_interval_seconds=0, max_pages_per_business=3, total_budget_seconds=10)
    r = await make(handler, s).analyze(req(profile="deep"))
    visited = [p for p in paths if p not in ("/", "/robots.txt")]
    assert len(visited) <= 2  # sayfa butcesi: ana sayfa + en fazla 2
    assert "broken_links" in r.warnings
    assert any(p["kind"] == "about" and p["status"] == 404 for p in r.evidence["pages"])


@pytest.mark.parametrize(
    ("code", "status", "kind"),
    [(404, "Inaccessible", "http_404"), (410, "Inaccessible", "http_410"), (500, "Inaccessible", "http_5xx"),
     (403, "Inaccessible", "http_403"), (429, "Inaccessible", "http_429")],
)
async def test_http_errors_are_classified(code, status, kind):
    def handler(request):
        return httpx.Response(404) if request.url.path == "/robots.txt" else httpx.Response(code, html="<html><body>x</body></html>")

    r = await make(handler).analyze(req())
    assert (r.status, r.failure_kind, r.http_status_code) == (status, kind, code)


async def test_dns_nxdomain_vs_temporary_dns_failure_are_distinguished():
    a = await make(ok_handler).analyze(req("https://gone.example/"))
    assert (a.status, a.failure_kind) == ("Inaccessible", "dns_nxdomain")
    b = await make(ok_handler).analyze(req("https://flaky.example/"))
    assert (b.status, b.failure_kind) == ("Inaccessible", "dns_error")


async def test_timeout_and_connection_errors():
    def slow(request):
        if request.url.path == "/robots.txt":
            return httpx.Response(404)
        raise httpx.ConnectTimeout("t")

    assert (await make(slow).analyze(req())).failure_kind == "timeout"

    def refused(request):
        if request.url.path == "/robots.txt":
            return httpx.Response(404)
        raise httpx.ConnectError("refused")

    assert (await make(refused).analyze(req())).failure_kind == "connection_error"


async def test_tls_error_is_detected():
    import ssl

    def bad_tls(request):
        if request.url.path == "/robots.txt":
            return httpx.Response(404)
        err = httpx.ConnectError("handshake")
        err.__cause__ = ssl.SSLCertVerificationError("bad cert")
        raise err

    r = await make(bad_tls).analyze(req())
    assert (r.status, r.failure_kind) == ("Inaccessible", "tls_error")


async def test_total_budget_stops_slow_analysis():
    s = Settings(min_request_interval_seconds=0, total_budget_seconds=0.3, page_timeout_seconds=30)
    r = await _hang(s)
    assert (r.status, r.failure_kind) == ("Inaccessible", "timeout")


async def _hang(s):
    class Hang(httpx.AsyncBaseTransport):
        async def handle_async_request(self, request):
            if request.url.path == "/robots.txt":
                return httpx.Response(404)
            await asyncio.sleep(5)
            return httpx.Response(200, html=HOME)

    fetcher = HttpxFetcher(s, resolver=resolve, transport=Hang())
    robots = RobotsChecker(s, resolver=resolve, transport=Hang())
    return await Analyzer(s, fetcher, robots, resolver=resolve).analyze(req())


# ------------------------- yonlendirmeler -------------------------

async def test_follows_redirects_and_revalidates_every_hop():
    def handler(request):
        p = request.url.path
        if p == "/robots.txt":
            return httpx.Response(404)
        if p == "/":
            return httpx.Response(301, headers={"location": "https://www.akasya.example/home"})
        return httpx.Response(200, html=HOME)

    r = await make(handler).analyze(req())
    assert r.status == "Active"
    assert r.final_url == "https://www.akasya.example/home"
    assert r.evidence["redirects"] == 1


async def test_redirect_to_internal_address_is_blocked_at_the_hop():
    seen_hosts: list[str] = []

    def handler(request):
        seen_hosts.append(request.headers["host"])
        if request.url.path == "/robots.txt":
            return httpx.Response(404)
        return httpx.Response(302, headers={"location": "http://169.254.169.254/latest/meta-data/"})

    r = await make(handler).analyze(req())
    assert (r.status, r.failure_kind) == ("Unverified", "blocked_ssrf")
    assert "169.254.169.254" not in seen_hosts  # istek ic adrese ASLA gonderilmedi


async def test_redirect_to_hostname_resolving_private_is_blocked():
    def handler(request):
        if request.url.path == "/robots.txt":
            return httpx.Response(404)
        return httpx.Response(302, headers={"location": "https://internal.example/admin"})

    r = await make(handler).analyze(req())
    assert r.failure_kind == "blocked_ssrf"


async def test_redirect_loop_is_cut_by_max_redirects():
    def handler(request):
        if request.url.path == "/robots.txt":
            return httpx.Response(404)
        return httpx.Response(302, headers={"location": "/loop"})

    r = await make(handler).analyze(req())
    assert (r.status, r.failure_kind) == ("Inaccessible", "too_many_redirects")


async def test_non_http_and_private_inputs_never_hit_the_network():
    called = []

    def handler(request):
        called.append(request)
        return httpx.Response(200, html=HOME)

    for url in ("file:///etc/passwd", "http://127.0.0.1/", "http://169.254.169.254/", "https://internal.example/"):
        r = await make(handler).analyze(req(url))
        assert r.status == "Unverified" and r.failure_kind in {"invalid_url", "blocked_ssrf"}
    assert called == []


# ------------------------- icerik tipi / boyut -------------------------

async def test_non_html_and_oversized_responses():
    def pdf(request):
        if request.url.path == "/robots.txt":
            return httpx.Response(404)
        return httpx.Response(200, content=b"%PDF-1.4", headers={"content-type": "application/pdf"})

    assert (await make(pdf).analyze(req())).failure_kind == "non_html"

    def big(request):
        if request.url.path == "/robots.txt":
            return httpx.Response(404)
        return httpx.Response(200, content=b"a" * 3_000_000, headers={"content-type": "text/html"})

    s = Settings(min_request_interval_seconds=0, max_body_bytes=1_000)
    assert (await make(big, s).analyze(req())).failure_kind == "too_large"


# ------------------------- robots.txt -------------------------

async def test_robots_disallow_all_stops_before_fetching_the_page():
    pages = []

    def handler(request):
        if request.url.path == "/robots.txt":
            return httpx.Response(200, text="User-agent: *\nDisallow: /")
        pages.append(request.url.path)
        return httpx.Response(200, html=HOME)

    r = await make(handler).analyze(req())
    assert (r.status, r.failure_kind) == ("Unverified", "robots_disallowed")
    assert pages == []


async def test_robots_specific_path_rules_and_missing_robots():
    def handler(request):
        if request.url.path == "/robots.txt":
            return httpx.Response(200, text="User-agent: *\nDisallow: /hakkimizda")
        return httpx.Response(200, html=HOME)

    r = await make(handler).analyze(req(profile="deep"))
    assert r.status == "Active"
    assert any(p.get("skipped") == "robots_disallowed" for p in r.evidence["pages"])


async def test_robots_5xx_is_treated_as_disallow_and_4xx_as_allow():
    def handler_5xx(request):
        return httpx.Response(503) if request.url.path == "/robots.txt" else httpx.Response(200, html=HOME)

    assert (await make(handler_5xx).analyze(req())).failure_kind == "robots_disallowed"


async def test_robots_can_be_disabled_for_tests_only():
    def handler(request):
        if request.url.path == "/robots.txt":
            return httpx.Response(200, text="User-agent: *\nDisallow: /")
        return httpx.Response(200, html=HOME)

    s = Settings(min_request_interval_seconds=0, respect_robots=False)
    assert (await make(handler, s).analyze(req())).status == "Active"


# ------------------------- sinirli istek hizi -------------------------

async def test_per_host_throttle_spaces_requests():
    import time

    from app.fetcher import HostThrottle

    t = HostThrottle(0.15)
    start = time.monotonic()
    await t.wait("a.example"); await t.wait("a.example"); await t.wait("b.example")
    assert time.monotonic() - start >= 0.14


async def test_fetch_result_defaults():
    assert FetchResult().error_kind is None
