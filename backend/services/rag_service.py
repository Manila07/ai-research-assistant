"""
RAG Service
-----------
Retrieval-Augmented Generation service for the AI Research Assistant.

Combines retrieved document context with the LLM service
to generate grounded answers based on uploaded documents.
"""

from typing import Dict, Any


class RAGService:
    """
    Service that combines RAG retrieval with LLM generation.
    
    Flow:
        User Question → Retriever → Context → LLM → Grounded Answer
        
    Features:
    - Grounded answers based on retrieved context only
    - Clear handling when no relevant context is found
    - No hallucination of facts or sources
    """

    def __init__(self, retriever, llm_service):
        """
        Initialize the RAG service.
        
        Args:
            retriever: The Retriever instance for document retrieval.
            llm_service: The LLMService instance for text generation.
        """
        self.retriever = retriever
        self.llm_service = llm_service

    def answer(
        self,
        query: str,
        top_k: int = 5
    ) -> Dict[str, Any]:
        """
        Generate a grounded answer to a query using RAG.
        
        Args:
            query: The user's question or query.
            top_k: Number of relevant chunks to retrieve.
            
        Returns:
            Dictionary containing:
                - query: The original query
                - answer: The grounded answer from the LLM
                - sources_used: Number of sources consulted
                
        Raises:
            ValueError: If query is empty or top_k <= 0.
            RuntimeError: If the RAG process fails unexpectedly.
        """
        # Validate inputs
        if not query or not query.strip():
            raise ValueError("Query must be a non-empty string")
        if top_k <= 0:
            raise ValueError("top_k must be greater than 0")

        try:
            # Step 1: Retrieve relevant context from the vector store
            context = self.retriever.retrieve_context(
                query=query,
                top_k=top_k
            )

            # Step 2: Check if we have useful context
            if not context or not context.strip():
                # No relevant documents found - be honest about it
                answer = (
                    "I couldn't find any relevant information in the knowledge base "
                    "to answer this question. Please ensure you have uploaded relevant "
                    "documents, or try rephrasing your query."
                )
                return {
                    "query": query,
                    "answer": answer,
                    "sources_used": 0
                }

            # Step 3: Build a grounded prompt for the LLM
            prompt = self._build_rag_prompt(query, context)

            # Step 4: Generate answer using the existing LLM service
            answer = self.llm_service.generate_response(prompt)

            return {
                "query": query,
                "answer": answer,
                "sources_used": top_k
            }

        except ValueError:
            # Re-raise validation errors
            raise
        except Exception as e:
            raise RuntimeError(f"RAG generation failed: {e}") from e

    def _build_rag_prompt(self, query: str, context: str) -> str:
        """
        Build a structured prompt for grounded RAG generation.
        
        Args:
            query: The user's question.
            context: The retrieved document context.
            
        Returns:
            A formatted prompt string for the LLM.
        """
        prompt = f"""You are a helpful research assistant. Answer the user's question using ONLY the provided context from research documents.

IMPORTANT RULES:
1. Answer ONLY using the information in the context below.
2. Do NOT invent, assume, or fabricate any facts, statistics, or information.
3. If the context does not contain enough information to fully answer the question, clearly state what information is missing.
4. Be concise but thorough in your response.
5. Reference specific details from the context when possible.

CONTEXT FROM RESEARCH DOCUMENTS:
---
{context}
---

USER QUESTION: {query}

YOUR ANSWER (based only on the context above):"""
        
        return prompt

    def get_relevant_sources(
        self,
        query: str,
        top_k: int = 5
    ) -> Dict[str, Any]:
        """
        Retrieve relevant document chunks without generating an answer.
        
        Useful for showing the user which sources were found.
        
        Args:
            query: The search query.
            top_k: Number of results to return.
            
        Returns:
            Dictionary with query and results from the retriever.
            
        Raises:
            ValueError: If query is empty or top_k <= 0.
        """
        if not query or not query.strip():
            raise ValueError("Query must be a non-empty string")
        if top_k <= 0:
            raise ValueError("top_k must be greater than 0")

        try:
            results = self.retriever.retrieve(query=query, top_k=top_k)
            return results
        except Exception as e:
            raise RuntimeError(f"Source retrieval failed: {e}") from e


# ---------------------------------------------------------------------------
# Singleton Instance
# ---------------------------------------------------------------------------

# Import existing instances from the project
from backend.rag.retriever import retriever
from backend.services.llm_service import llm_service

# Create the RAG service singleton
rag_service = RAGService(
    retriever=retriever,
    llm_service=llm_service
)
