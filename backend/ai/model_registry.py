from __future__ import annotations

MODEL_REGISTRY: dict[str, dict[str, str]] = {}


def register_model(name: str, config: dict[str, str]) -> None:
    MODEL_REGISTRY[name] = config


def get_model(name: str) -> dict[str, str] | None:
    return MODEL_REGISTRY.get(name)
