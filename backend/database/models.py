"""
Database Models
---------------
SQLAlchemy 2.x ORM models for the AI Research Assistant.

Defines:
- ResearchSession: A research session/attempt
- ResearchReport: Generated reports linked to sessions
- Source: Web sources collected during research
- Document: Uploaded PDF/knowledge base documents
- Citation: Citations linking reports to sources
"""

from datetime import datetime, timezone

from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    DateTime,
    ForeignKey
)
from sqlalchemy.orm import relationship

from backend.database.database import Base


# ---------------------------------------------------------------------------
# 1. ResearchSession
# ---------------------------------------------------------------------------

class ResearchSession(Base):
    """
    Represents a single research session.
    
    Tracks the lifecycle of a research request from creation
    through completion, including the topic and depth settings.
    """
    __tablename__ = "research_sessions"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    topic = Column(String, nullable=False, index=True)
    research_depth = Column(String, nullable=False, default="standard")
    status = Column(String, nullable=False, default="pending")
    created_at = Column(DateTime, nullable=False, default=lambda: datetime.now(timezone.utc))
    completed_at = Column(DateTime, nullable=True)

    # Relationships
    reports = relationship("ResearchReport", back_populates="session", cascade="all, delete-orphan")
    sources = relationship("Source", back_populates="session", cascade="all, delete-orphan")

    def __repr__(self) -> str:
        return f"<ResearchSession(id={self.id}, topic='{self.topic}', status='{self.status}')>"


# ---------------------------------------------------------------------------
# 2. ResearchReport
# ---------------------------------------------------------------------------

class ResearchReport(Base):
    """
    A generated research report linked to a session.
    
    Contains the AI-generated summary and full report content.
    """
    __tablename__ = "research_reports"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    session_id = Column(Integer, ForeignKey("research_sessions.id"), nullable=False, index=True)
    title = Column(String, nullable=False)
    summary = Column(Text, nullable=True)
    report = Column(Text, nullable=True)
    created_at = Column(DateTime, nullable=False, default=lambda: datetime.now(timezone.utc))

    # Relationships
    session = relationship("ResearchSession", back_populates="reports")
    citations = relationship("Citation", back_populates="report", cascade="all, delete-orphan")

    def __repr__(self) -> str:
        return f"<ResearchReport(id={self.id}, title='{self.title}')>"


# ---------------------------------------------------------------------------
# 3. Source
# ---------------------------------------------------------------------------

class Source(Base):
    """
    A web source collected during a research session.
    
    Stores source metadata including URL, snippet, and credibility assessment.
    """
    __tablename__ = "sources"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    session_id = Column(Integer, ForeignKey("research_sessions.id"), nullable=False, index=True)
    title = Column(String, nullable=False)
    url = Column(String, nullable=False)
    snippet = Column(Text, nullable=True)
    source_type = Column(String, nullable=True)
    credibility = Column(String, nullable=True)

    # Relationships
    session = relationship("ResearchSession", back_populates="sources")

    def __repr__(self) -> str:
        return f"<Source(id={self.id}, title='{self.title[:30]}...')>"


# ---------------------------------------------------------------------------
# 4. Document
# ---------------------------------------------------------------------------

class Document(Base):
    """
    An uploaded document for the knowledge base.
    
    Stores file metadata and processing status for RAG functionality.
    """
    __tablename__ = "documents"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    filename = Column(String, nullable=False)
    file_path = Column(String, nullable=False)
    file_size = Column(Integer, nullable=True)
    status = Column(String, nullable=False, default="uploaded")
    created_at = Column(DateTime, nullable=False, default=lambda: datetime.now(timezone.utc))

    def __repr__(self) -> str:
        return f"<Document(id={self.id}, filename='{self.filename}')>"


# ---------------------------------------------------------------------------
# 5. Citation
# ---------------------------------------------------------------------------

class Citation(Base):
    """
    Links a research report to a specific source with a citation number.
    
    Enables proper citation tracking in generated reports.
    """
    __tablename__ = "citations"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    report_id = Column(Integer, ForeignKey("research_reports.id"), nullable=False, index=True)
    source_id = Column(Integer, ForeignKey("sources.id"), nullable=False, index=True)
    citation_number = Column(Integer, nullable=False)

    # Relationships
    report = relationship("ResearchReport", back_populates="citations")
    source = relationship("Source")

    def __repr__(self) -> str:
        return f"<Citation(id={self.id}, number=[{self.citation_number}])>"
