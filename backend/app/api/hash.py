from fastapi import APIRouter, Depends

from app.core.security import verify_internal_key
from app.schemas.hash import HashGenerateRequest, HashGenerateResponse
from app.services.hash_service import generate_hash

router = APIRouter(prefix="/hash", tags=["hash"])


@router.post("/generate", response_model=HashGenerateResponse)
async def api_generate_hash(
    req: HashGenerateRequest,
    _: None = Depends(verify_internal_key),
) -> HashGenerateResponse:
    result = generate_hash(req.text, req.algorithm)
    return HashGenerateResponse(hash=result, algorithm=req.algorithm)
