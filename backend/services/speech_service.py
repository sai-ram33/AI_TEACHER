from __future__ import annotations

from pathlib import Path

from ai.response_formatter import ResponseFormatter


class SpeechService:
    def transcribe(self, file_path: str) -> str:
        suffix = Path(file_path).suffix.lower()
        if suffix not in {'.wav', '.mp3', '.m4a'}:
            return 'Unsupported audio format.'
        return ResponseFormatter.format_placeholder()['content']['text']
