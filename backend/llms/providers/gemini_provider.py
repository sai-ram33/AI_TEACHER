from __future__ import annotations

from llms.providers.base_provider import RestProviderBase


class GeminiProvider(RestProviderBase):
    provider_name = 'gemini'
    api_base_url = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro:generateContent'
    api_key_header = 'x-goog-api-key'

    def _api_key(self) -> str:
        return getattr(self.config, 'GEMINI_API_KEY', '')
