from typing import Any

from app.core.config import settings

"""AI suggestion generation (mocked for the assessment)."""


def _mock_suggestions(profile: dict[str, Any]) -> list[dict[str, Any]]:
    """Create simple, deterministic suggestions from the dataset profile."""
    columns = profile.get("columns", [])
    categorical = [
        c for c in columns if c.get("dtype") in {"object", "category"}
    ]
    numeric = [
        c
        for c in columns
        if "int" in c.get("dtype", "") or "float" in c.get("dtype", "")
    ]

    suggestions: list[dict[str, Any]] = []

    if categorical and numeric:
        x = categorical[0]["name"]
        y = numeric[0]["name"]
        suggestions.append(
            {
                "title": f"{y} by {x}",
                "chart_type": "bar",
                "parameters": {"x_axis": x, "y_axis": y, "aggregation": "sum"},
                "insight": f"Compare total {y} across {x} categories.",
            }
        )

    if len(numeric) >= 2:
        x = numeric[0]["name"]
        y = numeric[1]["name"]
        suggestions.append(
            {
                "title": f"{y} vs {x}",
                "chart_type": "scatter",
                "parameters": {"x_axis": x, "y_axis": y},
                "insight": f"Inspect the relationship between {x} and {y}.",
            }
        )

    if categorical:
        x = categorical[0]["name"]
        suggestions.append(
            {
                "title": f"Count by {x}",
                "chart_type": "pie",
                "parameters": {"x_axis": x, "aggregation": "count"},
                "insight": f"See the distribution of records across {x}.",
            }
        )

    if not suggestions and columns:
        c = columns[0]["name"]
        suggestions.append(
            {
                "title": f"Count by {c}",
                "chart_type": "bar",
                "parameters": {"x_axis": c, "aggregation": "count"},
                "insight": f"Basic frequency view for {c}.",
            }
        )

    return suggestions[:5]


def get_suggestions(profile: dict[str, Any]) -> list[dict[str, Any]]:
    """Return suggestions using mock or real AI based on configuration."""
    if settings.ai_mode == "mock":
        return _mock_suggestions(profile)

    # Real LLM integration can be added here later.
    return _mock_suggestions(profile)
