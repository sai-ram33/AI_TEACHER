from __future__ import annotations

from config import Config
from llms.model_config import MODELS


class LLMFactory:
    @staticmethod
    def create(provider_name: str, config: type[Config] = Config):
        provider_key = (provider_name or 'custom').lower()
        model_config = MODELS.get(provider_key, MODELS['custom'])

        if provider_key == 'openai':
            from llms.providers.openai_provider import OpenAIProvider
            return OpenAIProvider(config, model_config)
        if provider_key == 'gemini':
            from llms.providers.gemini_provider import GeminiProvider
            return GeminiProvider(config, model_config)
        if provider_key in {'anthropic', 'claude'}:
            from llms.providers.anthropic_provider import AnthropicProvider
            return AnthropicProvider(config, model_config)
        if provider_key == 'groq':
            from llms.providers.groq_provider import GroqProvider
            return GroqProvider(config, model_config)
        if provider_key == 'ollama':
            from llms.providers.ollama_provider import OllamaProvider
            return OllamaProvider(config, model_config)
        if provider_key == 'huggingface':
            from llms.providers.huggingface_provider import HuggingFaceProvider
            return HuggingFaceProvider(config, model_config)
        if provider_key == 'lm_studio':
            from llms.providers.local_llm_provider import LocalLLMProvider
            return LocalLLMProvider(config, model_config)
        if provider_key == 'local_llm':
            from llms.providers.local_llm_provider import LocalLLMProvider
            return LocalLLMProvider(config, model_config)
        if provider_key == 'mistral':
            from llms.providers.mistral_provider import MistralProvider
            return MistralProvider(config, model_config)
        if provider_key == 'deepseek':
            from llms.providers.deepseek_provider import DeepSeekProvider
            return DeepSeekProvider(config, model_config)
        if provider_key == 'qwen':
            from llms.providers.qwen_provider import QwenProvider
            return QwenProvider(config, model_config)
        if provider_key == 'mock':
            from llms.providers.custom_provider import CustomProvider
            return CustomProvider(config, model_config, provider_key='mock')

        from llms.providers.custom_provider import CustomProvider
        return CustomProvider(config, model_config, provider_key=provider_key)
