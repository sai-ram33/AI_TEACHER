from __future__ import annotations

from abc import ABC, abstractmethod
from typing import Any, Generator


class BaseAIModel(ABC):
    @abstractmethod
    def initialize(self) -> None:
        raise NotImplementedError

    @abstractmethod
    def generate_text(self, prompt: str, **kwargs) -> dict[str, Any]:
        raise NotImplementedError

    @abstractmethod
    def generate_stream(self, prompt: str, **kwargs) -> Generator[str, None, None]:
        raise NotImplementedError

    @abstractmethod
    def generate_json(self, prompt: str, **kwargs) -> dict[str, Any]:
        raise NotImplementedError

    @abstractmethod
    def analyze_image(self, prompt: str, **kwargs) -> dict[str, Any]:
        raise NotImplementedError

    @abstractmethod
    def transcribe_audio(self, prompt: str, **kwargs) -> dict[str, Any]:
        raise NotImplementedError

    @abstractmethod
    def embed_text(self, text: str, **kwargs) -> list[float]:
        raise NotImplementedError

    @abstractmethod
    def health_check(self) -> dict[str, Any]:
        raise NotImplementedError
