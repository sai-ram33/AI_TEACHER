from __future__ import annotations

from dataclasses import dataclass
import logging

from config import Config
from ai.ai_manager import AIManager
from ai.prompt_manager import PromptManager

logger = logging.getLogger(__name__)

@dataclass
class LLMResult:
    response_type: str
    content: dict


class LLMService:
    def __init__(self, config: type[Config] = Config):
        self.config = config
        self.prompt_manager = PromptManager()
        self.ai_manager = AIManager()

    def generate(self, user_message: str, conversation_context: str | None = None, modality: str = 'text') -> LLMResult:
        prompt_type = 'vision' if modality == 'image' else 'audio' if modality == 'audio' else 'teacher'
        logger.info('Request received for AI generation: modality=%s', modality)
        prompt = self.prompt_manager.build_prompt(prompt_type, user_message, context=conversation_context)
        logger.info('Prompt generated for AI generation')
        logger.info('AI Manager called')
        result = self.ai_manager.call(prompt, mode=modality if modality in {'image', 'audio', 'json', 'embed'} else 'text', modality=modality)
        logger.info('Placeholder provider used')
        logger.info('Response returned from AI Manager')
        return LLMResult(
            response_type='mixed',
            content=result,
        )
