"""
Database Configuration
----------------------
Central database connection and SQLAlchemy configuration for the AI Research Assistant.

Uses SQLAlchemy 2.x with SQLite.
"""

import os
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

# ---------------------------------------------------------------------------
# Database URL
# ---------------------------------------------------------------------------

# Build the path to the SQLite database file in the backend directory
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATABASE_URL = f"sqlite:///{os.path.join(BASE_DIR, 'research_assistant.db')}"

# ---------------------------------------------------------------------------
# Engine
# ---------------------------------------------------------------------------

# Create the SQLAlchemy engine
# - check_same_thread=False is required for SQLite with FastAPI
#   because FastAPI runs in a multi-threaded environment
engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False},
    echo=False  # Set to True to see SQL queries in the console (debug only)
)

# ---------------------------------------------------------------------------
# Session Factory
# ---------------------------------------------------------------------------

# Create a configured SessionLocal class
# Each instance of SessionLocal represents a single database session
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

# ---------------------------------------------------------------------------
# Base Model
# ---------------------------------------------------------------------------

# Base class that all ORM models will inherit from
Base = declarative_base()

# ---------------------------------------------------------------------------
# Database Dependency
# ---------------------------------------------------------------------------


def get_db():
    """
    FastAPI dependency that provides a database session.
    
    Usage in API routes:
        @router.get("/items")
        def get_items(db: Session = Depends(get_db)):
            ...
    
    Yields:
        Session: A SQLAlchemy database session
    
    Ensures:
        - Session is always closed after the request
        - Connections are properly cleaned up
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
