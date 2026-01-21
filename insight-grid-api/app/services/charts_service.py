"""Aggregation logic to produce chart-ready datasets."""

from pathlib import Path

import pandas as pd
from fastapi import HTTPException, status


def _require_param(parameters: dict, key: str) -> str:
    """Pull a required parameter or fail with a 400 error."""
    value = parameters.get(key)
    if not value:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Missing parameter: {key}",
        )
    return value


def _ensure_column(df: pd.DataFrame, name: str) -> None:
    """Ensure a requested column exists in the dataset."""
    if name not in df.columns:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Unknown column: {name}",
        )


def _ensure_numeric(df: pd.DataFrame, name: str) -> None:
    """Ensure a column is numeric when aggregations require it."""
    if not pd.api.types.is_numeric_dtype(df[name]):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Column must be numeric: {name}",
        )


def chart_data_for_request(
    df: pd.DataFrame, chart_type: str, parameters: dict
) -> dict:
    """Aggregate a dataset into the shape required by each chart type."""
    if chart_type in {"bar", "line"}:
        x_axis = _require_param(parameters, "x_axis")
        y_axis = _require_param(parameters, "y_axis")
        aggregation = parameters.get("aggregation", "sum")
        _ensure_column(df, x_axis)
        _ensure_column(df, y_axis)
        _ensure_numeric(df, y_axis)

        grouped = df.groupby(x_axis)[y_axis]
        if aggregation == "sum":
            series = grouped.sum()
        elif aggregation in {"avg", "mean"}:
            series = grouped.mean()
        elif aggregation == "count":
            series = grouped.count()
        else:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Unsupported aggregation",
            )

        # Cap categories to avoid large payloads.
        series = series.dropna().head(50)
        return {
            "labels": [str(i) for i in series.index.tolist()],
            "series": [
                {"name": y_axis, "data": [float(v) for v in series.values]}
            ],
        }

    if chart_type == "pie":
        x_axis = _require_param(parameters, "x_axis")
        y_axis = parameters.get("y_axis")
        aggregation = parameters.get("aggregation", "count")
        _ensure_column(df, x_axis)

        if y_axis:
            _ensure_column(df, y_axis)
            _ensure_numeric(df, y_axis)
            grouped = df.groupby(x_axis)[y_axis]
            if aggregation == "sum":
                series = grouped.sum()
            elif aggregation in {"avg", "mean"}:
                series = grouped.mean()
            elif aggregation == "count":
                series = grouped.count()
            else:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Unsupported aggregation",
                )
        else:
            series = df[x_axis].value_counts()

        # Limit categories for readability and payload size.
        series = series.dropna().head(10)
        return {
            "labels": [str(i) for i in series.index.tolist()],
            "values": [float(v) for v in series.values],
        }

    if chart_type == "scatter":
        x_axis = _require_param(parameters, "x_axis")
        y_axis = _require_param(parameters, "y_axis")
        _ensure_column(df, x_axis)
        _ensure_column(df, y_axis)
        _ensure_numeric(df, x_axis)
        _ensure_numeric(df, y_axis)

        # Cap points to keep response sizes reasonable.
        points = (
            df[[x_axis, y_axis]].dropna().head(5000).to_dict(orient="records")
        )
        return {
            "points": [
                {"x": float(p[x_axis]), "y": float(p[y_axis])} for p in points
            ]
        }

    raise HTTPException(
        status_code=status.HTTP_400_BAD_REQUEST,
        detail="Unsupported chart type",
    )


def chart_payload_from_csv_path(
    path: Path,
    *,
    chart_type: str,
    parameters: dict,
) -> dict:
    """Load a CSV and build the chart payload.

    Intended to be run in a worker thread (pandas is CPU/IO heavy).
    """
    df = pd.read_csv(path)
    return chart_data_for_request(df, chart_type, parameters)
