from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from slowapi import _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded
from .config import get_settings
from .database import Base, engine
from .routers import admin, auth, enquiries

settings = get_settings()

# Interactive API docs are handy in development but hidden in production.
app = FastAPI(
    title="MREAM API",
    version="1.0.0",
    docs_url=None if settings.is_production else "/docs",
    redoc_url=None,
    openapi_url=None if settings.is_production else "/openapi.json",
)

app.state.limiter = enquiries.limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_list,
    allow_methods=["GET", "POST", "PATCH"],
    allow_headers=["Content-Type", "Authorization"],
)

# Creates tables on first start. For future schema changes, add Alembic migrations.
Base.metadata.create_all(bind=engine)

app.include_router(enquiries.router)
app.include_router(auth.router)
app.include_router(admin.router)


@app.get("/api/health", tags=["public"])
def health():
    return {"status": "ok"}
