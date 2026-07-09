from __future__ import annotations


def build_coding_prompt(message: str, conversation_context: str | None = None) -> str:
    context = f'\n\nConversation context:\n{conversation_context}' if conversation_context else ''
    return (
        'You are a senior programming tutor. Explain code clearly, include runnable snippets, and prefer structured Markdown output.\n'
        f'User message: {message}{context}'
    )
