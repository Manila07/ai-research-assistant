"""
Retriever
---------
RAG retrieval layer connecting the embedding service and vector store.
Fetches relevant document chunks based on a user query.
"""

from typing import Dict, Any, List, Optional

from backend.services.embedding_service import embedding_service
from backend.rag.vector_store import vector_store


class Retriever:
    """
    RAG Retriever connecting EmbeddingService and VectorStore.

    Flow:
        User query → EmbeddingService → VectorStore → Relevant chunks
    """

    def __init__(self, embedding_service, vector_store):
        """Initialize the retriever with required services."""
        self.embedding_service = embedding_service
        self.vector_store = vector_store

    def retrieve(self, query: str, top_k: int = 5) -> Dict[str, Any]:
        """
        Search the vector store for chunks relevant to the query.

        Args:
            query: The search query string.
            top_k: The number of results to return.

        Returns:
            Dictionary containing the query and formatted results list.

        Raises:
            ValueError: If query is empty or top_k <= 0.
            RuntimeError: If retrieval fails unexpectedly.
        """
        if not query or not query.strip():
            raise ValueError("query must be a non-empty string")
        if top_k <= 0:
            raise ValueError("top_k must be greater than 0")

        try:
            # 1. Generate embedding for the query
            query_embedding = self.embedding_service.embed_text(query)

            # 2. Search the vector store
            raw_results = self.vector_store.search(query_embedding, top_k=top_k)

            # 3. Safely unwrap ChromaDB's nested list structure
            #    ChromaDB returns list[list[...]] even for single queries
            ids = self._unwrap_chromadb_result(raw_results.get("ids", []))
            documents = self._unwrap_chromadb_result(raw_results.get("documents", []))
            metadatas = self._unwrap_chromadb_result(raw_results.get("metadatas", []))
            distances = self._unwrap_chromadb_result(raw_results.get("distances", []))

            # 4. Build clean result objects
            results = []
            for i in range(len(ids)):
                results.append({
                    "id": ids[i],
                    "text": documents[i] if i < len(documents) and documents[i] else "",
                    "metadata": metadatas[i] if i < len(metadatas) and metadatas[i] else {},
                    "distance": distances[i] if i < len(distances) and distances[i] else 0.0
                })

            return {
                "query": query,
                "results": results
            }

        except ValueError:
            raise
        except Exception as e:
            raise RuntimeError(f"Unexpected error during retrieval: {e}") from e

    def _unwrap_chromadb_result(self, result: Any) -> list:
        """
        Safely unwrap ChromaDB's nested query result structure.

        ChromaDB returns list[list[...]] for single queries:
            [[item1, item2, ...]]

        For a single-query search, we extract the inner list [0].

        Args:
            result: The raw result from ChromaDB query.

        Returns:
            A flat list of items, or an empty list if input is invalid.
        """
        # Handle None or non-list inputs
        if result is None:
            return []

        if not isinstance(result, list):
            return []

        # Empty list
        if len(result) == 0:
            return []

        # If it's a list of lists (ChromaDB's standard format), unwrap [0]
        first_element = result[0]
        if isinstance(first_element, list):
            return first_element if first_element else []

        # If it's already a flat list, return as-is
        return result

    def retrieve_context(self, query: str, top_k: int = 5) -> str:
        """
        Retrieve relevant chunks and format them into a context string
        suitable for sending to an LLM.

        Args:
            query: The search query string.
            top_k: The number of results to return.

        Returns:
            A formatted string containing the retrieved context,
            or an empty string if no results are found.
        """
        try:
            result = self.retrieve(query, top_k=top_k)
            results = result.get("results", [])

            if not results:
                return ""

            context_parts = []
            for i, item in enumerate(results, 1):
                text = item.get("text", "")
                metadata = item.get("metadata", {})

                # Build context with source information when available
                source_info = []
                if metadata.get("filename"):
                    source_info.append(f"Source: {metadata['filename']}")
                if metadata.get("page"):
                    source_info.append(f"Page: {metadata['page']}")

                header = f"[{', '.join(source_info)}]" if source_info else f"[Source {i}]"
                context_parts.append(f"{header}\n{text}")

            return "\n\n".join(context_parts)

        except ValueError:
            raise
        except Exception as e:
            raise RuntimeError(f"Failed to retrieve context: {e}") from e


# ---------------------------------------------------------------------------
# Singleton
# ---------------------------------------------------------------------------

retriever = Retriever(
    embedding_service=embedding_service,
    vector_store=vector_store
)
