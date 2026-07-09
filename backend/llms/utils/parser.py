from __future__ import annotations

import json
from typing import Any


def safe_json_parse(value: str | dict[str, Any] | list[Any]) -> Any:
    if isinstance(value, (dict, list)):
        return value
    try:
        return json.loads(value)
    except Exception:
        return value
