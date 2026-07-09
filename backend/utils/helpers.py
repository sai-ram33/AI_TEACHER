from __future__ import annotations

import hashlib
import os
from datetime import datetime, timezone
from pathlib import Path
from uuid import uuid4


def utcnow() -> datetime:
    return datetime.now(timezone.utc)


def safe_filename(original_name: str) -> str:
    suffix = Path(original_name).suffix.lower()
    digest = hashlib.sha256(f'{original_name}-{uuid4()}'.encode('utf-8')).hexdigest()[:16]
    return f'{digest}{suffix}'


def ensure_directory(path: str) -> None:
    Path(path).mkdir(parents=True, exist_ok=True)
