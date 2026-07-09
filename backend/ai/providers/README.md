# Providers

This folder is intentionally empty except for documentation.

Add your Hugging Face provider implementation here later.

Recommended steps:
1. Create a new provider file in this folder.
2. Implement the `BaseAIModel` interface.
3. Register the provider in `ai/model_registry.py` if needed.
4. Inject the provider into `AIManager` from the backend service layer.

No provider code should be added until you are ready to integrate your own model.