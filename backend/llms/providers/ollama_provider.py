from __future__ import annotations

from llms.providers.base_provider import RestProviderBase


class OllamaProvider(RestProviderBase):
    provider_name = 'ollama'

    def __init__(self, config, model_config: dict):
        self.api_base_url = getattr(config, 'OLLAMA_BASE_URL', 'http://127.0.0.1:11434').rstrip('/')
        super().__init__(config, model_config)

    def _endpoint(self, operation: str) -> str:
        return f'{self.api_base_url}/api/generate'
