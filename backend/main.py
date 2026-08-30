"""
AI Research Assistant API — Main Application
"""

from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.database.database import engine, Base
from backend.database import models
from backend.api.research import router as research_router
from backend.api.rag import router as rag_router
from backend.api.documents import router as documents_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    Base.metadata.create_all(bind=engine)
    print("✅ Database tables created/verified")
    yield
    print("👋 Application shutting down")


app = FastAPI(
    title="AI Research Assistant API",
    description="AI-powered research assistant with web search, RAG, and streaming reports",
    version="3.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(research_router)
app.include_router(rag_router)
app.include_router(documents_router)


@app.get("/")
def root():
    return {"message": "AI Research Assistant API is running", "version": "3.0.0"}


@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "AI Research Assistant"}
