from __future__ import annotations

from llms.providers.base_provider import RestProviderBase


class HuggingFaceProvider(RestProviderBase):
    provider_name = 'huggingface'
    api_base_url = 'https://api-inference.huggingface.co/models'
    api_key_header = 'Authorization'

    def _api_key(self) -> str:
        return f'Bearer {getattr(self.config, "HUGGINGFACE_API_KEY", getattr(self.config, "HF_API_TOKEN", ""))}'
