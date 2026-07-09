from __future__ import annotations


class AIError(Exception):
    pass


class AIProviderNotConfigured(AIError):
    pass


class ModelNotFound(AIError):
    pass


class InvalidPrompt(AIError):
    pass


class UnsupportedInput(AIError):
    pass


class AIInitializationError(AIError):
    pass
