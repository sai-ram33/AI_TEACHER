from __future__ import annotations

from llms.providers.base_provider import RestProviderBase


class MistralProvider(RestProviderBase):
    provider_name = 'mistral'
    api_base_url = 'https://api.mistral.ai/v1/chat/completions'
    api_key_header = 'Authorization'

    def _api_key(self) -> str:
        return f'Bearer {getattr(self.config, "MISTRAL_API_KEY", "")}'
