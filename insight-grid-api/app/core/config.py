from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Environment-driven settings with small convenience helpers."""

    model_config = SettingsConfigDict(
        env_file=".env", env_file_encoding="utf-8"
    )

    database_url: str = "sqlite:///./app.db"
    storage_dir: str = "./storage/datasets"
    ai_mode: str = "mock"
    openai_api_key: str | None = None
    openai_model: str = "gpt-5-mini"
    cors_origins: str = "http://localhost:5173"
    max_upload_mb: int = 25
    max_rows: int = 200000

    @property
    def storage_path(self) -> Path:
        """Resolved storage directory as a Path object."""
        return Path(self.storage_dir)

    @property
    def cors_origin_list(self) -> list[str]:
        """Split comma-separated CORS origins into a list."""
        return [o.strip() for o in self.cors_origins.split(",") if o.strip()]


settings = Settings()
