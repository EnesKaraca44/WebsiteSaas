from fastapi.testclient import TestClient

from app.config import Settings
from app.fetcher import FetchResult
from app.main import create_app

HOME = (
    "<html><head><title>Akasya Otel</title></head><body><a href='/iletisim'>Iletisim</a>"
    "<p>" + "Merhaba dunya. " * 50 + "</p></body></html>"
)


class FakeFetcher:
    supports_mobile_check = False
    engine = "fake"

    def __init__(self) -> None:
        self.calls: list[str] = []

    async def fetch(self, url: str, *, mobile: bool = False) -> FetchResult:  # noqa: ARG002
        self.calls.append(url)
        return FetchResult(200, url, HOME, "text/html", 0, 12)


async def public_resolver(host: str, port: int):  # noqa: ARG001
    return ["93.184.216.34"]


def client(secret: str = "s3cret"):
    fetcher = FakeFetcher()
    settings = Settings(shared_secret=secret, respect_robots=False, min_request_interval_seconds=0)
    app = create_app(settings, fetcher, resolver=public_resolver)
    return TestClient(app), fetcher


BODY = {"businessId": "b-1", "websiteUrl": "https://akasya.example/", "analysisProfile": "basic"}


def test_health():
    with client()[0] as c:
        assert c.get("/health").json()["status"] == "ok"


def test_token_is_required_and_compared_strictly():
    with client()[0] as c:
        assert c.post("/analyze", json=BODY).status_code == 401
        assert c.post("/analyze", json=BODY, headers={"X-Worker-Token": "wrong"}).status_code == 401
        assert c.post("/analyze", json=BODY, headers={"X-Worker-Token": "s3cret"}).status_code == 200


def test_contract_is_camel_case_and_matches_backend_expectations():
    with client()[0] as c:
        r = c.post("/analyze", json=BODY, headers={"X-Worker-Token": "s3cret"}).json()
    for key in ("businessId", "status", "finalUrl", "httpStatusCode", "title", "hasContactPage", "hasServicesPage",
                "hasAboutPage", "mobileViewportCheck", "failureKind", "confidence", "warnings", "evidence",
                "analyzerVersion", "checkedAt"):
        assert key in r, key
    assert (r["businessId"], r["status"], r["title"], r["hasContactPage"]) == ("b-1", "Active", "Akasya Otel", True)
    assert r["status"] in {"Active", "Inaccessible", "Unverified"}  # NotFound yalnizca backend'de


def test_invalid_payload_is_422():
    with client()[0] as c:
        h = {"X-Worker-Token": "s3cret"}
        assert c.post("/analyze", json={**BODY, "analysisProfile": "ultra"}, headers=h).status_code == 422
        assert c.post("/analyze", json={"businessId": "x"}, headers=h).status_code == 422
        assert c.post("/analyze", json={**BODY, "websiteUrl": ""}, headers=h).status_code == 422


def test_unsafe_urls_return_unverified_and_never_reach_the_fetcher():
    c, fetcher = client()
    with c:
        for url in ("http://127.0.0.1/", "http://169.254.169.254/latest/meta-data/", "file:///etc/passwd"):
            r = c.post("/analyze", json={**BODY, "websiteUrl": url}, headers={"X-Worker-Token": "s3cret"}).json()
            assert r["status"] == "Unverified"
            assert r["failureKind"] in {"blocked_ssrf", "invalid_url"}
    assert fetcher.calls == []


def test_without_configured_secret_requests_are_accepted_for_local_dev():
    with client(secret="")[0] as c:
        assert c.post("/analyze", json=BODY).status_code == 200
