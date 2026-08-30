@"
# AI Research Assistant V3

An AI-powered research assistant with web research, PDF document Q&A (RAG), and streaming report generation.

## Features

- **Web Research** — AI-powered search with real-time streaming progress
- **Document Q&A** — Upload PDFs, vector embeddings, RAG-based answers with sources
- **Research Reports** — Auto-generated cited reports with export
- **Dashboard** — Professional dark-theme SaaS interface

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Vite |
| Backend | FastAPI, Python 3.10 |
| LLM | Google Gemini |
| Search | Tavily API |
| Vector DB | ChromaDB |
| PDF | PyMuPDF |

## Setup

### Backend
\```powershell
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r ../requirements.txt
# Add your keys to backend/.env
uvicorn backend.main:app --reload
\```

### Frontend
\```powershell
cd frontend
npm install
npm run dev
\```

## Environment Variables (backend/.env)
\```
LLM_API_KEY=your_gemini_key
LLM_PROVIDER=gemini
LLM_MODEL_NAME=gemini-2.0-flash
SEARCH_API_KEY=your_tavily_key
EMBEDDING_PROVIDER=local
\```

## License

MIT
"@ | Out-File -Encoding utf8 README.md
