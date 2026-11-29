"""SSRF korumasi: URL dogrulama + DNS cozumleme sonrasi IP dogrulamasi.

Kurallar:
- Yalnizca http/https, URL icinde kullanici/parola yok, yalnizca izinli portlar.
- Host cozumlenir; TUM adresler genel (global) olmali. Loopback, ozel aglar, link-local
  (169.254.0.0/16 - bulut metadata dahil), CGNAT, multicast, IPv4-mapped IPv6 engellenir.
- Her yonlendirme sonrasi hedef yeniden dogrulanir (cagiran sorumlu).
"""

from __future__ import annotations

import asyncio
import ipaddress
import socket
from collections.abc import Awaitable, Callable
from dataclasses import dataclass
from urllib.parse import SplitResult, urlsplit

ALLOWED_PORTS = {80, 443, 8080, 8443}
# NAT64 on ekleri ic IPv4 adreslerini sarmalayabilir (64:ff9b::a00:1 = 10.0.0.1); tamamen engellenir.
_BLOCKED_V6 = (ipaddress.ip_network("64:ff9b::/96"), ipaddress.ip_network("64:ff9b:1::/48"))
MAX_URL_LENGTH = 2048

Resolver = Callable[[str, int], Awaitable[list[str]]]


class UrlRejected(Exception):
    """kind: invalid_url | blocked_ssrf | dns_nxdomain | dns_error"""

    def __init__(self, kind: str, message: str) -> None:
        super().__init__(message)
        self.kind = kind
        self.message = message


@dataclass(frozen=True)
class SafeTarget:
    url: str
    scheme: str
    host: str  # ASCII (IDNA)
    port: int
    path_query: str
    ips: tuple[str, ...]


async def system_resolver(host: str, port: int) -> list[str]:
    loop = asyncio.get_running_loop()
    try:
        infos = await loop.getaddrinfo(host, port, type=socket.SOCK_STREAM)
    except socket.gaierror as exc:
        no_such_host = {socket.EAI_NONAME, getattr(socket, "EAI_NODATA", socket.EAI_NONAME), 11001, 11004}
        if exc.errno in no_such_host:
            raise UrlRejected("dns_nxdomain", "Alan adi cozumlenemedi (kayit yok).") from exc
        raise UrlRejected("dns_error", "DNS gecici olarak cozumlenemedi.") from exc
    seen: list[str] = []
    for info in infos:
        ip = info[4][0]
        if ip not in seen:
            seen.append(ip)
    return seen


def is_public_ip(value: str) -> bool:
    try:
        ip = ipaddress.ip_address(value.split("%")[0])
    except ValueError:
        return False
    if isinstance(ip, ipaddress.IPv6Address):
        if ip.ipv4_mapped is not None:
            ip = ip.ipv4_mapped
        elif ip.sixtofour is not None:
            ip = ip.sixtofour
        elif ip.teredo is not None:
            return False
        elif any(ip in net for net in _BLOCKED_V6):
            return False
    return ip.is_global and not ip.is_multicast and not ip.is_unspecified


def _ascii_host(host: str) -> str:
    try:
        return host.encode("idna").decode("ascii").lower()
    except UnicodeError as exc:
        raise UrlRejected("invalid_url", "Gecersiz alan adi.") from exc


async def validate_url(
    raw: str,
    resolver: Resolver = system_resolver,
    allow_private: bool = False,
) -> SafeTarget:
    if not isinstance(raw, str) or not raw.strip():
        raise UrlRejected("invalid_url", "URL bos.")
    raw = raw.strip()
    if len(raw) > MAX_URL_LENGTH or any(ord(c) < 32 or ord(c) == 127 for c in raw):
        raise UrlRejected("invalid_url", "URL gecersiz karakter iceriyor veya cok uzun.")
    try:
        parts: SplitResult = urlsplit(raw)
        port = parts.port
    except ValueError as exc:
        raise UrlRejected("invalid_url", "URL ayristirilamadi.") from exc

    if parts.scheme not in {"http", "https"}:
        raise UrlRejected("invalid_url", "Yalnizca http/https desteklenir.")
    if parts.username is not None or parts.password is not None:
        raise UrlRejected("invalid_url", "URL icinde kimlik bilgisi olamaz.")
    if not parts.hostname:
        raise UrlRejected("invalid_url", "Host yok.")
    if port is None:
        port = 443 if parts.scheme == "https" else 80
    # allow_private yalnizca yerel test icindir; orada yuksek portlara da izin verilir.
    if port not in ALLOWED_PORTS and not (allow_private and port >= 1024):
        raise UrlRejected("invalid_url", f"Port {port} izinli degil.")

    host = _ascii_host(parts.hostname)
    path_query = (parts.path or "/") + (f"?{parts.query}" if parts.query else "")

    # IP literal ise dogrudan kontrol; degilse coz.
    try:
        ipaddress.ip_address(host)
        ips = [host]
    except ValueError:
        ips = await resolver(host, port)

    if not ips:
        raise UrlRejected("dns_nxdomain", "Alan adi cozumlenemedi.")
    if not allow_private and not all(is_public_ip(ip) for ip in ips):
        raise UrlRejected("blocked_ssrf", "Hedef genel internet disinda bir adrese cozuluyor; engellendi.")

    return SafeTarget(raw, parts.scheme, host, port, path_query, tuple(ips))
