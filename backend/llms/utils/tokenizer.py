from __future__ import annotations


def count_tokens(text: str) -> int:
    return max(1, len(text.split())) if text else 0
