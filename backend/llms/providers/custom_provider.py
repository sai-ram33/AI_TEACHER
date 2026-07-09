from __future__ import annotations

from llms.providers.base_provider import RestProviderBase


class CustomProvider(RestProviderBase):
    def __init__(self, config, model_config: dict, provider_key: str = 'custom'):
        self.provider_key = provider_key
        self.provider_name = provider_key
        super().__init__(config, model_config)
        self.model_name = getattr(config, 'LLM_MODEL', None) or model_config.get('text') or config.DEFAULT_MODEL

    def _api_key(self) -> str:
        return ''
