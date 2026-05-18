from pydantic import BaseModel, Field
from typing import Any


class JWTDecodeRequest(BaseModel):
    token: str = Field(..., max_length=10000)


class JWTDecodeResponse(BaseModel):
    header: dict[str, Any]
    payload: dict[str, Any]
    expired: bool
    warnings: list[str]
