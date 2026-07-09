from __future__ import annotations

from typing import Any, Generator

from ai.base_model import BaseAIModel
from ai.exceptions import AIProviderNotConfigured, InvalidPrompt, UnsupportedInput
from ai.response_formatter import ResponseFormatter


class PlaceholderAIModel(BaseAIModel):
    def initialize(self) -> None:
        return None

    def _placeholder(self) -> dict[str, Any]:
        return ResponseFormatter.format_placeholder()

    def generate_text(self, prompt: str, **kwargs) -> dict[str, Any]:
        if not prompt or not prompt.strip():
            raise InvalidPrompt('Prompt cannot be empty.')
        return self._placeholder()

    def generate_stream(self, prompt: str, **kwargs) -> Generator[str, None, None]:
        yield self.generate_text(prompt, **kwargs)['content']['text']

    def generate_json(self, prompt: str, **kwargs) -> dict[str, Any]:
        return self.generate_text(prompt, **kwargs)

    def analyze_image(self, prompt: str, **kwargs) -> dict[str, Any]:
        return self._placeholder()

    def transcribe_audio(self, prompt: str, **kwargs) -> dict[str, Any]:
        return self._placeholder()

    def embed_text(self, text: str, **kwargs) -> list[float]:
        return []

    def health_check(self) -> dict[str, Any]:
        return {'status': 'placeholder', 'provider': None, 'model': None}


class AIManager:
    def __init__(self, provider: BaseAIModel | None = None):
        self.provider = provider or PlaceholderAIModel()
        self.provider.initialize()

    def call(self, prompt: str, mode: str = 'text', **kwargs) -> dict[str, Any]:
        if not self.provider:
            raise AIProviderNotConfigured('AI provider not configured yet.')

        if mode == 'text':
            return self.provider.generate_text(prompt, **kwargs)
        if mode == 'json':
            return self.provider.generate_json(prompt, **kwargs)
        if mode == 'image':
            return self.provider.analyze_image(prompt, **kwargs)
        if mode == 'audio':
            return self.provider.transcribe_audio(prompt, **kwargs)
        if mode == 'embed':
            return {'success': True, 'provider': None, 'model': None, 'content': {'text': '', 'markdown': '', 'code': [], 'tables': [], 'latex': [], 'mermaid': [], 'charts': [], 'images': [], 'steps': []}, 'embeddings': self.provider.embed_text(prompt, **kwargs)}
        raise UnsupportedInput(f'Unsupported mode: {mode}')

    def stream(self, prompt: str, **kwargs) -> Generator[str, None, None]:
        return self.provider.generate_stream(prompt, **kwargs)

    def health_check(self) -> dict[str, Any]:
        return self.provider.health_check()
