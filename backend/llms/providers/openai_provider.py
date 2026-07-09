from __future__ import annotations

from llms.providers.base_provider import RestProviderBase


class OpenAIProvider(RestProviderBase):
    provider_name = 'openai'
    api_base_url = 'https://api.openai.com/v1/chat/completions'
    api_key_header = 'Authorization'

    def _api_key(self) -> str:
        return f'Bearer {getattr(self.config, "OPENAI_API_KEY", "")}'
