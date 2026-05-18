from pydantic import BaseModel, Field


class BcryptHashRequest(BaseModel):
    password: str = Field(..., max_length=72)
    rounds: int = Field(default=12, ge=4, le=16)


class BcryptHashResponse(BaseModel):
    hash: str
    rounds: int


class BcryptVerifyRequest(BaseModel):
    password: str = Field(..., max_length=72)
    hash: str = Field(..., max_length=200)


class BcryptVerifyResponse(BaseModel):
    match: bool
