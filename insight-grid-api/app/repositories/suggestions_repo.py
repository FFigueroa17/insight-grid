"""Data access helpers for AI suggestions."""

from sqlmodel import Session, select

from app.db.models import Suggestion


def create_suggestions(
    session: Session,
    suggestions: list[Suggestion],
) -> list[Suggestion]:
    """Add suggestion records to the session.

    The caller is responsible for committing/rolling back the transaction.
    """
    session.add_all(suggestions)
    return suggestions


def get_suggestions_for_dataset(
    session: Session, dataset_id: str
) -> list[Suggestion]:
    """Fetch suggestions linked to a dataset."""
    statement = select(Suggestion).where(Suggestion.dataset_id == dataset_id)
    return list(session.exec(statement).all())
