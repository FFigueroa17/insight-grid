"""Chart data API routes."""

import logging
from functools import partial
from pathlib import Path

import anyio
from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session

from app.db.session import get_session
from app.repositories.datasets_repo import get_dataset
from app.schemas.charts import (
    ChartBarLineResponse,
    ChartDataRequest,
    ChartPieResponse,
    ChartScatterResponse,
)
from app.services.charts_service import chart_payload_from_csv_path

router = APIRouter(prefix="/datasets", tags=["charts"])
logger = logging.getLogger(__name__)


@router.post(
    "/{dataset_id}/chart-data",
    response_model=(
        ChartBarLineResponse | ChartPieResponse | ChartScatterResponse
    ),
)
async def chart_data(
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
        # Run the blocking operation in a thread pool to avoid blocking the main event loop.  # noqa: E501
        task = partial(
            chart_payload_from_csv_path,
            path,
            chart_type=payload.chart_type,
            parameters=payload.parameters,
        )
        return await anyio.to_thread.run_sync(task)
    except HTTPException:
        # chart_data_for_request uses HTTPException for client-correct errors.
        raise
    except Exception:
        logger.exception(
            "Failed to build chart payload",
            extra={"dataset_id": dataset_id},
        )
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Failed to load dataset",
        ) from None
