"""Dataset upload, profiling, and persistence logic."""

import json
import logging
from pathlib import Path
from uuid import uuid4

import pandas as pd
from fastapi import HTTPException, UploadFile, status
from sqlmodel import Session

from app.core.config import settings
from app.db.models import Dataset, Suggestion
from app.repositories.datasets_repo import create_dataset
from app.repositories.refresh_repo import refresh_dataset_and_suggestions
from app.repositories.suggestions_repo import create_suggestions
from app.services.ai_service import get_suggestions

logger = logging.getLogger(__name__)


def _save_upload_file(
    upload_file: UploadFile, dest_path: Path, max_bytes: int
) -> None:
    """Stream the upload to disk with a hard size cap."""
    dest_path.parent.mkdir(parents=True, exist_ok=True)

    size = 0
    with dest_path.open("wb") as f:
        while True:
            chunk = upload_file.file.read(1024 * 1024)
            if not chunk:
                break
            size += len(chunk)
            if size > max_bytes:
                f.close()
                dest_path.unlink(missing_ok=True)
                raise HTTPException(
                    status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
                    detail="File too large",
                )
            f.write(chunk)


def _load_dataframe(path: Path, max_rows: int) -> pd.DataFrame:
    """Load a CSV/XLSX file into pandas with a row cap."""
    ext = path.suffix.lower()
    try:
        if ext == ".csv":
            return pd.read_csv(path, nrows=max_rows)
        if ext in {".xlsx", ".xls"}:
            return pd.read_excel(path, nrows=max_rows)
    except Exception:
        logger.exception(
            "Failed to parse uploaded file",
            extra={"path": str(path)},
        )
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Failed to parse file",
        ) from None

    raise HTTPException(
        status_code=status.HTTP_400_BAD_REQUEST,
        detail="Unsupported file type",
    )


def _numeric_summary(df: pd.DataFrame) -> dict:
    """Summarize numeric columns into a JSON-serializable dict."""
    summary = df.describe(include="number").to_dict()
    result: dict[str, dict[str, float]] = {}
    for stat, cols in summary.items():
        for col, value in cols.items():
            result.setdefault(col, {})[stat] = (
                float(value) if pd.notna(value) else None
            )
    return result


def _categorical_preview(df: pd.DataFrame) -> dict:
    """Preview top values for low-cardinality categorical columns."""
    previews: dict[str, list[dict]] = {}
    for col in df.columns:
        series = df[col]
        if series.dtype.name not in {"object", "category"}:
            continue
        if series.nunique(dropna=True) > 20:
            continue
        counts = series.value_counts(dropna=True).head(5)
        previews[col] = [
            {"value": str(idx), "count": int(count)}
            for idx, count in counts.items()
        ]
    return previews


def _build_profile(df: pd.DataFrame) -> dict:
    """Build a structured dataset profile for storage and the UI."""
    columns = [
        {"name": col, "dtype": str(dtype)} for col, dtype in df.dtypes.items()
    ]
    missingness = {
        col: float(df[col].isna().mean() * 100.0) for col in df.columns
    }
    return {
        "row_count": int(df.shape[0]),
        "column_count": int(df.shape[1]),
        "columns": columns,
        "numeric_summary": _numeric_summary(df),
        "missingness": missingness,
        "categorical_preview": _categorical_preview(df),
    }


def _clean_dataframe(df: pd.DataFrame) -> pd.DataFrame:
    """Apply a light, optional cleaning pass without changing schema."""
    cleaned = df.copy()
    cleaned.columns = [str(col).strip() for col in cleaned.columns]

    for col in cleaned.columns:
        if cleaned[col].dtype.name in {"object", "category"}:
            cleaned[col] = cleaned[col].astype("string").str.strip()
            cleaned[col] = cleaned[col].replace({"": pd.NA})

    # Drop rows that are completely empty after normalization.
    cleaned = cleaned.dropna(how="all")
    return cleaned


def _profile_for_response(profile: dict, include_details: bool) -> dict:
    """Return a minimal or full profile based on the response flag."""
    if include_details:
        return profile
    return {
        "row_count": profile["row_count"],
        "column_count": profile["column_count"],
        "columns": profile["columns"],
    }


def analyze_upload(
    upload_file: UploadFile,
    session: Session,
    include_details: bool,
    clean: bool,
) -> dict:
    """Process an uploaded file and return profile + suggestions."""
    dataset_id = str(uuid4())
    ext = Path(upload_file.filename or "").suffix.lower()
    if ext not in {".csv", ".xlsx", ".xls"}:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Unsupported file type",
        )

    dataset_dir = settings.storage_path / dataset_id
    original_path = dataset_dir / f"original{ext}"
    max_bytes = settings.max_upload_mb * 1024 * 1024

    _save_upload_file(upload_file, original_path, max_bytes)

    normalized_path = dataset_dir / "data.csv"
    df = _load_dataframe(original_path, settings.max_rows)
    if clean:
        df = _clean_dataframe(df)
    # Normalize to CSV for consistent downstream reads.
    df.to_csv(normalized_path, index=False)

    profile = _build_profile(df)
    suggestions_payloads = get_suggestions(profile)

    dataset = Dataset(
        id=dataset_id,
        filename=upload_file.filename or "uploaded",
        stored_path=str(normalized_path),
        profile_json=json.dumps(profile),
    )
    suggestions = [
        Suggestion(
            dataset_id=dataset_id,
            title=s["title"],
            chart_type=s["chart_type"],
            parameters_json=json.dumps(s["parameters"]),
            insight=s["insight"],
        )
        for s in suggestions_payloads
    ]

    # Ensure Dataset and Suggestions are persisted atomically.
    with session.begin():
        create_dataset(session, dataset)
        create_suggestions(session, suggestions)

    # Refresh after the transaction commits so we return persisted rows.
    refresh_dataset_and_suggestions(session, dataset, suggestions)

    return {
        "dataset_id": dataset_id,
        "profile": _profile_for_response(profile, include_details),
        "suggestions": [
            {
                "id": s.id,
                "title": s.title,
                "chart_type": s.chart_type,
                "parameters": json.loads(s.parameters_json),
                "insight": s.insight,
            }
            for s in suggestions
        ],
    }
