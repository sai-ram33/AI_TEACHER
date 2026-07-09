from __future__ import annotations

from llms.providers.base_provider import RestProviderBase


class QwenProvider(RestProviderBase):
    provider_name = 'qwen'
    api_base_url = 'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions'
    api_key_header = 'Authorization'

    def _api_key(self) -> str:
        return f'Bearer {getattr(self.config, "QWEN_API_KEY", "")}'
