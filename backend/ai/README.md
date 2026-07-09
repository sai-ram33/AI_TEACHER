# AI Layer

This layer is provider-agnostic and currently uses a placeholder model only.

## Current structure

- `base_model.py` defines the abstract interface.
- `ai_manager.py` owns the active AI object and returns placeholder responses.
- `prompt_manager.py` builds prompts without calling any model.
- `response_formatter.py` keeps every response in the same JSON shape.
- `model_registry.py` is intentionally empty until you register your own models.
- `schemas.py` defines the shared response and usage objects.

## Add a future provider

1. Add a provider file under `backend/ai/providers/`.
2. Implement `BaseAIModel` from `backend/ai/base_model.py`.
3. Register model names in `backend/ai/model_registry.py`.
4. Update `backend/ai/ai_manager.py` to inject the new provider.
5. Update `.env.example` and `.env` with your Hugging Face values when you are ready.

## Files to modify later

- `backend/ai/providers/`
- `backend/ai/model_registry.py`
- `backend/ai/ai_manager.py`
- `.env.example`
- `.env`

## Current behavior

The application returns placeholder structured responses so the frontend and API routes continue to function without any external AI integration.