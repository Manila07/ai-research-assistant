"""
Application Configuration
-------------------------
Loads environment variables and provides settings
for the AI Research Assistant.
"""

from dotenv import load_dotenv
import os
from pathlib import Path

# Load .env from the backend directory
backend_dir = Path(__file__).parent
load_dotenv(backend_dir / ".env")

# --- LLM Settings ---
LLM_API_KEY: str = os.getenv("LLM_API_KEY", "")
LLM_MODEL_NAME: str = os.getenv("LLM_MODEL_NAME", "gemini-2.0-flash")
LLM_PROVIDER: str = os.getenv("LLM_PROVIDER", "gemini")

# --- Search Settings ---
SEARCH_API_KEY: str = os.getenv("SEARCH_API_KEY", "")

# --- Embedding Settings ---
EMBEDDING_PROVIDER: str = os.getenv("EMBEDDING_PROVIDER", "local")

# --- Server Settings ---
BACKEND_HOST: str = os.getenv("BACKEND_HOST", "127.0.0.1")
BACKEND_PORT: int = int(os.getenv("BACKEND_PORT", "8000"))

# --- Ollama (alternative, if needed later) ---
OLLAMA_BASE_URL: str = os.getenv("OLLAMA_BASE_URL", "http://localhost:11434")
OLLAMA_MODEL: str = os.getenv("OLLAMA_MODEL", "llama3.2")
# --- Settings namespace (for backward-compatible imports) ---
class _Settings:
    LLM_API_KEY = LLM_API_KEY
    LLM_MODEL_NAME = LLM_MODEL_NAME
    LLM_PROVIDER = LLM_PROVIDER
    SEARCH_API_KEY = SEARCH_API_KEY
    EMBEDDING_PROVIDER = EMBEDDING_PROVIDER
    BACKEND_HOST = BACKEND_HOST
    BACKEND_PORT = BACKEND_PORT
    OLLAMA_BASE_URL = OLLAMA_BASE_URL
    OLLAMA_MODEL = OLLAMA_MODEL

settings = _Settings()
