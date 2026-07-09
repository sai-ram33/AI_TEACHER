from __future__ import annotations

import os
from typing import Any

from .constants import ALLOWED_UPLOAD_EXTENSIONS, MESSAGE_TYPES


def is_valid_email(email: str | None) -> bool:
    return bool(email and '@' in email and '.' in email.split('@')[-1])


def is_strong_password(password: str | None) -> bool:
    if not password or len(password) < 8:
        return False
    return any(ch.isalpha() for ch in password) and any(ch.isdigit() for ch in password)


def allowed_file(filename: str | None) -> bool:
    if not filename or '.' not in filename:
        return False
    return filename.rsplit('.', 1)[1].lower() in ALLOWED_UPLOAD_EXTENSIONS


def normalize_message_type(message_type: str | None) -> str:
    candidate = (message_type or 'text').lower()
    return candidate if candidate in MESSAGE_TYPES else 'text'


def as_int(value: Any, default: int | None = None) -> int | None:
    try:
        return int(value)
    except (TypeError, ValueError):
        return default
