"""Refresh helpers for newly-persisted ORM models."""

from sqlmodel import Session

from app.db.models import Dataset, Suggestion


def refresh_dataset_and_suggestions(
    session: Session,
    dataset: Dataset,
    suggestions: list[Suggestion],
) -> None:
    """Refresh persisted instances after a commit.

    Useful when inserts happen in a larger transaction and the caller wants the
    in-memory objects updated with DB-generated fields.
    """
    session.refresh(dataset)
    for s in suggestions:
        session.refresh(s)
