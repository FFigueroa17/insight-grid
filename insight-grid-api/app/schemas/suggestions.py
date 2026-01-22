"""Pydantic schemas for AI suggestions."""

from typing import Literal

from pydantic import BaseModel


class SuggestionPayload(BaseModel):
    """Suggestion data returned by the AI layer."""

    title: str
    chart_type: Literal[
        "bar", "line", "area", "pie", "scatter", "radar", "radialbar"
    ]
    parameters: dict
    insight: str


class SuggestionResponse(SuggestionPayload):
    """Suggestion payload with database ID."""

    id: str
