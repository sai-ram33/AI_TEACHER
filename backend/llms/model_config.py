MODELS = {
    'openai': {'text': 'gpt-4.1-mini', 'vision': 'gpt-4o-mini', 'embedding': 'text-embedding-3-small'},
    'gemini': {'text': 'gemini-2.5-pro', 'vision': 'gemini-2.5-pro', 'embedding': 'text-embedding-004'},
    'anthropic': {'text': 'claude-3-5-sonnet-latest', 'vision': 'claude-3-5-sonnet-latest', 'embedding': 'claude-embed-1'},
    'groq': {'text': 'llama-3.3-70b-versatile', 'vision': 'llama-3.2-90b-vision-preview', 'embedding': 'nomic-embed-text'},
    'ollama': {'text': 'llama3.1', 'vision': 'llama3.2-vision', 'embedding': 'nomic-embed-text'},
    'huggingface': {'text': 'meta-llama/Meta-Llama-3.1-8B-Instruct', 'vision': 'google/pix2struct-base', 'embedding': 'sentence-transformers/all-MiniLM-L6-v2'},
    'lm_studio': {'text': 'local-model', 'vision': 'local-vision-model', 'embedding': 'local-embedding-model'},
    'local_llm': {'text': 'llama.cpp', 'vision': 'llava', 'embedding': 'bge-small'},
    'mistral': {'text': 'mistral-large-latest', 'vision': 'pixtral-large-latest', 'embedding': 'mistral-embed'},
    'deepseek': {'text': 'deepseek-chat', 'vision': 'deepseek-vl2', 'embedding': 'deepseek-embed'},
    'qwen': {'text': 'qwen-max', 'vision': 'qwen-vl-max', 'embedding': 'qwen-embed'},
    'custom': {'text': 'custom-model', 'vision': 'custom-vision-model', 'embedding': 'custom-embedding-model'},
}
