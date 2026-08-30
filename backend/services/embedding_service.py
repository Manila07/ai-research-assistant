"""
Embedding Service
-----------------
Generates vector embeddings using local sentence-transformers (default)
or OpenAI embeddings (optional).

Default: all-MiniLM-L6-v2 (runs locally, no API key needed)
"""

from backend.config import EMBEDDING_PROVIDER


class EmbeddingService:
    def __init__(self):
        self._local_model = None
        self._provider = EMBEDDING_PROVIDER

    def _get_local_model(self):
        if self._local_model is not None:
            return self._local_model
        try:
            from sentence_transformers import SentenceTransformer
            self._local_model = SentenceTransformer("all-MiniLM-L6-v2")
            return self._local_model
        except ImportError:
            raise ImportError(
                "sentence-transformers not installed. "
                "Run: pip install sentence-transformers"
            )

    def embed_text(self, text: str) -> list[float]:
        if not text or not text.strip():
            raise ValueError("Text cannot be empty")

        if self._provider == "local":
            model = self._get_local_model()
            embedding = model.encode(text)
            return embedding.tolist()

        raise ValueError(f"Unsupported embedding provider: {self._provider}")

    def embed_documents(self, texts: list[str]) -> list[list[float]]:
        if not texts:
            raise ValueError("Texts list cannot be empty")

        if self._provider == "local":
            model = self._get_local_model()
            embeddings = model.encode(texts)
            return embeddings.tolist()

        raise ValueError(f"Unsupported embedding provider: {self._provider}")


# Singleton
embedding_service = EmbeddingService()
