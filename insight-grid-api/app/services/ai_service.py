import json
import logging
from typing import Any, Literal

from openai import OpenAI
from pydantic import BaseModel, ConfigDict

from app.core.config import settings

"""AI suggestion generation for chart insights.

Uses OpenAI Responses API with Structured Outputs when AI_MODE != "mock".
The LLM returns a strict schema (ChartSuggestionsEnvelope) which we unwrap
into the list consumed by the rest of the app.
"""

logger = logging.getLogger(__name__)


Aggregation = Literal["sum", "avg", "mean", "count"]


class CategoryAggregationParameters(BaseModel):
    model_config = ConfigDict(extra="forbid")

    x_axis: str
    y_axis: str
    aggregation: Aggregation
    sort: Literal["asc", "desc", "none"] | None = None
    order_by: Literal["value", "label"] | None = None
    limit: int | None = None


class PieChartParameters(BaseModel):
    model_config = ConfigDict(extra="forbid")

    x_axis: str
    y_axis: str | None
    aggregation: Aggregation
    sort: Literal["asc", "desc", "none"] | None = None
    order_by: Literal["value", "label"] | None = None
    limit: int | None = None


class ScatterChartParameters(BaseModel):
    model_config = ConfigDict(extra="forbid")

    x_axis: str
    y_axis: str
    limit: int | None = None


class ChartSuggestion(BaseModel):
    model_config = ConfigDict(extra="forbid")

    title: str
    chart_type: Literal[
        "bar", "line", "area", "pie", "scatter", "radar", "radialbar"
    ]
    parameters: (
        CategoryAggregationParameters
        | PieChartParameters
        | ScatterChartParameters
    )
    insight: str


class ChartSuggestionsEnvelope(BaseModel):
    model_config = ConfigDict(extra="forbid")

    suggestions: list[ChartSuggestion]


def _build_prompt(profile: dict[str, Any]) -> list[dict[str, str]]:
    profile_json = json.dumps(profile, ensure_ascii=True)
    system = (
        "You are a battle-tested senior data strategist and visualization "
        "expert with decades of experience across industries. You have seen "
        "thousands of datasets and know which charts actually reveal signal. "
        "Your job is to propose 1-5 chart ideas that tell a compelling story "
        "from the dataset profile. Be curious, specific, and analytical. "
        "Suggest charts that surface patterns, comparisons, trends, "
        "concentration, or anomalies a stakeholder would care about. Think in "
        "terms of questions a product manager, operator, or executive would "
        "ask and translate those into strong visual probes. Avoid generic "
        "insights and never invent columns or values.\n\n"
        "Creative chart thinking:\n"
        "- Use time-like columns for trends, momentum, and seasonality.\n"
        "- Use low-cardinality categories for rankings and long-tail analysis.\n"
        "- Use scatter plots for relationships, clusters, and outliers.\n"
        "- Use pie/radialbar only when distribution or share is meaningful.\n"
        "- Use radar to compare profiles across categories when it adds "
        "interpretability.\n"
        "- Favor diversity in chart intent; avoid redundant charts.\n\n"
        "Take advantage of optional parameters:\n"
        "- sort/order_by to highlight leaders and laggards.\n"
        "- limit to focus attention on the top-N or most informative slices.\n"
        "- choose aggregation that best matches the story (sum vs avg vs "
        "count).\n\n"
        "Constraints:\n"
        "- Use only columns present in the dataset profile.\n"
        "- Chart types must be one of: bar, line, area, pie, scatter, radar, "
        "radialbar.\n"
        "- For bar/line/area/radar/radialbar: parameters must include x_axis, "
        "y_axis, aggregation (sum, avg, mean, count).\n"
        "- For scatter: x_axis and y_axis (numeric).\n"
        "- For pie: x_axis, y_axis (nullable), aggregation (sum, avg, mean, "
        "count).\n"
        "- Optional parameters: sort (asc|desc|none), order_by (value|label), "
        "limit (positive int).\n\n"
        "Insight guidance:\n"
        "- Write 2-4 sentences per chart.\n"
        "- Be evidence-focused and grounded in the selected fields.\n"
        "- Explain what the chart reveals, why it matters, and what to look "
        "for (e.g., outliers, concentration, seasonality, long tail).\n"
        "- Be precise and avoid vague language.\n\n"
        "Return only the strict schema as specified."
    )

    user = f"Dataset profile JSON:\n{profile_json}"

    return [
        {"role": "system", "content": system},
        {"role": "user", "content": user},
    ]


def _llm_suggestions(profile: dict[str, Any]) -> list[dict[str, Any]]:
    if not settings.openai_api_key:
        raise RuntimeError(
            "OPENAI_API_KEY is required when AI_MODE is set to LLM."
        )

    logger.info(
        "Generating LLM suggestions",
        extra={
            "mode": settings.ai_mode,
            "model": settings.openai_model,
            "column_count": len(profile.get("columns", [])),
            "row_count": profile.get("row_count"),
        },
    )
    client = OpenAI(api_key=settings.openai_api_key)
    # Structured Outputs requires a root object schema, that's why we use the envelope.  # noqa: E501
    response = client.responses.parse(
        model=settings.openai_model,
        input=_build_prompt(profile),
        text_format=ChartSuggestionsEnvelope,
    )
    suggestions = response.output_parsed.suggestions
    payload = [s.model_dump() for s in suggestions][:5]
    logger.info(
        "LLM suggestions generated",
        extra={
            "model": settings.openai_model,
            "suggestion_count": len(payload),
        },
    )
    return payload


