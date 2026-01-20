"""Data access helpers for datasets."""

from sqlmodel import Session, select

from app.db.models import Dataset


def create_dataset(session: Session, dataset: Dataset) -> Dataset:
    """Insert and return a dataset record."""
    session.add(dataset)
    session.commit()
    session.refresh(dataset)
    return dataset


def get_dataset(session: Session, dataset_id: str) -> Dataset | None:
    """Fetch a dataset by ID."""
    statement = select(Dataset).where(Dataset.id == dataset_id)
    return session.exec(statement).first()
