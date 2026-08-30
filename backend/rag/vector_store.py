"""
Vector Store
------------
ChromaDB-based vector store for persistent document storage and retrieval.

Stores document chunks, embeddings, and metadata for RAG retrieval.
"""

from pathlib import Path
from typing import List, Dict, Any, Optional

import chromadb
from chromadb.errors import ChromaError


class VectorStore:
    """
    Persistent ChromaDB vector store for research documents.
    
    Features:
    - Document chunk storage with embeddings
    - Similarity search for RAG retrieval
    - Document deletion by ID prefix
    - Persistent storage in backend/chroma_db
    """

    def __init__(self):
        """Initialize the ChromaDB client and collection."""
        try:
            # Build path to chroma_db directory relative to backend/
            base_dir = Path(__file__).parent.parent
            persist_directory = str(base_dir / "chroma_db")
            
            # Create persistent ChromaDB client
            self.client = chromadb.PersistentClient(path=persist_directory)
            
            # Create or retrieve the collection
            self.collection = self.client.get_or_create_collection(
                name="research_documents",
                metadata={"hnsw:space": "cosine"}  # Use cosine similarity
            )
            
        except Exception as e:
            raise RuntimeError(f"Failed to initialize ChromaDB: {e}")

    def add_documents(
        self,
        document_id: str,
        chunks: List[str],
        embeddings: List[List[float]],
        metadata: List[Dict[str, Any]]
    ) -> None:
        """
        Add document chunks with pre-computed embeddings to the vector store.
        
        Args:
            document_id: Unique identifier for the source document.
            chunks: List of text chunks from the document.
            embeddings: List of embedding vectors (must match chunks length).
            metadata: List of metadata dicts for each chunk (must match chunks length).
            
        Raises:
            ValueError: If inputs are invalid or lengths don't match.
            RuntimeError: If ChromaDB operation fails.
        """
        # Validate document_id
        if not document_id or not isinstance(document_id, str):
            raise ValueError("document_id must be a non-empty string")
        
        # Validate chunks
        if not chunks or not isinstance(chunks, list):
            raise ValueError("chunks must be a non-empty list of strings")
        
        # Validate embeddings
        if not embeddings or not isinstance(embeddings, list):
            raise ValueError("embeddings must be a non-empty list")
        
        # Validate metadata
        if not metadata or not isinstance(metadata, list):
            raise ValueError("metadata must be a non-empty list of dicts")
        
        # Validate lengths match
        if len(chunks) != len(embeddings):
            raise ValueError(
                f"Length mismatch: {len(chunks)} chunks vs {len(embeddings)} embeddings"
            )
        
        if len(chunks) != len(metadata):
            raise ValueError(
                f"Length mismatch: {len(chunks)} chunks vs {len(metadata)} metadata entries"
            )
        
        # Generate unique IDs for each chunk
        ids = [f"{document_id}_chunk_{i}" for i in range(len(chunks))]
        
        try:
            # Add to ChromaDB
            self.collection.add(
                ids=ids,
                documents=chunks,
                embeddings=embeddings,
                metadatas=metadata
            )
        except ChromaError as e:
            raise RuntimeError(f"ChromaDB error adding documents: {e}")
        except Exception as e:
            raise RuntimeError(f"Failed to add documents: {e}")

    def search(
        self,
        query_embedding: List[float],
        top_k: int = 5
    ) -> Dict[str, Any]:
        """
        Search for similar document chunks using an embedding vector.
        
        Args:
            query_embedding: The query embedding vector.
            top_k: Number of results to return (default: 5).
            
        Returns:
            Dictionary containing ids, documents, metadatas, and distances.
            
        Raises:
            ValueError: If query_embedding is invalid or top_k < 1.
            RuntimeError: If ChromaDB operation fails.
        """
        # Validate query_embedding
        if not query_embedding or not isinstance(query_embedding, list):
            raise ValueError("query_embedding must be a non-empty list of floats")
        
        # Validate top_k
        if not isinstance(top_k, int) or top_k < 1:
            raise ValueError("top_k must be a positive integer")
        
        try:
            # Query ChromaDB
            results = self.collection.query(
                query_embeddings=[query_embedding],
                n_results=top_k
            )
            
            # Return clean dictionary
            return {
                "ids": results.get("ids", [[]])[0],
                "documents": results.get("documents", [[]])[0],
                "metadatas": results.get("metadatas", [[]])[0],
                "distances": results.get("distances", [[]])[0]
            }
            
        except ChromaError as e:
            raise RuntimeError(f"ChromaDB error during search: {e}")
        except Exception as e:
            raise RuntimeError(f"Failed to search: {e}")

    def delete_document(self, document_id: str) -> None:
        """
        Delete all chunks belonging to a specific document.
        
        Uses the document_id prefix to identify chunks.
        
        Args:
            document_id: The document ID whose chunks should be deleted.
            
        Raises:
            ValueError: If document_id is invalid.
            RuntimeError: If ChromaDB operation fails.
        """
        # Validate document_id
        if not document_id or not isinstance(document_id, str):
            raise ValueError("document_id must be a non-empty string")
        
        try:
            # Get all chunks and filter by document_id prefix
            # ChromaDB doesn't support prefix deletion directly,
            # so we need to find matching IDs first
            all_data = self.collection.get()
            
            if all_data and all_data.get("ids"):
                # Find all chunk IDs that belong to this document
                chunk_ids = [
                    chunk_id for chunk_id in all_data["ids"]
                    if chunk_id.startswith(f"{document_id}_chunk_")
                ]
                
                # Delete matching chunks
                if chunk_ids:
                    self.collection.delete(ids=chunk_ids)
                    
        except ChromaError as e:
            raise RuntimeError(f"ChromaDB error deleting document: {e}")
        except Exception as e:
            raise RuntimeError(f"Failed to delete document: {e}")

    def count_documents(self) -> int:
        """
        Get the total number of stored chunks in the collection.
        
        Returns:
            Total number of chunks.
            
        Raises:
            RuntimeError: If ChromaDB operation fails.
        """
        try:
            return self.collection.count()
        except ChromaError as e:
            raise RuntimeError(f"ChromaDB error counting documents: {e}")
        except Exception as e:
            raise RuntimeError(f"Failed to count documents: {e}")


# ---------------------------------------------------------------------------
# Singleton instance for reuse across the application
# ---------------------------------------------------------------------------

vector_store = VectorStore()
