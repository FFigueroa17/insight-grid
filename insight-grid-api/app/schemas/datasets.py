"""Pydantic schemas for dataset analysis responses."""

from typing import Any

from pydantic import BaseModel

from app.schemas.suggestions import SuggestionResponse


class ColumnInfo(BaseModel):
    """Column name and dtype info."""

    name: str
    dtype: str


class DatasetProfile(BaseModel):
    """Structured profile of an uploaded dataset."""

    row_count: int
    column_count: int
    columns: list[ColumnInfo]
    numeric_summary: dict[str, Any] | None = None
    missingness: dict[str, float] | None = None
    categorical_preview: dict[str, list[dict[str, Any]]] | None = None


class AnalyzeResponse(BaseModel):
    """Response payload for dataset analysis."""

    dataset_id: str
    profile: DatasetProfile
    suggestions: list[SuggestionResponse]
