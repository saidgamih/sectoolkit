import secrets
import string
import math

WORDLIST = [
    "correct", "horse", "battery", "staple", "cloud", "dragon", "monkey",
    "thunder", "castle", "river", "forest", "planet", "shadow", "crystal",
    "garden", "winter", "summit", "bridge", "falcon", "ocean", "silver",
    "marble", "copper", "velvet", "anchor", "breeze", "canyon", "diamond",
    "ember", "frost", "glacier", "harbor", "island", "jungle", "knight",
    "lantern", "meadow", "nebula", "oracle", "phoenix", "quartz", "raven",
    "sapphire", "temple", "umbra", "vortex", "whisper", "zenith", "aurora",
    "beacon", "cipher", "dagger", "eclipse", "flame", "granite", "horizon",
    "ivory", "jasper", "karma", "lotus", "mirror", "nexus", "obsidian",
    "prism", "quantum", "riddle", "storm", "titan", "unity", "voyage",
    "warden", "xenon", "yonder", "zephyr", "amber", "blaze", "comet",
    "drift", "echo", "forge", "glyph", "helix", "ignite", "jade",
]


def calculate_entropy(password: str, charset_size: int) -> float:
    if charset_size == 0:
        return 0.0
    return len(password) * math.log2(charset_size)


def assess_strength(entropy: float) -> str:
    if entropy < 28:
        return "very_weak"
    elif entropy < 36:
        return "weak"
    elif entropy < 60:
        return "moderate"
    elif entropy < 80:
        return "strong"
    else:
        return "very_strong"


def generate_password(
    length: int = 16,
    uppercase: bool = True,
    lowercase: bool = True,
    numbers: bool = True,
    symbols: bool = True,
) -> tuple[str, str, float]:
    charset = ""
    if uppercase:
        charset += string.ascii_uppercase
    if lowercase:
        charset += string.ascii_lowercase
    if numbers:
        charset += string.digits
    if symbols:
        charset += "!@#$%^&*()-_=+[]{}|;:,.<>?"

    if not charset:
        charset = string.ascii_lowercase

    password = "".join(secrets.choice(charset) for _ in range(length))
    entropy = calculate_entropy(password, len(charset))
    strength = assess_strength(entropy)

    return password, strength, entropy


def generate_passphrase(word_count: int = 4) -> tuple[str, str, float]:
    words = [secrets.choice(WORDLIST) for _ in range(word_count)]
    passphrase = "-".join(words)
    entropy = word_count * math.log2(len(WORDLIST))
    strength = assess_strength(entropy)

    return passphrase, strength, entropy
