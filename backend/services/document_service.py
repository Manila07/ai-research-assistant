"""
Document Service
----------------
Handles PDF document ingestion, validation, and text extraction
using PyMuPDF (fitz) for the AI Research Assistant.

This service is independent of FastAPI, SQLAlchemy, and ChromaDB.
"""

from pathlib import Path
from typing import List, Dict

import fitz


class DocumentService:
    """
    Service for ingesting and processing PDF documents using PyMuPDF.
    
    Features:
    - PDF validation
    - Text extraction with page boundaries
    - Page-level text extraction
    - Document metadata retrieval
    """

    def validate_pdf(self, file_path: str) -> bool:
        """
        Validate that a file exists, is a .pdf, and can be opened by PyMuPDF.
        
        Args:
            file_path: Path to the file to validate.
            
        Returns:
            True if the file is a valid, readable PDF.
            False otherwise (never raises).
        """
        try:
            path = Path(file_path)
            
            # Basic file checks
            if not path.exists():
                return False
            if not path.is_file():
                return False
            if path.suffix.lower() != ".pdf":
                return False
            
            # Try opening with PyMuPDF
            doc = fitz.open(str(path))
            is_valid = doc.is_pdf
            doc.close()
            return is_valid
            
        except Exception:
            # Never crash validation — just return False
            return False

    def get_page_count(self, file_path: str) -> int:
        """
        Get the total number of pages in a PDF.
        
        Args:
            file_path: Path to the PDF file.
            
        Returns:
            Total number of pages.
            
        Raises:
            ValueError: If the PDF is invalid or unreadable.
            RuntimeError: If an unexpected error occurs.
        """
        if not self.validate_pdf(file_path):
            raise ValueError(f"Invalid or unreadable PDF: {file_path}")
        
        doc = None
        try:
            doc = fitz.open(file_path)
            return len(doc)
        except Exception as e:
            raise RuntimeError(f"Failed to read PDF '{file_path}': {e}")
        finally:
            if doc:
                doc.close()

    def extract_text(self, file_path: str) -> str:
        """
        Extract text from all pages of a PDF.
        
        Preserves page boundaries with clear separators.
        Ignores completely empty pages.
        
        Args:
            file_path: Path to the PDF file.
            
        Returns:
            All extracted text as a single string with page separators.
            
        Raises:
            ValueError: If the PDF is invalid or unreadable.
            RuntimeError: If an unexpected error occurs during extraction.
        """
        if not self.validate_pdf(file_path):
            raise ValueError(f"Invalid or unreadable PDF: {file_path}")
        
        doc = None
        try:
            doc = fitz.open(file_path)
            text_chunks = []
            
            for i, page in enumerate(doc):
                page_text = page.get_text().strip()
                
                # Ignore completely empty pages
                if page_text:
                    # Add page separator for clarity
                    page_header = f"--- Page {i + 1} of {len(doc)} ---"
                    text_chunks.append(f"{page_header}\n\n{page_text}")
            
            return "\n\n".join(text_chunks)
            
        except Exception as e:
            raise RuntimeError(f"Failed to extract text from '{file_path}': {e}")
        finally:
            if doc:
                doc.close()

    def extract_pages(self, file_path: str) -> List[Dict]:
        """
        Extract text from each page individually.
        
        Args:
            file_path: Path to the PDF file.
            
        Returns:
            List of dictionaries with page_number and text.
            Page numbers start at 1. Empty pages are excluded.
            
        Raises:
            ValueError: If the PDF is invalid or unreadable.
            RuntimeError: If an unexpected error occurs.
        """
        if not self.validate_pdf(file_path):
            raise ValueError(f"Invalid or unreadable PDF: {file_path}")
        
        doc = None
        try:
            doc = fitz.open(file_path)
            pages_data = []
            
            for i, page in enumerate(doc):
                page_text = page.get_text().strip()
                
                # Ignore completely empty pages
                if page_text:
                    pages_data.append({
                        "page_number": i + 1,
                        "text": page_text
                    })
            
            return pages_data
            
        except Exception as e:
            raise RuntimeError(f"Failed to extract pages from '{file_path}': {e}")
        finally:
            if doc:
                doc.close()

    def get_document_metadata(self, file_path: str) -> Dict:
        """
        Get metadata about a PDF document.
        
        Args:
            file_path: Path to the PDF file.
            
        Returns:
            Dictionary containing filename, file_size, page_count, and file_type.
            
        Raises:
            ValueError: If the PDF is invalid or unreadable.
            RuntimeError: If an unexpected error occurs.
        """
        if not self.validate_pdf(file_path):
            raise ValueError(f"Invalid or unreadable PDF: {file_path}")
        
        doc = None
        try:
            path = Path(file_path)
            doc = fitz.open(str(path))
            
            return {
                "filename": path.name,
                "file_size": path.stat().st_size,
                "page_count": len(doc),
                "file_type": "pdf"
            }
            
        except Exception as e:
            raise RuntimeError(f"Failed to get metadata from '{file_path}': {e}")
        finally:
            if doc:
                doc.close()


# ---------------------------------------------------------------------------
# Singleton instance for reuse across the application
# ---------------------------------------------------------------------------

document_service = DocumentService()
