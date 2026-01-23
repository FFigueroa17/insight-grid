"""Dataset-related API routes."""

import json

from fastapi import (
    APIRouter,
    Depends,
    File,
    HTTPException,
    Request,
    UploadFile,
    status,
)
from sqlmodel import Session

from app.core.rate_limit import limiter
from app.db.session import get_session
from app.repositories.datasets_repo import get_dataset
from app.schemas.datasets import (
    AnalyzeResponse,
    DatasetProfile,
)
from app.services.datasets_service import analyze_upload

router = APIRouter(prefix="/datasets", tags=["datasets"])


@router.post("/analyze", response_model=AnalyzeResponse)
@limiter.limit("5/minute")
def analyze_dataset(
    request: Request,
    file: UploadFile = File(...),
    include_details: bool = False,
    clean: bool = False,
    session: Session = Depends(get_session),
):
    """Upload a dataset, profile it, and return AI suggestions."""
    return analyze_upload(file, session, include_details, clean)


@router.get("/{dataset_id}/profile", response_model=DatasetProfile)
def get_profile(dataset_id: str, session: Session = Depends(get_session)):
    """Fetch the stored profile for a dataset. It will provide a full profile with all the details."""  # noqa: E501
    dataset = get_dataset(session, dataset_id)
    if not dataset:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Dataset not found",
        )
    return json.loads(dataset.profile_json)
