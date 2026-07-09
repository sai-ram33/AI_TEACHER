from __future__ import annotations

from llms.providers.base_provider import RestProviderBase


class DeepSeekProvider(RestProviderBase):
    provider_name = 'deepseek'
    api_base_url = 'https://api.deepseek.com/v1/chat/completions'
    api_key_header = 'Authorization'

    def _api_key(self) -> str:
        return f'Bearer {getattr(self.config, "DEEPSEEK_API_KEY", "")}'
