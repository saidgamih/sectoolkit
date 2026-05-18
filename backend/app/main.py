from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded

from app.core.config import settings
from app.api.password import router as password_router
from app.api.hash import router as hash_router
from app.api.bcrypt_routes import router as bcrypt_router
from app.api.jwt_routes import router as jwt_router

limiter = Limiter(key_func=get_remote_address)

app = FastAPI(
    title=settings.APP_NAME,
    docs_url="/docs" if settings.DEBUG else None,
    redoc_url=None,
)

app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins_list,
    allow_credentials=True,
    allow_methods=["POST"],
    allow_headers=["*"],
)

app.include_router(password_router, prefix="/api/internal")
app.include_router(hash_router, prefix="/api/internal")
app.include_router(bcrypt_router, prefix="/api/internal")
app.include_router(jwt_router, prefix="/api/internal")


@app.get("/health")
async def health_check():
    return {"status": "ok"}
