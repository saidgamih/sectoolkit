from pydantic import BaseModel, Field


class PasswordGenerateRequest(BaseModel):
    length: int = Field(default=16, ge=4, le=128)
    uppercase: bool = True
    lowercase: bool = True
    numbers: bool = True
    symbols: bool = True
    passphrase: bool = False
    word_count: int = Field(default=4, ge=3, le=10)


class PasswordGenerateResponse(BaseModel):
    password: str
    strength: str
    entropy: float
