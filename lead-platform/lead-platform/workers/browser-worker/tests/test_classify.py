import pytest

from app.classify import classify_error, classify_http, extract_signals, is_stale

PAGE = """
<html><head><title> Akasya  Otel </title>
<meta name="description" content="Konya'nin butik oteli">
<meta name="viewport" content="width=device-width, initial-scale=1">
</head><body>
<nav>
 <a href="/iletisim">İletişim</a>
 <a href="/hakkimizda">Hakkımızda</a>
 <a href="/odalar">Odalarımız</a>
 <a href="/rezervasyon">Online Rezervasyon</a>
 <a href="https://instagram.com/x">Instagram</a>
</nav>
<p>{lorem}</p>
<footer>© 2018 Akasya Otel — Tel: 0332 123 45 67 — info@akasya.example</footer>
</body></html>
""".replace("{lorem}", "Merhaba. " * 80)


def test_extracts_title_meta_and_link_signals_turkish():
    s = extract_signals(PAGE, "https://akasya.example/")
    assert s.title == "Akasya Otel"
    assert s.meta_description == "Konya'nin butik oteli"
    assert (s.has_contact_page, s.has_about_page, s.has_services_page, s.has_booking_flow) == (True, True, True, True)
    assert s.has_viewport_meta
    assert s.internal_links["contact"] == "https://akasya.example/iletisim"
    assert "instagram" not in " ".join(s.internal_links.values())  # dis baglanti dahil edilmez


def test_english_links_and_missing_signals():
    html = "<html><title>x</title><body><a href='/contact-us'>Contact</a><p>" + "word " * 100 + "</p></body></html>"
    s = extract_signals(html, "https://x.example/")
    assert s.has_contact_page and not s.has_about_page and not s.has_services_page and not s.has_booking_flow
    assert not s.has_viewport_meta


def test_phone_and_email_presence_only_for_deep_text():
    s = extract_signals(PAGE, "https://akasya.example/", deep_text=True)
    assert s.has_visible_phone and s.has_visible_email
    basic = extract_signals(PAGE, "https://akasya.example/", deep_text=False)
    assert not basic.has_visible_phone and not basic.has_visible_email


def test_tel_and_mailto_links_count_as_contact_signals():
    html = "<html><body><a href='tel:+903321234567'>ara</a><a href='mailto:a@b.co'>yaz</a></body></html>"
    s = extract_signals(html, "https://x.example/", deep_text=False)
    assert s.has_visible_phone and s.has_visible_email


def test_stale_copyright_detection():
    s = extract_signals(PAGE, "https://akasya.example/")
    assert s.stale_year == 2018
    assert is_stale(s, now_year=2026)
    assert not is_stale(s, now_year=2020)


def test_parked_domain_and_block_markers_and_password_field():
    parked = extract_signals("<html><title>x</title><body>This domain is for sale!</body></html>", "https://x.example/")
    assert parked.is_parked
    blocked = extract_signals("<html><title>Just a moment...</title><body>checking</body></html>", "https://x.example/")
    assert blocked.block_marker
    login = extract_signals("<html><body><input type='password'></body></html>", "https://x.example/")
    assert login.has_password_field


def test_scripts_and_styles_are_ignored_in_text_length():
    s = extract_signals("<html><body><script>" + "x" * 5000 + "</script><p>kisa</p></body></html>", "https://x.example/")
    assert s.text_length < 20


def test_active_page_is_active_with_high_confidence():
    o = classify_http(200, extract_signals(PAGE, "https://akasya.example/"))
    assert (o.status, o.failure_kind, o.confidence) == ("Active", None, "High")


@pytest.mark.parametrize(
    ("code", "status", "kind"),
    [
        (404, "Inaccessible", "http_404"), (410, "Inaccessible", "http_410"), (403, "Inaccessible", "http_403"),
        (429, "Inaccessible", "http_429"), (500, "Inaccessible", "http_5xx"), (503, "Inaccessible", "http_5xx"),
        (451, "Inaccessible", "http_451"), (401, "Unverified", "login_wall"),
    ],
)
def test_http_status_mapping(code, status, kind):
    o = classify_http(code, extract_signals("<html><body>x</body></html>", "https://x.example/"))
    assert (o.status, o.failure_kind) == (status, kind)


def test_captcha_page_is_unverified_not_inaccessible_and_never_bypassed():
    sig = extract_signals("<html><title>Just a moment...</title><body>cf-challenge</body></html>", "https://x.example/")
    for code in (403, 503, 200):
        o = classify_http(code, sig)
        assert (o.status, o.failure_kind) == ("Unverified", "blocked_captcha")


def test_parked_empty_and_unexpected_codes_are_unverified():
    parked = extract_signals("<html><title>x</title><body>Domain is parked free</body></html>", "https://x.example/")
    assert classify_http(200, parked).failure_kind == "parked_domain"
    empty = extract_signals("<html><body></body></html>", "https://x.example/")
    assert classify_http(200, empty).status == "Unverified"
    assert classify_http(None, None).status == "Unverified"


def test_worker_never_emits_notfound():
    """NotFound karari yalnizca backend'de (tekrarlanan kontrol) verilir."""
    for code in (None, 200, 301, 404, 410, 500):
        assert classify_http(code, None).status != "NotFound"
    for kind in ("dns_nxdomain", "timeout", "tls_error", "weird"):
        assert classify_error(kind).status != "NotFound"


@pytest.mark.parametrize(
    ("kind", "status"),
    [
        ("dns_nxdomain", "Inaccessible"), ("dns_error", "Inaccessible"), ("tls_error", "Inaccessible"),
        ("timeout", "Inaccessible"), ("connection_error", "Inaccessible"), ("too_many_redirects", "Inaccessible"),
        ("blocked_ssrf", "Unverified"), ("invalid_url", "Unverified"), ("robots_disallowed", "Unverified"),
        ("non_html", "Unverified"), ("too_large", "Unverified"), ("unknown_kind", "Unverified"),
    ],
)
def test_error_kind_mapping(kind, status):
    assert classify_error(kind).status == status
