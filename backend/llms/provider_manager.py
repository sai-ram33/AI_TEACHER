from __future__ import annotations

import time
from dataclasses import dataclass
from typing import Any

from config import Config
from llms.model_config import MODELS
from utils.logger import get_request_logger


@dataclass
class ProviderExecutionResult:
    response: Any
    provider: str
    model: str
    duration_ms: int


class ProviderManager:
    def __init__(self, config: type[Config] = Config):
        self.config = config
        self.logger = get_request_logger()
        self.provider_name = (config.LLM_PROVIDER or 'custom').lower()
        self.provider = None

    def _load_provider(self):
        from llms.llm_factory import LLMFactory

        if self.provider is None:
            self.provider = LLMFactory.create(self.provider_name, self.config)
            self.provider.initialize()
        return self.provider

    def _has_valid_credentials(self, provider) -> bool:
        provider_key = provider.provider_name
        if provider_key in {'ollama', 'local_llm', 'mock', 'custom'}:
            return True

        api_key = str(getattr(provider, '_api_key', lambda: '')() or '').strip()
        return api_key not in {'', 'Bearer', 'Bearer '}

    def _run_with_retries(self, provider, operation: str, retries: int = 2, **kwargs):
        last_error: Exception | None = None
        for attempt in range(retries + 1):
            try:
                method = getattr(provider, operation)
                return method(**kwargs)
            except Exception as error:
                last_error = error
                if attempt >= retries:
                    break
                time.sleep(0.2 * (attempt + 1))
        if last_error:
            raise last_error
        raise RuntimeError('LLM provider execution failed')

    def run(self, operation: str = 'generate_text', **kwargs) -> ProviderExecutionResult:
        provider = self._load_provider()
        start = time.perf_counter()
        try:
            if not self._has_valid_credentials(provider):
                raise RuntimeError(f'Invalid or missing credentials for provider {provider.provider_name}')

            response = self._run_with_retries(provider, operation, **kwargs)
            duration_ms = int((time.perf_counter() - start) * 1000)
            usage = getattr(response, 'usage', None)
            self.logger.info(
                'LLM provider=%s model=%s operation=%s duration_ms=%s prompt_tokens=%s completion_tokens=%s total_tokens=%s cost=%s',
                provider.provider_name,
                provider.model_name,
                operation,
                duration_ms,
                getattr(usage, 'prompt_tokens', 0),
                getattr(usage, 'completion_tokens', 0),
                getattr(usage, 'total_tokens', 0),
                getattr(usage, 'cost', None),
            )
            return ProviderExecutionResult(response=response, provider=provider.provider_name, model=provider.model_name, duration_ms=duration_ms)
        except Exception as error:
            self.logger.exception('LLM provider failure provider=%s operation=%s', self.provider_name, operation)
            fallback_provider = self._fallback_provider()
            if fallback_provider and fallback_provider.provider_name != provider.provider_name:
                fallback_provider.initialize()
                response = self._run_with_retries(fallback_provider, operation, **kwargs)
                duration_ms = int((time.perf_counter() - start) * 1000)
                return ProviderExecutionResult(response=response, provider=fallback_provider.provider_name, model=fallback_provider.model_name, duration_ms=duration_ms)
            raise error

    def _fallback_provider(self):
        fallback_name = 'custom' if self.provider_name != 'custom' else 'mock'
        from llms.llm_factory import LLMFactory

        return LLMFactory.create(fallback_name, self.config)
