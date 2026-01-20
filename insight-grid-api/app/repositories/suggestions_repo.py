"""Data access helpers for AI suggestions."""

from sqlmodel import Session, select

from app.db.models import Suggestion


def create_suggestions(
    session: Session, suggestions: list[Suggestion]
) -> list[Suggestion]:
    """Insert and return suggestion records."""
    session.add_all(suggestions)
    session.commit()
    for s in suggestions:
        session.refresh(s)
    return suggestions


def get_suggestions_for_dataset(
    session: Session, dataset_id: str
) -> list[Suggestion]:
    """Fetch suggestions linked to a dataset."""
    statement = select(Suggestion).where(Suggestion.dataset_id == dataset_id)
    return list(session.exec(statement).all())
