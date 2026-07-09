from __future__ import annotations

from ai.prompts.audio_prompt import AUDIO_PROMPT
from ai.prompts.machine_learning_prompt import MACHINE_LEARNING_PROMPT
from ai.prompts.mathematics_prompt import MATHEMATICS_PROMPT
from ai.prompts.programming_prompt import PROGRAMMING_PROMPT
from ai.prompts.science_prompt import SCIENCE_PROMPT
from ai.prompts.teacher_prompt import TEACHER_PROMPT
from ai.prompts.vision_prompt import VISION_PROMPT


class PromptManager:
    PROMPTS = {
        'teacher': TEACHER_PROMPT,
        'programming': PROGRAMMING_PROMPT,
        'machine_learning': MACHINE_LEARNING_PROMPT,
        'mathematics': MATHEMATICS_PROMPT,
        'science': SCIENCE_PROMPT,
        'vision': VISION_PROMPT,
        'audio': AUDIO_PROMPT,
    }

    def build_prompt(self, prompt_type: str, message: str, context: str | None = None) -> str:
        prefix = self.PROMPTS.get(prompt_type, self.PROMPTS['teacher'])
        context_block = f'\n\nContext:\n{context}' if context else ''
        return f'{prefix}\n\nMessage:\n{message}{context_block}'
