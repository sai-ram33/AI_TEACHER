from __future__ import annotations


def build_teacher_prompt(message: str, conversation_context: str | None = None) -> str:
    context = f'\n\nConversation context:\n{conversation_context}' if conversation_context else ''
    return (
        'You are an expert AI teacher. Return structured educational content in Markdown, with Mermaid, tables, code blocks, and LaTeX when useful.\n'
        f'User message: {message}{context}'
    )
