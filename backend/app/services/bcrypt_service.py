import bcrypt as _bcrypt


def hash_password(password: str, rounds: int = 12) -> str:
    salt = _bcrypt.gensalt(rounds=rounds)
    hashed = _bcrypt.hashpw(password.encode("utf-8"), salt)
    return hashed.decode("utf-8")


def verify_password(password: str, hashed: str) -> bool:
    try:
        return _bcrypt.checkpw(
            password.encode("utf-8"), hashed.encode("utf-8")
        )
    except (ValueError, TypeError):
        return False
