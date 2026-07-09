from __future__ import annotations


def build_audio_prompt(message: str, conversation_context: str | None = None) -> str:
    context = f'\n\nConversation context:\n{conversation_context}' if conversation_context else ''
    return (
        'You are an audio tutor. Convert transcripts into concise, structured educational answers in Markdown.\n'
        f'User message: {message}{context}'
    )
