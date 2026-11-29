"""robots.txt saygisi (RFC 9309 yaklasimi).

- 4xx (yok): her sey serbest.
- 5xx: gecici olarak tamamen yasak sayilir (taranmaz).
- Ag hatasi: ana sayfa kendi hatasini raporlayacagi icin serbest sayilir.
"""

from __future__ import annotations

from urllib.parse import urlsplit
from urllib.robotparser import RobotFileParser

import httpx

from .config import Settings
from .url_safety import Resolver, UrlRejected, system_resolver, validate_url


class RobotsChecker:
    def __init__(self, settings: Settings, resolver: Resolver = system_resolver,
                 transport: httpx.AsyncBaseTransport | None = None) -> None:
        self._s = settings
        self._resolver = resolver
        self._transport = transport
        self._cache: dict[str, RobotFileParser | bool] = {}

    async def allowed(self, url: str) -> bool:
        if not self._s.respect_robots:
            return True
        parts = urlsplit(url)
        origin = f"{parts.scheme}://{parts.netloc}"
        if origin not in self._cache:
            self._cache[origin] = await self._load(origin)
        entry = self._cache[origin]
        if isinstance(entry, bool):
            return entry
        path = (parts.path or "/") + (f"?{parts.query}" if parts.query else "")
        return entry.can_fetch(self._s.user_agent, path) and entry.can_fetch("*", path)

    async def _load(self, origin: str) -> RobotFileParser | bool:
        robots_url = f"{origin}/robots.txt"
        try:
            target = await validate_url(robots_url, self._resolver, self._s.allow_private_network)
        except UrlRejected:
            return True  # ana istek zaten ayni nedenle reddedilecek
        ip = target.ips[0]
        ip_host = f"[{ip}]" if ":" in ip else ip
        default_port = 443 if target.scheme == "https" else 80
        netloc = ip_host if target.port == default_port else f"{ip_host}:{target.port}"
        host_header = target.host if target.port == default_port else f"{target.host}:{target.port}"
        try:
            async with httpx.AsyncClient(transport=self._transport, timeout=httpx.Timeout(8.0),
                                         follow_redirects=False, trust_env=False) as client:
                resp = await client.get(
                    f"{target.scheme}://{netloc}/robots.txt",
                    headers={"User-Agent": self._s.user_agent, "Host": host_header},
                    extensions={"sni_hostname": target.host},
                )
        except httpx.HTTPError:
            return True
        if 500 <= resp.status_code < 600:
            return False
        if resp.status_code >= 400 or resp.status_code in (301, 302, 303, 307, 308):
            return True
        parser = RobotFileParser()
        parser.parse(resp.text[:500_000].splitlines())
        return parser
