from fastapi import APIRouter, Depends, HTTPException

from app.core.security import verify_internal_key
from app.schemas.jwt import JWTDecodeRequest, JWTDecodeResponse
from app.services.jwt_service import decode_jwt

router = APIRouter(prefix="/jwt", tags=["jwt"])


@router.post("/decode", response_model=JWTDecodeResponse)
async def api_decode_jwt(
    req: JWTDecodeRequest,
    _: None = Depends(verify_internal_key),
) -> JWTDecodeResponse:
    try:
        result = decode_jwt(req.token)
    except (ValueError, Exception) as e:
        raise HTTPException(status_code=400, detail=str(e))

    return JWTDecodeResponse(**result)
