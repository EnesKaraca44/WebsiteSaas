"""Saf fonksiyonlar: HTML sinyalleri ve durum siniflandirmasi (agsiz, kolay test edilir)."""

from __future__ import annotations

import re
from dataclasses import dataclass, field
from datetime import datetime, timezone
from urllib.parse import urljoin, urlsplit

from bs4 import BeautifulSoup

CONTACT_WORDS = ("iletisim", "iletişim", "contact", "bize-ulasin", "bize ulaşın", "bize ulasin", "ulasim", "ulaşım")
ABOUT_WORDS = ("hakkimizda", "hakkımızda", "about", "kurumsal", "biz-kimiz", "biz kimiz")
SERVICES_WORDS = (
    "hizmet", "services", "service", "urunler", "ürünler", "tedavi", "tedaviler", "menu", "menü",
    "odalar", "rooms", "projeler", "projects", "paketler", "salonlar",
)
BOOKING_WORDS = (
    "randevu", "rezervasyon", "appointment", "booking", "reserve", "teklif al", "teklif-al",
    "book now", "online rezervasyon", "fiyat al",
)
PARKED_MARKERS = (
    "this domain is for sale", "domain is parked", "buy this domain", "alan adi satilik", "alan adı satılık",
    "bu alan adı satılıktır", "domain for sale", "this domain may be for sale", "parked free",
)
BLOCK_MARKERS = (
    "g-recaptcha", "h-captcha", "hcaptcha", "cf-challenge", "cf-chl", "just a moment...",
    "attention required! | cloudflare", "verify you are human", "enable javascript and cookies to continue",
    "access denied", "are you a robot", "captcha",
)
PHONE_RE = re.compile(r"(?:\+?90|0)?[\s\-.]?\(?\d{3}\)?[\s\-.]?\d{3}[\s\-.]?\d{2}[\s\-.]?\d{2}")
EMAIL_RE = re.compile(r"[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}")
YEAR_RE = re.compile(r"(?:©|&copy;|copyright)\s*(?:[^0-9]{0,15})((?:19|20)\d{2})", re.IGNORECASE)


@dataclass
class Signals:
    title: str | None = None
    meta_description: str | None = None
    has_contact_page: bool = False
    has_services_page: bool = False
    has_about_page: bool = False
    has_booking_flow: bool = False
    has_viewport_meta: bool = False
    has_visible_phone: bool = False
    has_visible_email: bool = False
    text_length: int = 0
    is_parked: bool = False
    block_marker: bool = False
    has_password_field: bool = False
    stale_year: int | None = None
    internal_links: dict[str, str] = field(default_factory=dict)  # kind -> absolute url


def _host(url: str) -> str:
    h = (urlsplit(url).hostname or "").lower()
    return h[4:] if h.startswith("www.") else h


def _matches(haystack: str, words: tuple[str, ...]) -> bool:
    h = haystack.lower()
    return any(w in h for w in words)


def extract_signals(html: str, base_url: str, *, deep_text: bool = True, now_year: int | None = None) -> Signals:
    soup = BeautifulSoup(html or "", "html.parser")
    s = Signals()
    if soup.title and soup.title.string:
        s.title = re.sub(r"\s+", " ", soup.title.string).strip()[:300] or None
    md = soup.find("meta", attrs={"name": re.compile("^description$", re.I)})
    if md and md.get("content"):
        s.meta_description = str(md["content"]).strip()[:500] or None
    vp = soup.find("meta", attrs={"name": re.compile("^viewport$", re.I)})
    s.has_viewport_meta = bool(vp and "width" in str(vp.get("content", "")).lower())

    for tag in soup(["script", "style", "noscript", "template"]):
        tag.decompose()
    text = re.sub(r"\s+", " ", soup.get_text(" ", strip=True))
    s.text_length = len(text)
    lowered = text.lower()
    raw_lower = (html or "").lower()

    s.is_parked = s.text_length < 2500 and any(m in lowered for m in PARKED_MARKERS)
    s.block_marker = any(m in raw_lower for m in BLOCK_MARKERS)
    s.has_password_field = bool(soup.find("input", attrs={"type": re.compile("^password$", re.I)}))

    base_host = _host(base_url)
    for a in soup.find_all("a", href=True):
        href = str(a["href"]).strip()
        if href.startswith(("javascript:", "#", "mailto:", "tel:", "data:")):
            if href.startswith("tel:"):
                s.has_visible_phone = True
            if href.startswith("mailto:"):
                s.has_visible_email = True
            continue
        label = f"{href} {a.get_text(' ', strip=True)}"
        absolute = urljoin(base_url, href)
        same_site = _host(absolute) == base_host
        for kind, words, attr in (
            ("contact", CONTACT_WORDS, "has_contact_page"),
            ("about", ABOUT_WORDS, "has_about_page"),
            ("services", SERVICES_WORDS, "has_services_page"),
        ):
            if _matches(label, words):
                setattr(s, attr, True)
                if same_site and kind not in s.internal_links:
                    s.internal_links[kind] = absolute
        if _matches(label, BOOKING_WORDS):
            s.has_booking_flow = True

    for el in soup.find_all(["button", "input"]):
        if _matches(f"{el.get_text(' ', strip=True)} {el.get('value', '')}", BOOKING_WORDS):
            s.has_booking_flow = True

    if deep_text:
        # Yalnizca varlik bilgisi tutulur; kisisel veri kaydedilmez.
        s.has_visible_phone = s.has_visible_phone or bool(PHONE_RE.search(text))
        s.has_visible_email = s.has_visible_email or bool(EMAIL_RE.search(text))

    years = [int(y) for y in YEAR_RE.findall(text)]
    if years:
        s.stale_year = max(years)
    return s


