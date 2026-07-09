from __future__ import annotations

import time
from typing import Any, Generator

import httpx

from llms.base_llm import BaseLLM, LLMResponse, LLMUsage
from llms.utils.parser import safe_json_parse
from llms.utils.response_formatter import normalize_response
from llms.utils.tokenizer import count_tokens


class RestProviderBase(BaseLLM):
    api_base_url: str = ''
    api_key_header: str | None = None
    provider_name: str = 'rest'

    def initialize(self) -> None:
        self.initialized = True

    def _headers(self) -> dict[str, str]:
        headers: dict[str, str] = {'Content-Type': 'application/json'}
        api_key = self._api_key()
        if self.api_key_header and api_key:
            headers[self.api_key_header] = api_key
        return headers

    def _api_key(self) -> str:
        return ''

    def _endpoint(self, operation: str) -> str:
        return self.api_base_url.rstrip('/')

    def _payload(self, prompt: str, operation: str, **kwargs) -> dict[str, Any]:
        payload = {
            'prompt': prompt,
            'model': self.model_name,
            'operation': operation,
            'temperature': kwargs.get('temperature', 0.2),
        }
        if 'image_path' in kwargs:
            payload['image_path'] = kwargs['image_path']
        if 'audio_path' in kwargs:
            payload['audio_path'] = kwargs['audio_path']
        if 'embedding_text' in kwargs:
            payload['embedding_text'] = kwargs['embedding_text']
        return payload

    def _request(self, operation: str, prompt: str, **kwargs) -> dict[str, Any]:
        if not self.api_base_url:
            return self._mock_response(prompt, operation)

        try:
            response = httpx.post(
                self._endpoint(operation),
                json=self._payload(prompt, operation, **kwargs),
                headers=self._headers(),
                timeout=kwargs.get('timeout', 30),
            )
            response.raise_for_status()
            return safe_json_parse(response.json())
        except Exception as error:
            raise RuntimeError(f'{self.provider_name} request failed') from error

    def _mock_response(self, prompt: str, operation: str) -> dict[str, Any]:
        return {
            'text': f'{self.provider_name} fallback response for: {prompt}',
            'markdown': f'## {self.provider_name.title()} Response\n\n{prompt}',
            'code': ['print("example")'],
            'tables': [[['Topic', 'Detail'], ['Prompt', prompt]]],
            'latex': ['x = y'],
            'mermaid': ['graph TD\nA[Question] --> B[Answer]'],
            'charts': [{'type': 'bar', 'data': [1, 2, 3]}],
            'images': [],
            'steps': ['Read the prompt', 'Generate response', 'Return structured output'],
        }

    def _normalize(self, payload: dict[str, Any], operation: str) -> LLMResponse:
        content = payload.get('content') if isinstance(payload, dict) else None
        if not isinstance(content, dict):
            content = payload if isinstance(payload, dict) else {'text': str(payload)}

        text = content.get('text') or content.get('markdown') or ''
        usage = payload.get('usage', {}) if isinstance(payload, dict) else {}
        return LLMResponse(
            success=True,
            provider=self.provider_name,
            model=self.model_name,
            content=normalize_response(self.provider_name, self.model_name, content, usage=usage),
            usage=LLMUsage(
                prompt_tokens=int(usage.get('prompt_tokens', count_tokens(text))),
                completion_tokens=int(usage.get('completion_tokens', count_tokens(text))),
                total_tokens=int(usage.get('total_tokens', count_tokens(text) * 2)),
                cost=usage.get('cost'),
            ),
        )

    def generate_text(self, prompt: str, **kwargs) -> LLMResponse:
        payload = self._request('text', prompt, **kwargs)
        return self._normalize(payload, 'text')

    def generate_stream(self, prompt: str, **kwargs) -> Generator[str, None, None]:
        response = self.generate_text(prompt, **kwargs)
        yield response.content.get('content', {}).get('text', '') if 'content' in response.content else response.content.get('text', '')

    def generate_json(self, prompt: str, **kwargs) -> LLMResponse:
        return self.generate_text(prompt, **kwargs)

    def generate_markdown(self, prompt: str, **kwargs) -> LLMResponse:
        return self.generate_text(prompt, **kwargs)

    def analyze_image(self, prompt: str, image_path: str, **kwargs) -> LLMResponse:
        payload = self._request('vision', prompt, image_path=image_path, **kwargs)
        return self._normalize(payload, 'vision')

    def transcribe_audio(self, prompt: str, audio_path: str, **kwargs) -> LLMResponse:
        payload = self._request('audio', prompt, audio_path=audio_path, **kwargs)
        return self._normalize(payload, 'audio')

    def embed_text(self, text: str, **kwargs) -> list[float]:
        payload = self._request('embedding', text, embedding_text=text, **kwargs)
        embeddings = payload.get('embedding') or payload.get('embeddings') or []
        if isinstance(embeddings, list):
            return [float(item) for item in embeddings[:1536]]
        return [0.0] * 8

    def health_check(self) -> dict[str, Any]:
        started = time.perf_counter()
        try:
            self.initialize()
            duration_ms = int((time.perf_counter() - started) * 1000)
            return {'provider': self.provider_name, 'model': self.model_name, 'status': 'available', 'latency_ms': duration_ms}
        except Exception as error:
            return {'provider': self.provider_name, 'model': self.model_name, 'status': 'unavailable', 'error': str(error)}
