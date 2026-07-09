from __future__ import annotations

from typing import Any

from ai.schemas import AIContent, AIResponse, AIUsage


class ResponseFormatter:
    @staticmethod
    def format_placeholder(message: str = 'AI provider not configured yet.') -> dict[str, Any]:
        response = AIResponse(
            success=True,
            provider=None,
            model=None,
            message=message,
            content=AIContent(text='Waiting for Hugging Face model integration.', markdown='Waiting for Hugging Face model integration.'),
            usage=AIUsage(),
        )
        return response.to_dict()

    @staticmethod
    def format_response(
        *,
        success: bool,
        provider: str | None,
        model: str | None,
        text: str = '',
        markdown: str = '',
        code: list[Any] | None = None,
        tables: list[Any] | None = None,
        latex: list[Any] | None = None,
        mermaid: list[Any] | None = None,
        charts: list[Any] | None = None,
        images: list[Any] | None = None,
        steps: list[Any] | None = None,
        message: str = '',
        usage: dict[str, int] | None = None,
        error: str | None = None,
    ) -> dict[str, Any]:
        response = AIResponse(
            success=success,
            provider=provider,
            model=model,
            message=message,
            content=AIContent(
                text=text,
                markdown=markdown or text,
                code=code or [],
                tables=tables or [],
                latex=latex or [],
                mermaid=mermaid or [],
                charts=charts or [],
                images=images or [],
                steps=steps or [],
            ),
            usage=AIUsage(
                prompt_tokens=(usage or {}).get('prompt_tokens', 0),
                completion_tokens=(usage or {}).get('completion_tokens', 0),
                total_tokens=(usage or {}).get('total_tokens', 0),
            ),
            error=error,
        )
        return response.to_dict()
