"""
RAG API Endpoints
-----------------
FastAPI endpoints for the Retrieval-Augmented Generation system.

Provides a query endpoint that uses the RAG service to answer
questions based on uploaded research documents.
"""

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from backend.services.rag_service import rag_service


# ---------------------------------------------------------------------------
# Request Model
# ---------------------------------------------------------------------------

class RAGQueryRequest(BaseModel):
    """
    Request model for RAG queries.
    
    Attributes:
        query: The user's question or search query (must not be empty).
        top_k: Number of relevant document chunks to retrieve (1-20).
    """
    query: str = Field(
        ..., 
        min_length=1,
        description="The question to answer using the knowledge base"
    )
    top_k: int = Field(
        default=5, 
        ge=1, 
        le=20,
        description="Number of relevant chunks to retrieve (1-20)"
    )


# ---------------------------------------------------------------------------
# Router
# ---------------------------------------------------------------------------

router = APIRouter(prefix="/api/rag", tags=["RAG"])


# ---------------------------------------------------------------------------
# Endpoints
# ---------------------------------------------------------------------------

@router.post("/query")
def rag_query(request: RAGQueryRequest):
    """
    Query the RAG system with a question.
    
    Retrieves relevant document chunks from the knowledge base
    and generates a grounded answer using the LLM.
    
    Args:
        request: RAGQueryRequest containing the query and top_k.
        
    Returns:
        Dictionary containing:
            - query: The original question
            - answer: The grounded answer from the LLM
            - sources_used: Number of sources consulted
            
    Raises:
        HTTPException 400: If the query is empty or invalid.
        HTTPException 500: If the RAG process fails unexpectedly.
    """
    try:
        # Validate query is not empty/whitespace
        if not request.query or not request.query.strip():
            raise HTTPException(
                status_code=400,
                detail="Query cannot be empty"
            )
        
        # Call the existing RAG service
        result = rag_service.answer(
            query=request.query.strip(),
            top_k=request.top_k
        )
        
        return result
        
    except HTTPException:
        # Re-raise HTTP exceptions
        raise
        
    except ValueError as e:
        # Handle validation errors from the service
        raise HTTPException(
            status_code=400,
            detail=f"Invalid input: {str(e)}"
        )
        
    except RuntimeError as e:
        # Handle RAG processing errors
        raise HTTPException(
            status_code=500,
            detail="An error occurred while processing your query. Please try again."
        )
        
    except Exception as e:
        # Catch-all for unexpected errors (don't expose internals)
        raise HTTPException(
            status_code=500,
            detail="An unexpected error occurred. Please try again later."
        )
