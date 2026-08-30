"""
Text Chunker
-------------
Splits text into overlapping chunks suitable for embedding and RAG retrieval.

Uses paragraph-aware splitting with configurable size and overlap.
"""

from typing import List


class TextChunker:
    """
    Service for splitting text into manageable chunks for embedding.
    
    Features:
    - Paragraph-aware splitting
    - Configurable chunk size and overlap
    - Empty chunk removal
    - Simple token count approximation
    """

    def chunk_text(
        self,
        text: str,
        chunk_size: int = 1000,
        chunk_overlap: int = 200
    ) -> List[str]:
        """
        Split text into overlapping chunks, preferring paragraph boundaries.
        
        Args:
            text: The text to chunk.
            chunk_size: Maximum characters per chunk (default: 1000).
            chunk_overlap: Characters of overlap between chunks (default: 200).
            
        Returns:
            List of text chunks with empty chunks removed.
            
        Raises:
            ValueError: If inputs are invalid.
        """
        # --- Input validation ---
        if not text or not text.strip():
            raise ValueError("text must be a non-empty string")
        if chunk_size <= 0:
            raise ValueError("chunk_size must be greater than 0")
        if chunk_overlap < 0:
            raise ValueError("chunk_overlap must be >= 0")
        if chunk_overlap >= chunk_size:
            raise ValueError("chunk_overlap must be less than chunk_size")

        # Normalise whitespace around paragraphs but keep internal structure
        paragraphs = [p.strip() for p in text.split("\n\n") if p.strip()]

        chunks: List[str] = []
        current_chunk = ""

        for paragraph in paragraphs:
            # If a single paragraph exceeds chunk_size, split it further
            if len(paragraph) > chunk_size:
                # Flush whatever we have accumulated
                if current_chunk:
                    chunks.append(current_chunk.strip())
                    current_chunk = ""
                chunks.extend(self._split_long_text(paragraph, chunk_size, chunk_overlap))
                continue

            # Would adding this paragraph exceed the limit?
            if current_chunk and len(current_chunk) + len(paragraph) + 2 > chunk_size:
                chunks.append(current_chunk.strip())
                # Start the new chunk with overlap from the end of the previous one
                current_chunk = self._get_overlap_tail(current_chunk, chunk_overlap) + "\n\n" + paragraph
            else:
                if current_chunk:
                    current_chunk += "\n\n" + paragraph
                else:
                    current_chunk = paragraph

        # Don't forget the last accumulated chunk
        if current_chunk and current_chunk.strip():
            chunks.append(current_chunk.strip())

        # Remove any empty chunks that slipped through
        return [c for c in chunks if c.strip()]

    # ------------------------------------------------------------------
    # Private helpers
    # ------------------------------------------------------------------

    @staticmethod
    def _split_long_text(text: str, chunk_size: int, overlap: int) -> List[str]:
        """Split a long text block that exceeds chunk_size into smaller pieces."""
        chunks: List[str] = []
        start = 0

        while start < len(text):
            end = start + chunk_size
            chunk = text[start:end].strip()
            if chunk:
                chunks.append(chunk)
            # Move forward, leaving overlap
            start = end - overlap if end < len(text) else len(text)

        return chunks

    @staticmethod
    def _get_overlap_tail(text: str, overlap: int) -> str:
        """Return the last `overlap` characters of text for overlap context."""
        if overlap <= 0:
            return ""
        if len(text) <= overlap:
            return text
        return text[-overlap:]

    @staticmethod
    def count_tokens_approx(text: str) -> int:
        """
        Approximate token count (~4 characters per token).
        
        This is a rough heuristic for English text. Do not use for
        precise token billing — use the provider's own tokenizer for that.
        
        Args:
            text: The text to estimate tokens for.
            
        Returns:
            Approximate number of tokens.
        """
        if not text:
            return 0
        return max(1, len(text) // 4)


# ---------------------------------------------------------------------------
# Singleton
# ---------------------------------------------------------------------------

text_chunker = TextChunker()
