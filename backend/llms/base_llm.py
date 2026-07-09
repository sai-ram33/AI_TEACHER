from __future__ import annotations

from abc import ABC, abstractmethod
from dataclasses import dataclass
from typing import Any, Generator


@dataclass
class LLMUsage:
    prompt_tokens: int = 0
    completion_tokens: int = 0
    total_tokens: int = 0
    cost: float | None = None


@dataclass
class LLMResponse:
    success: bool
    provider: str
    model: str
    content: dict[str, Any]
    usage: LLMUsage
    error: str | None = None


class BaseLLM(ABC):
    provider_name: str = 'base'

    def __init__(self, config, model_config: dict[str, Any]):
        self.config = config
        self.model_config = model_config
        self.model_name = getattr(config, 'LLM_MODEL', None) or model_config.get('text') or getattr(config, 'DEFAULT_MODEL', 'default')
        self.initialized = False

    @abstractmethod
    def initialize(self) -> None:
        raise NotImplementedError

    @abstractmethod
    def generate_text(self, prompt: str, **kwargs) -> LLMResponse:
        raise NotImplementedError

    def generate_stream(self, prompt: str, **kwargs) -> Generator[str, None, None]:
        yield self.generate_text(prompt, **kwargs).content.get('text', '')

    def generate_json(self, prompt: str, **kwargs) -> LLMResponse:
        return self.generate_text(prompt, **kwargs)

    def generate_markdown(self, prompt: str, **kwargs) -> LLMResponse:
        return self.generate_text(prompt, **kwargs)

    def analyze_image(self, prompt: str, image_path: str, **kwargs) -> LLMResponse:
        return self.generate_text(f'{prompt}\nImage path: {image_path}', **kwargs)

    def transcribe_audio(self, prompt: str, audio_path: str, **kwargs) -> LLMResponse:
        return self.generate_text(f'{prompt}\nAudio path: {audio_path}', **kwargs)

    def embed_text(self, text: str, **kwargs) -> list[float]:
        return [0.0] * 8

    def health_check(self) -> dict[str, Any]:
        return {'provider': self.provider_name, 'model': self.model_name, 'status': 'available'}
