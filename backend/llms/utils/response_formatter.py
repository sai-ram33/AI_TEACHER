from __future__ import annotations

from typing import Any


def normalize_response(provider: str, model: str, content: dict[str, Any], usage: dict[str, Any] | None = None, success: bool = True, error: str | None = None) -> dict:
    normalized_content = {
        'text': content.get('text', ''),
        'markdown': content.get('markdown', content.get('text', '')),
        'code': content.get('code', []),
        'tables': content.get('tables', []),
        'latex': content.get('latex', []),
        'mermaid': content.get('mermaid', []),
        'charts': content.get('charts', []),
        'images': content.get('images', []),
        'steps': content.get('steps', []),
    }
    return {
        'success': success,
        'provider': provider,
        'model': model,
        'content': normalized_content,
        'usage': usage or {'prompt_tokens': 0, 'completion_tokens': 0, 'total_tokens': 0},
        'error': error,
    }
