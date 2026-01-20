"""Simple logging configuration for the API."""

import logging


def configure_logging() -> None:
    """Configure root logging format and level."""
    logging.basicConfig(
        level=logging.INFO,
        format="%(asctime)s %(levelname)s %(name)s - %(message)s",
    )
