"""Pydantic schemas for chart data requests and responses."""

from typing import Literal

from pydantic import BaseModel


class ChartDataRequest(BaseModel):
    """Chart request parameters."""

    chart_type: Literal["bar", "line", "pie", "scatter"]
    parameters: dict


class ChartSeries(BaseModel):
    """Series representation for bar/line charts."""

    name: str
    data: list[float]


class ChartBarLineResponse(BaseModel):
    """Response for bar/line charts."""

    labels: list[str]
    series: list[ChartSeries]


class ChartPieResponse(BaseModel):
    """Response for pie charts."""

    labels: list[str]
    values: list[float]


class ChartScatterPoint(BaseModel):
    """Single scatter plot point."""

    x: float
    y: float


class ChartScatterResponse(BaseModel):
    """Response for scatter charts."""

    points: list[ChartScatterPoint]
