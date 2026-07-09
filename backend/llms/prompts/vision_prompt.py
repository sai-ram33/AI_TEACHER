from __future__ import annotations


def build_vision_prompt(message: str, conversation_context: str | None = None) -> str:
    context = f'\n\nConversation context:\n{conversation_context}' if conversation_context else ''
    return (
        'You are a vision tutor. Explain images with structured, educational Markdown and mention diagrams or tables if useful.\n'
        f'User message: {message}{context}'
    )
