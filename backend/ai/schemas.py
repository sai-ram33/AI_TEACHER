from __future__ import annotations

from dataclasses import dataclass, field
from typing import Any


@dataclass
class AIUsage:
    prompt_tokens: int = 0
    completion_tokens: int = 0
    total_tokens: int = 0


@dataclass
class AIContent:
    text: str = ''
    markdown: str = ''
    code: list[Any] = field(default_factory=list)
    tables: list[Any] = field(default_factory=list)
    latex: list[Any] = field(default_factory=list)
    mermaid: list[Any] = field(default_factory=list)
    charts: list[Any] = field(default_factory=list)
    images: list[Any] = field(default_factory=list)
    steps: list[Any] = field(default_factory=list)


@dataclass
class AIResponse:
    success: bool = True
    provider: str | None = None
    model: str | None = None
    content: AIContent = field(default_factory=AIContent)
    usage: AIUsage = field(default_factory=AIUsage)
    message: str = ''
    error: str | None = None

    def to_dict(self) -> dict[str, Any]:
        return {
            'success': self.success,
            'provider': self.provider,
            'model': self.model,
            'message': self.message,
            'content': {
                'text': self.content.text,
                'markdown': self.content.markdown,
                'code': self.content.code,
                'tables': self.content.tables,
                'latex': self.content.latex,
                'mermaid': self.content.mermaid,
                'charts': self.content.charts,
                'images': self.content.images,
                'steps': self.content.steps,
            },
            'usage': {
                'prompt_tokens': self.usage.prompt_tokens,
                'completion_tokens': self.usage.completion_tokens,
                'total_tokens': self.usage.total_tokens,
            },
            'error': self.error,
        }