def is_stale(signals: Signals, now_year: int | None = None) -> bool:
    now_year = now_year or datetime.now(timezone.utc).year
    return signals.stale_year is not None and signals.stale_year <= now_year - 3


@dataclass
class Outcome:
    status: str  # Active | Inaccessible | Unverified
    failure_kind: str | None
    confidence: str
    warnings: list[str] = field(default_factory=list)


UNVERIFIED_KINDS = {"blocked_ssrf", "invalid_url", "blocked_captcha", "login_wall", "robots_disallowed", "non_html", "parked_domain"}


def classify_http(status_code: int | None, signals: Signals | None) -> Outcome:
    """HTTP durumu + sayfa sinyallerinden sonuc. Belirsizlikte Unverified; asla NotFound uretmez
    (NotFound kararini yalnizca backend, tekrarlanan kontrollerle verir)."""
    sig = signals or Signals()
    code = status_code or 0

    if code in (401, 407) or (sig.has_password_field and sig.text_length < 400):
        return Outcome("Unverified", "login_wall", "Low", ["Sayfa giris/parola duvari arkasinda; asilmadi."])
    if sig.block_marker and (code in (403, 429, 503) or sig.text_length < 600):
        return Outcome("Unverified", "blocked_captcha", "Low", ["Bot korumasi/captcha tespit edildi; asilmadi."])
    if code == 429:
        return Outcome("Inaccessible", "http_429", "Medium", ["Rate limit; istek durduruldu."])
    if code == 403:
        return Outcome("Inaccessible", "http_403", "Medium", [])
    if code == 404:
        return Outcome("Inaccessible", "http_404", "Medium", [])
    if code == 410:
        return Outcome("Inaccessible", "http_410", "Medium", [])
    if 500 <= code < 600:
        return Outcome("Inaccessible", "http_5xx", "Medium", [])
    if 400 <= code < 500:
        return Outcome("Inaccessible", f"http_{code}", "Medium", [])
    if 200 <= code < 300:
        if sig.is_parked:
            return Outcome("Unverified", "parked_domain", "Low", ["Alan adi park/satilik sayfasi gibi gorunuyor."])
        if sig.text_length < 80 and not sig.title:
            return Outcome("Unverified", "empty_page", "Low", ["Sayfa bos veya icerik cok az."])
        conf = "High" if (sig.title and sig.text_length >= 300) else "Medium"
        return Outcome("Active", None, conf, [])
    return Outcome("Unverified", None, "Low", [f"Beklenmeyen HTTP durumu: {code}"])


ERROR_KIND_TO_STATUS = {
    "dns_nxdomain": "Inaccessible",
    "dns_error": "Inaccessible",
    "tls_error": "Inaccessible",
    "timeout": "Inaccessible",
    "connection_error": "Inaccessible",
    "too_many_redirects": "Inaccessible",
    "too_large": "Unverified",
    "non_html": "Unverified",
    "blocked_ssrf": "Unverified",
    "invalid_url": "Unverified",
    "robots_disallowed": "Unverified",
}


def classify_error(kind: str) -> Outcome:
    status = ERROR_KIND_TO_STATUS.get(kind, "Unverified")
    warnings = {
        "blocked_ssrf": ["Hedef ic ag/ozel adrese cozuldu; guvenlik nedeniyle ziyaret edilmedi."],
        "robots_disallowed": ["robots.txt bu sayfanin taranmasina izin vermiyor; saygi gosterildi."],
        "invalid_url": ["URL gecersiz veya izinli degil."],
        "non_html": ["Yanit HTML degil."],
        "too_large": ["Yanit boyut siniri asti."],
    }.get(kind, [])
    return Outcome(status, kind, "Medium" if status == "Inaccessible" else "Low", list(warnings))
