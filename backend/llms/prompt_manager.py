from __future__ import annotations

from llms.prompts.audio_prompt import build_audio_prompt
from llms.prompts.coding_prompt import build_coding_prompt
from llms.prompts.teacher_prompt import build_teacher_prompt
from llms.prompts.vision_prompt import build_vision_prompt


class PromptManager:
    def get_prompt(self, prompt_type: str, message: str, conversation_context: str | None = None) -> str:
        mapping = {
            'teacher': build_teacher_prompt,
            'coding': build_coding_prompt,
            'vision': build_vision_prompt,
            'audio': build_audio_prompt,
        }
        builder = mapping.get(prompt_type, build_teacher_prompt)
        return builder(message, conversation_context=conversation_context)
