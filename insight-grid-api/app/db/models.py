import uuid
from datetime import UTC, datetime

from sqlmodel import Field, SQLModel


class Dataset(SQLModel, table=True):
    """Uploaded dataset metadata and stored profile."""

    id: str = Field(
        default_factory=lambda: str(uuid.uuid4()),
        primary_key=True,
    )
    filename: str
    stored_path: str
    created_at: datetime = Field(
        default_factory=lambda: datetime.now(UTC),
    )
    profile_json: str


class Suggestion(SQLModel, table=True):
    """Persisted chart suggestion produced by the AI layer."""

    id: str = Field(
        default_factory=lambda: str(uuid.uuid4()),
        primary_key=True,
    )
    dataset_id: str = Field(index=True)
    title: str
    chart_type: str
    parameters_json: str
    insight: str
    created_at: datetime = Field(
        default_factory=lambda: datetime.now(UTC),
    )
    notes: str | None = None
