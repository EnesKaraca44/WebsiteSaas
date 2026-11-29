"""Worker konfigurasyonu (ortam degiskenleri)."""

from __future__ import annotations

import os
from dataclasses import dataclass


def _bool(name: str, default: bool) -> bool:
    raw = os.environ.get(name)
    return default if raw is None else raw.strip().lower() in {"1", "true", "yes", "on"}


def _num(name: str, default: float) -> float:
    try:
        return float(os.environ.get(name, default))
    except ValueError:
        return default


@dataclass(frozen=True)
class Settings:
    shared_secret: str = ""
    # YALNIZCA testler icin. Uretimde false kalmali: ic ag/loopback/metadata erisimini engeller.
    allow_private_network: bool = False
    page_timeout_seconds: float = 20.0
    max_pages_per_business: int = 5
    max_redirects: int = 5
    total_budget_seconds: float = 60.0
    min_request_interval_seconds: float = 1.0
    max_concurrent: int = 2
    max_body_bytes: int = 2_000_000
    # Kimlik gizlenmez: bot kendini acikca tanitir.
    user_agent: str = "LeadResearchBot/1.0 (public website availability check)"
    engine: str = "playwright"  # playwright | httpx
    no_sandbox: bool = False
    respect_robots: bool = True

    @classmethod
    def from_env(cls) -> Settings:
        return cls(
            shared_secret=os.environ.get("WORKER_SHARED_SECRET", ""),
            allow_private_network=_bool("WORKER_ALLOW_PRIVATE_NETWORK", False),
            page_timeout_seconds=_num("BROWSER_PAGE_TIMEOUT_SECONDS", 20),
            max_pages_per_business=int(_num("BROWSER_MAX_PAGES_PER_BUSINESS", 5)),
            max_redirects=int(_num("BROWSER_MAX_REDIRECTS", 5)),
            total_budget_seconds=_num("BROWSER_TOTAL_BUDGET_SECONDS", 60),
            min_request_interval_seconds=_num("BROWSER_MIN_REQUEST_INTERVAL_SECONDS", 1.0),
            max_concurrent=int(_num("MAX_CONCURRENT_BROWSER_JOBS", 2)),
            engine=os.environ.get("BROWSER_ENGINE", "playwright").strip().lower(),
            no_sandbox=_bool("BROWSER_NO_SANDBOX", False),
            respect_robots=_bool("BROWSER_RESPECT_ROBOTS", True),
        )
