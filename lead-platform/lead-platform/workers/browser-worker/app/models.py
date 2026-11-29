"""Backend ile sozlesme (JSON, camelCase)."""

from __future__ import annotations

from datetime import datetime
from typing import Any, Literal

from pydantic import BaseModel, ConfigDict, Field
from pydantic.alias_generators import to_camel


class CamelModel(BaseModel):
    model_config = ConfigDict(alias_generator=to_camel, populate_by_name=True)


class AnalyzeRequest(CamelModel):
    business_id: str = Field(min_length=1, max_length=64)
    website_url: str = Field(min_length=1, max_length=2048)
    analysis_profile: Literal["basic", "standard", "deep"] = "basic"


class AnalyzeResponse(CamelModel):
    business_id: str
    status: Literal["Active", "Inaccessible", "Unverified"]
    final_url: str | None = None
    http_status_code: int | None = None
    title: str | None = None
    meta_description: str | None = None
    has_contact_page: bool | None = None
    has_services_page: bool | None = None
    has_about_page: bool | None = None
    has_booking_flow: bool | None = None
    mobile_viewport_check: Literal["Passed", "Failed", "NotChecked"] = "NotChecked"
    failure_kind: str | None = None
    confidence: Literal["Low", "Medium", "High"] = "Low"
    warnings: list[str] = Field(default_factory=list)
    evidence: dict[str, Any] = Field(default_factory=dict)
    analyzer_version: str = ""
    checked_at: datetime
