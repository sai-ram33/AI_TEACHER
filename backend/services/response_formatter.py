from __future__ import annotations

from typing import Any


def _stringify(value: Any) -> str:
    if value is None:
        return ''
    if isinstance(value, str):
        return value
    return str(value)


def format_response(payload: Any, response_type: str = 'mixed', success: bool = True, message: str = 'OK') -> dict:
    if isinstance(payload, dict) and 'content' in payload:
        content = payload['content']
    elif isinstance(payload, dict):
        content = payload
    else:
        text = _stringify(payload)
        content = {
            'text': text,
            'markdown': text,
            'code': '',
            'table': [],
            'diagram': '',
            'chart': {},
            'latex': '',
            'image': '',
            'steps': [],
        }

    normalized = {
        'text': _stringify(content.get('text', '')),
        'markdown': _stringify(content.get('markdown', content.get('text', ''))),
        'code': _stringify(content.get('code', '')),
        'table': content.get('table', []),
        'diagram': _stringify(content.get('diagram', '')),
        'chart': content.get('chart', {}),
        'latex': _stringify(content.get('latex', '')),
        'image': _stringify(content.get('image', '')),
        'steps': content.get('steps', []),
    }

    return {
        'success': success,
        'type': response_type,
        'message': message,
        'content': normalized,
    }
