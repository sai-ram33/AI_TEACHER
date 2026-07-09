from __future__ import annotations

from llms.providers.base_provider import RestProviderBase


class AnthropicProvider(RestProviderBase):
    provider_name = 'anthropic'
    api_base_url = 'https://api.anthropic.com/v1/messages'
    api_key_header = 'x-api-key'

    def _api_key(self) -> str:
        return getattr(self.config, 'ANTHROPIC_API_KEY', '')
