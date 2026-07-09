from __future__ import annotations

from pathlib import Path

from ai.response_formatter import ResponseFormatter


class VisionService:
    def analyze(self, file_path: str) -> str:
        suffix = Path(file_path).suffix.lower()
        if suffix not in {'.png', '.jpg', '.jpeg', '.webp', '.pdf'}:
            return 'Unsupported image format.'
        return ResponseFormatter.format_placeholder()['content']['text']
