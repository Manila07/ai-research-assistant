"""
LLM Service — Google Gemini
Handles communication with the Gemini API.
"""

from backend.config import LLM_API_KEY, LLM_MODEL_NAME


class LLMService:
    """Service for generating text using Google Gemini."""

    def __init__(self):
        self._client = None

    def _get_client(self):
        """Lazy-initialize the Gemini client."""
        if self._client is not None:
            return self._client

        if not LLM_API_KEY:
            raise ValueError(
                "LLM API key not configured. "
                "Set LLM_API_KEY in backend/.env"
            )

        try:
            import google.generativeai as genai
        except ImportError:
            raise ImportError("Run: pip install google-generativeai")

        genai.configure(api_key=LLM_API_KEY)
        model_name = LLM_MODEL_NAME or "gemini-3.6-flash"
        self._client = genai.GenerativeModel(model_name)
        return self._client

    def generate_response(self, prompt: str) -> str:
        """Generate a response from the LLM."""
        if not prompt or not prompt.strip():
            raise ValueError("Prompt cannot be empty.")

        client = self._get_client()
        response = client.generate_content(prompt)

        if response.text:
            return response.text.strip()

        raise RuntimeError("LLM returned empty response")

    def generate_chat_response(self, messages: list) -> str:
        """Multi-turn chat support."""
        if not messages:
            raise ValueError("Messages list cannot be empty.")

        client = self._get_client()
        chat = client.start_chat(history=messages[:-1])
        response = chat.send_message(messages[-1]["content"])

        if response.text:
            return response.text.strip()

        raise RuntimeError("LLM chat returned empty response")

    def get_model_info(self) -> dict:
        """Return info about the configured model."""
        return {
            "provider": "gemini",
            "model": LLM_MODEL_NAME,
            "configured": bool(LLM_API_KEY),
        }


llm_service = LLMService()
