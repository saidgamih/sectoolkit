from fastapi import APIRouter, Depends

from app.core.security import verify_internal_key
from app.schemas.password import PasswordGenerateRequest, PasswordGenerateResponse
from app.services.password_service import generate_password, generate_passphrase

router = APIRouter(prefix="/password", tags=["password"])


@router.post("/generate", response_model=PasswordGenerateResponse)
async def api_generate_password(
    req: PasswordGenerateRequest,
    _: None = Depends(verify_internal_key),
) -> PasswordGenerateResponse:
    if req.passphrase:
        password, strength, entropy = generate_passphrase(req.word_count)
    else:
        password, strength, entropy = generate_password(
            length=req.length,
            uppercase=req.uppercase,
            lowercase=req.lowercase,
            numbers=req.numbers,
            symbols=req.symbols,
        )

    return PasswordGenerateResponse(
        password=password,
        strength=strength,
        entropy=round(entropy, 2),
    )
