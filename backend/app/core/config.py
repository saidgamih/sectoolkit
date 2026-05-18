from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    APP_NAME: str = "SaysuSec Toolkit API"
    DEBUG: bool = False
    ALLOWED_ORIGINS: str = "http://localhost:3000"
    INTERNAL_API_KEY: str = "internal-secret-key-change-in-production"
    DATABASE_URL: str = "mysql+pymysql://toolkit:toolkit@mariadb:3306/toolkit"
    RATE_LIMIT: str = "100/15minutes"

    @property
    def allowed_origins_list(self) -> list[str]:
        return [o.strip() for o in self.ALLOWED_ORIGINS.split(",") if o.strip()]

    class Config:
        env_file = ".env"


settings = Settings()
