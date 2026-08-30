"""
Documents API Endpoints
-----------------------
FastAPI endpoints for uploading, chunking, and embedding PDF documents.
"""

import os
import shutil
import uuid
from pathlib import Path

from fastapi import APIRouter, UploadFile, File, HTTPException, Depends
from sqlalchemy.orm import Session

# Import existing services and database components
from backend.services.document_service import document_service
from backend.rag.chunker import text_chunker
from backend.services.embedding_service import embedding_service
from backend.rag.vector_store import vector_store
from backend.database.database import get_db
from backend.database import models

# ---------------------------------------------------------------------------
# Router & Config
# ---------------------------------------------------------------------------

router = APIRouter(prefix="/api/documents", tags=["Documents"])

# Ensure uploads directory exists
UPLOAD_DIR = Path(__file__).parent.parent / "uploads"
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)


# ---------------------------------------------------------------------------
# Endpoints
# ---------------------------------------------------------------------------

@router.post("/upload")
async def upload_document(
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    """
    Upload a PDF document, extract text, chunk it, embed it, and store in ChromaDB.

    Pipeline:
        1. Validate PDF
        2. Save temporarily
        3. Extract pages
        4. Chunk text
        5. Generate embeddings
        6. Store in vector database
        7. Save metadata to SQL database
        8. Clean up temporary file
    """
    # 1. Validate file type
    if not file.filename or not file.filename.lower().endswith(".pdf"):
        raise HTTPException(
            status_code=400,
            detail="Invalid file format. Only PDF files are allowed."
        )

    # 2. Generate unique document ID and prepare temp path
    doc_id = str(uuid.uuid4())
    temp_path = UPLOAD_DIR / f"{doc_id}.pdf"

    try:
        # 3. Save uploaded file temporarily
        with temp_path.open("wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        # 4. Validate the saved PDF
        if not document_service.validate_pdf(str(temp_path)):
            raise HTTPException(
                status_code=400,
                detail="The uploaded file is corrupt or not a valid PDF."
            )

        # 5. Extract metadata and pages
        metadata = document_service.get_document_metadata(str(temp_path))
        pages = document_service.extract_pages(str(temp_path))

        all_chunks = []
        chunk_metadata = []

        # 6. Chunk text and preserve page numbers
        for page in pages:
            chunks = text_chunker.chunk_text(page["text"])
            for chunk in chunks:
                all_chunks.append(chunk)
                chunk_metadata.append({
                    "document_id": doc_id,
                    "filename": file.filename,
                    "page": page["page_number"],
                    "source": file.filename,
                })

        if not all_chunks:
            raise HTTPException(
                status_code=400,
                detail="No text could be extracted from the PDF."
            )

        # 7. Generate embeddings
        embeddings = embedding_service.embed_documents(all_chunks)

        # 8. Store in ChromaDB
        vector_store.add_documents(
            document_id=doc_id,
            chunks=all_chunks,
            embeddings=embeddings,
            metadata=chunk_metadata
        )

        # 9. Save document metadata to SQL database
        db_document = models.Document(
            filename=file.filename,
            file_path=str(temp_path),
            file_size=metadata.get("file_size", 0),
            status="indexed"
        )
        db.add(db_document)
        db.commit()
        db.refresh(db_document)

        return {
            "document_id": doc_id,
            "filename": file.filename,
            "page_count": metadata.get("page_count", len(pages)),
            "chunk_count": len(all_chunks),
            "message": "Document indexed successfully"
        }

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Error processing document: {str(e)}"
        )
    finally:
        # Clean up temporary file
        if temp_path.exists():
            try:
                os.remove(str(temp_path))
            except OSError:
                pass