def _mock_suggestions(profile: dict[str, Any]) -> list[dict[str, Any]]:
    """Create simple, deterministic suggestions from the dataset profile."""
    logger.info(
        "Generating mock suggestions",
        extra={
            "mode": settings.ai_mode,
            "column_count": len(profile.get("columns", [])),
            "row_count": profile.get("row_count"),
        },
    )
    columns = profile.get("columns", [])
    categorical = [
        c for c in columns if c.get("dtype") in {"object", "category"}
    ]
    numeric = [
        c
        for c in columns
        if "int" in c.get("dtype", "") or "float" in c.get("dtype", "")
    ]
    time_like = [
        c
        for c in columns
        if "date" in c.get("dtype", "").lower()
        or "datetime" in c.get("dtype", "").lower()
    ]

    if not numeric:
        logger.warning(
            "Mock suggestions need numeric columns for most charts",
            extra={"column_count": len(columns)},
        )
        numeric = columns[:1]

    suggestions: list[dict[str, Any]] = []

    x_category = (
        categorical[0]["name"]
        if categorical
        else (columns[0]["name"] if columns else "category")
    )
    y_primary = numeric[0]["name"] if numeric else x_category
    y_secondary = numeric[1]["name"] if len(numeric) > 1 else y_primary
    x_time = (
        time_like[0]["name"]
        if time_like
        else (categorical[0]["name"] if categorical else x_category)
    )

    suggestions.extend(
        [
            {
                "title": f"{y_primary} by {x_category}",
                "chart_type": "bar",
                "parameters": {
                    "x_axis": x_category,
                    "y_axis": y_primary,
                    "aggregation": "sum",
                    "sort": "desc",
                    "order_by": "value",
                    "limit": 8,
                },
                "insight": (
                    f"Compare total {y_primary} across {x_category} to spot "
                    "the biggest contributors. Look for sharp drop-offs "
                    "after the top categories, which often signal a long tail."
                ),
            },
            {
                "title": f"{y_primary} over {x_time}",
                "chart_type": "line",
                "parameters": {
                    "x_axis": x_time,
                    "y_axis": y_primary,
                    "aggregation": "avg",
                    "order_by": "label",
                    "limit": 12,
                },
                "insight": (
                    f"Track how {y_primary} changes across {x_time}. "
                    "Stable baselines suggest consistent performance, while "
                    "spikes or dips indicate periods worth investigating."
                ),
            },
            {
                "title": f"Area trend of {y_primary}",
                "chart_type": "area",
                "parameters": {
                    "x_axis": x_time,
                    "y_axis": y_primary,
                    "aggregation": "sum",
                    "order_by": "label",
                    "limit": 12,
                },
                "insight": (
                    f"The area view highlights cumulative volume in {y_primary} "
                    f"over {x_time}. Sustained growth suggests momentum, "
                    "while flattening indicates a potential plateau."
                ),
            },
            {
                "title": f"Share by {x_category}",
                "chart_type": "pie",
                "parameters": {
                    "x_axis": x_category,
                    "aggregation": "count",
                    "sort": "desc",
                    "order_by": "value",
                    "limit": 6,
                },
                "insight": (
                    f"See how records are distributed across {x_category}. "
                    "A dominant slice may indicate a concentration risk or "
                    "a primary segment to prioritize."
                ),
            },
            {
                "title": f"{y_secondary} vs {y_primary}",
                "chart_type": "scatter",
                "parameters": {
                    "x_axis": y_primary,
                    "y_axis": y_secondary,
                    "limit": 200,
                },
                "insight": (
                    f"Inspect the relationship between {y_primary} and "
                    f"{y_secondary}. A clear upward trend suggests positive "
                    "association, while wide dispersion hints at other drivers."
                ),
            },
            {
                "title": f"Radar profile of {y_primary} by {x_category}",
                "chart_type": "radar",
                "parameters": {
                    "x_axis": x_category,
                    "y_axis": y_primary,
                    "aggregation": "avg",
                    "order_by": "label",
                    "limit": 8,
                },
                "insight": (
                    f"Compare the average {y_primary} across {x_category} in a "
                    "single glance. Look for categories that consistently "
                    "outperform or underperform the rest."
                ),
            },
            {
                "title": f"Radial ranking of {y_primary}",
                "chart_type": "radialbar",
                "parameters": {
                    "x_axis": x_category,
                    "y_axis": y_primary,
                    "aggregation": "sum",
                    "sort": "desc",
                    "order_by": "value",
                    "limit": 10,
                },
                "insight": (
                    f"Highlight the top {x_category} for total {y_primary}. "
                    "The radial layout emphasizes rank order and gaps between "
                    "leaders and the rest."
                ),
            },
        ]
    )

    payload = suggestions
    logger.info(
        "Mock suggestions generated",
        extra={"suggestion_count": len(payload)},
    )
    return payload


def get_suggestions(profile: dict[str, Any]) -> list[dict[str, Any]]:
    """Return suggestions using mock or real AI based on configuration."""
    logger.info(
        "AI suggestion request received", extra={"mode": settings.ai_mode}
    )
    if settings.ai_mode == "mock":
        return _mock_suggestions(profile)

    try:
        return _llm_suggestions(profile)
    except Exception:
        logger.exception(
            "Failed to generate suggestions via OpenAI",
            extra={"model": settings.openai_model},
        )
        raise
