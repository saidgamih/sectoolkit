from pydantic import BaseModel, Field
from typing import Literal


class HashGenerateRequest(BaseModel):
    text: str = Field(..., max_length=10000)
    algorithm: Literal["md5", "sha1", "sha256", "sha512"] = "sha256"


class HashGenerateResponse(BaseModel):
    hash: str
    algorithm: str
