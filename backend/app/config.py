import os
from pathlib import Path

from pydantic import Field
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    app_name: str = "WildSight AI API"
    model_path: str = Field(default=str(Path(__file__).resolve().parents[2] / "best_wildlife.pt"))
    confidence_threshold: float = 0.25
    iou_threshold: float = 0.45
    max_upload_mb: int = 10
    allowed_types: tuple[str, ...] = ("image/jpeg", "image/png", "image/webp")
    cors_origins: list[str] = Field(default=["http://localhost:5173"])

    class Config:
        env_file = ".env"
        env_prefix = "WILDSIGHT_"


settings = Settings()

if "*" in settings.cors_origins and os.getenv("ENV", "dev") == "prod":
    raise RuntimeError("Wildcard CORS is not allowed in production")
