from fastapi import APIRouter, Depends

from app.core.security import verify_internal_key
from app.schemas.bcrypt import (
    BcryptHashRequest,
    BcryptHashResponse,
    BcryptVerifyRequest,
    BcryptVerifyResponse,
)
from app.services.bcrypt_service import hash_password, verify_password

router = APIRouter(prefix="/bcrypt", tags=["bcrypt"])


@router.post("/hash", response_model=BcryptHashResponse)
async def api_bcrypt_hash(
    req: BcryptHashRequest,
    _: None = Depends(verify_internal_key),
) -> BcryptHashResponse:
    hashed = hash_password(req.password, req.rounds)
    return BcryptHashResponse(hash=hashed, rounds=req.rounds)


@router.post("/verify", response_model=BcryptVerifyResponse)
async def api_bcrypt_verify(
    req: BcryptVerifyRequest,
    _: None = Depends(verify_internal_key),
) -> BcryptVerifyResponse:
    match = verify_password(req.password, req.hash)
    return BcryptVerifyResponse(match=match)
