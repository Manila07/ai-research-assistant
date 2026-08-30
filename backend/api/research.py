"""
Research API
Handles web research requests with optional SSE streaming.
"""

from fastapi import APIRouter, HTTPException
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field
from typing import Optional

from backend.services.search_service import search_service
from backend.services.report_service import report_service

router = APIRouter(prefix="/api/research", tags=["Research"])


class ResearchRequest(BaseModel):
    topic: str = Field(..., min_length=3, max_length=500)
    research_depth: str = Field(default="standard", pattern="^(quick|standard|deep)$")
    max_sources: int = Field(default=5, ge=1, le=20)
    stream: bool = Field(default=False)


class ResearchResponse(BaseModel):
    topic: str
    summary: str
    key_findings: list[str]
    sources: list[dict]
    report: str


@router.post("", response_model=ResearchResponse)
async def research_topic(request: ResearchRequest):
    """Standard (non-streaming) research endpoint."""
    try:
        result = await _do_research(request)
        return result
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Research failed: {str(e)}")


@router.post("/stream")
async def research_topic_stream(request: ResearchRequest):
    """Streaming research endpoint — returns Server-Sent Events."""

    async def event_generator():
        try:
            # Generate search queries
            queries_prompt = f"Generate 3 search queries for: {request.topic}"
            queries_text = report_service._llm.generate_response(queries_prompt)
            queries = [q.strip() for q in queries_text.split("\n") if q.strip()][:3]

            # Search web
            all_sources = []
            for query in queries[:2]:
                try:
                    results = search_service.search(query, max_results=request.max_sources)
                    all_sources.extend(results)
                except Exception:
                    continue

            # Deduplicate
            seen_urls = set()
            unique_sources = []
            for s in all_sources:
                url = s.get("url", "")
                if url not in seen_urls:
                    seen_urls.add(url)
                    unique_sources.append(s)

            unique_sources = unique_sources[:request.max_sources]

            # Stream the report generation
            async for event in report_service.stream_research(
                topic=request.topic,
                sources=unique_sources,
                search_queries=queries,
            ):
                yield event

        except Exception as e:
            import json
            yield f"data: {json.dumps({'type': 'error', 'message': str(e)})}\n\n"

    return StreamingResponse(
        event_generator(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no",
        },
    )


async def _do_research(request: ResearchRequest) -> dict:
    """Core research logic shared by both endpoints."""
    # Generate search queries
    queries_prompt = f"Generate 3 search queries for: {request.topic}"
    queries_text = report_service._llm.generate_response(queries_prompt)
    queries = [q.strip() for q in queries_text.split("\n") if q.strip()][:3]

    # Search web
    all_sources = []
    for query in queries[:2]:
        try:
            results = search_service.search(query, max_results=request.max_sources)
            all_sources.extend(results)
        except Exception:
            continue

    # Deduplicate
    seen_urls = set()
    unique_sources = []
    for s in all_sources:
        url = s.get("url", "")
        if url not in seen_urls:
            seen_urls.add(url)
            unique_sources.append(s)
    unique_sources = unique_sources[:request.max_sources]

    # Generate report
    report_data = report_service.generate_report(request.topic, "")

    return {
        "topic": request.topic,
        "summary": report_data.get("summary", ""),
        "key_findings": report_data.get("key_findings", []),
        "sources": unique_sources,
        "report": report_data.get("report", ""),
    }
