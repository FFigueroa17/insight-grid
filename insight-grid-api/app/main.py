"""App entrypoint, middleware, and startup wiring."""

from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from slowapi import _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded
from sqlmodel import SQLModel

from app.api.v1.routes_charts import router as charts_router
from app.api.v1.routes_datasets import router as datasets_router
from app.core.config import settings
from app.core.logging import configure_logging
from app.core.rate_limit import limiter
from app.db.engine import engine


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Initialize logging, database tables, and storage on startup."""
    configure_logging()
    SQLModel.metadata.create_all(engine)
    settings.storage_path.mkdir(parents=True, exist_ok=True)
    yield


app = FastAPI(title="Insight Grid API", lifespan=lifespan)
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
async def health_check() -> dict[str, str]:
    """Simple liveness probe for deployment checks."""
    return {"status": "ok"}

app.include_router(datasets_router, prefix="/api/v1")
app.include_router(charts_router, prefix="/api/v1")
