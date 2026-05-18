import json
import base64
import time
from typing import Any


WEAK_ALGORITHMS = {"none", "HS256"}


def _decode_segment(segment: str) -> dict[str, Any]:
    padding = 4 - len(segment) % 4
    if padding != 4:
        segment += "=" * padding
    decoded = base64.urlsafe_b64decode(segment)
    return json.loads(decoded)


def decode_jwt(token: str) -> dict[str, Any]:
    parts = token.strip().split(".")
    if len(parts) != 3:
        raise ValueError("Invalid JWT format: must have 3 parts")

    header = _decode_segment(parts[0])
    payload = _decode_segment(parts[1])

    warnings: list[str] = []

    # Check expiration
    exp = payload.get("exp")
    expired = False
    if exp is not None:
        try:
            expired = float(exp) < time.time()
            if expired:
                warnings.append("Token is expired")
        except (ValueError, TypeError):
            warnings.append("Invalid expiration value")

    # Check algorithm
    alg = header.get("alg", "")
    if alg.lower() in {a.lower() for a in WEAK_ALGORITHMS}:
        warnings.append(f"Weak algorithm detected: {alg}")

    return {
        "header": header,
        "payload": payload,
        "expired": expired,
        "warnings": warnings,
    }
