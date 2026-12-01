from functools import lru_cache
from pydantic_settings import BaseSettings, SettingsConfigDict

DEV_SECRET = "dev-only-secret-change-me"


class Settings(BaseSettings):
    """All settings come from environment variables or the .env file. No secrets in code."""

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    environment: str = "development"
    database_url: str = "sqlite:///./mream.db"
    secret_key: str = DEV_SECRET
    cors_origins: str = "http://localhost:5173"
    admin_username: str = "admin"
    resend_api_key: str = ""
    email_from: str = "MREAM Website <no-reply@metarefineam.com>"
    notify_email: str = ""
    turnstile_secret: str = ""
    access_token_minutes: int = 480

    @property
    def cors_list(self) -> list[str]:
        return [o.strip() for o in self.cors_origins.split(",") if o.strip()]

    @property
    def is_production(self) -> bool:
        return self.environment.lower() == "production"


@lru_cache
def get_settings() -> Settings:
    s = Settings()
    if s.is_production and s.secret_key == DEV_SECRET:
        raise RuntimeError("SECRET_KEY must be set to a strong random value in production.")
    return s
