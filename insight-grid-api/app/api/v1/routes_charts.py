"""Chart data API routes."""

from pathlib import Path

import pandas as pd
from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session

from app.db.session import get_session
from app.repositories.datasets_repo import get_dataset
from app.schemas.charts import ChartDataRequest
from app.services.charts_service import chart_data_for_request

router = APIRouter(prefix="/datasets", tags=["charts"])


@router.post("/{dataset_id}/chart-data")
def chart_data(
    dataset_id: str,
    payload: ChartDataRequest,
    session: Session = Depends(get_session),
):
    """Return chart-ready data for the requested dataset and parameters."""
    dataset = get_dataset(session, dataset_id)
    if not dataset:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Dataset not found",
        )

    path = Path(dataset.stored_path)
    if not path.exists():
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Dataset file missing",
        )

    try:
        df = pd.read_csv(path)
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Failed to load dataset: {exc}",
        ) from exc

    return chart_data_for_request(df, payload.chart_type, payload.parameters)
