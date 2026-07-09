from __future__ import annotations

from llms.providers.base_provider import RestProviderBase


class GroqProvider(RestProviderBase):
    provider_name = 'groq'
    api_base_url = 'https://api.groq.com/openai/v1/chat/completions'
    api_key_header = 'Authorization'

    def _api_key(self) -> str:
        return f'Bearer {getattr(self.config, "GROQ_API_KEY", "")}'
