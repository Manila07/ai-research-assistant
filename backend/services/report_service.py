"""
Report Service
Generates research reports from web search data using the LLM.
Supports both standard and streaming responses.
"""

import json
import asyncio
from typing import AsyncGenerator

from backend.services.llm_service import llm_service


class ReportService:
    """Service for generating research reports with optional streaming."""

    def __init__(self):
        self._llm = llm_service

    # ------------------------------------------------------------------
    # Standard (non-streaming) report generation
    # ------------------------------------------------------------------

    def generate_report(self, topic: str, research_information: str) -> dict:
        """
        Generate a full research report from collected web sources.
        Returns: {report, summary, key_findings}
        """
        report_prompt = self._build_report_prompt(topic, research_information)
        report = self._llm.generate_response(report_prompt)

        summary = self._generate_summary(topic, report)
        key_findings = self._generate_key_findings(topic, report)

        return {
            "report": report,
            "summary": summary,
            "key_findings": key_findings,
        }

    # ------------------------------------------------------------------
    # Streaming report generation (SSE)
    # ------------------------------------------------------------------

    async def stream_research(
        self,
        topic: str,
        sources: list[dict],
        search_queries: list[str],
    ) -> AsyncGenerator[str, None]:
        """
        Async generator that yields SSE events:
          - progress   → agent stage updates
          - sources    → final source list
          - chunk      → report text fragments
          - summary    → executive summary
          - findings   → key findings array
          - follow_ups → 3 contextual follow-up questions
        """
        research_info = self._format_sources(sources)

        # Stage 1: Planning
        yield self._sse("progress", {"stage": "planning", "message": "Generating research queries"})
        await asyncio.sleep(0.3)

        # Stage 2: Searching (sources already collected by caller)
        yield self._sse("progress", {"stage": "searching", "message": "Found sources from web"})
        await asyncio.sleep(0.2)

        # Yield sources
        yield self._sse("sources", {"sources": sources})

        # Stage 3: Analyzing
        yield self._sse("progress", {"stage": "analyzing", "message": "Analyzing sources"})
        await asyncio.sleep(0.3)

        # Stage 4: Synthesizing — stream the report token-by-token
        yield self._sse("progress", {"stage": "synthesizing", "message": "Generating report"})
        report_prompt = self._build_report_prompt(topic, research_info)
        full_report = ""

        try:
            import google.generativeai as genai
            client = self._llm._get_client()
            response = client.generate_content(report_prompt, stream=True)

            for chunk in response:
                if chunk.text:
                    full_report += chunk.text
                    yield self._sse("chunk", {"text": chunk.text})
        except Exception:
            # Fallback: non-streaming
            full_report = self._llm.generate_response(report_prompt)
            yield self._sse("chunk", {"text": full_report})

        # Stage 5: Summary + findings (in parallel via separate LLM calls)
        yield self._sse("progress", {"stage": "finalizing", "message": "Generating summary and findings"})
        
        summary = self._generate_summary(topic, full_report)
        yield self._sse("summary", {"summary": summary})

        key_findings = self._generate_key_findings(topic, full_report)
        yield self._sse("findings", {"findings": key_findings})

        # Stage 6: Follow-up suggestions
        yield self._sse("progress", {"stage": "follow_ups", "message": "Generating suggestions"})
        follow_ups = self._generate_follow_ups(topic, full_report)
        yield self._sse("follow_ups", {"follow_ups": follow_ups})

        # Done
        yield self._sse("progress", {"stage": "complete", "message": "Research complete"})
        yield self._sse("done", {})

    # ------------------------------------------------------------------
    # Follow-up suggestion generation
    # ------------------------------------------------------------------

    def _generate_follow_ups(self, topic: str, report: str) -> list[str]:
        """Generate 3 contextual follow-up questions."""
        prompt = f"""Based on this research about "{topic}", generate exactly 3 short follow-up questions 
a researcher might want to explore next. Return ONLY a JSON array of strings, nothing else.

Report excerpt:
{report[:1500]}

Return format: ["question 1", "question 2", "question 3"]"""

        try:
            response = self._llm.generate_response(prompt)
            # Extract JSON array from response
            start = response.find("[")
            end = response.rfind("]") + 1
            if start >= 0 and end > start:
                return json.loads(response[start:end])
        except Exception:
            pass

        # Fallback generic follow-ups
        return [
            f"What are the latest developments in {topic}?",
            f"What are the limitations of current approaches in {topic}?",
            f"How does {topic} compare to alternative methods?",
        ]

    # ------------------------------------------------------------------
    # Helper methods
    # ------------------------------------------------------------------

    def _build_report_prompt(self, topic: str, research_info: str) -> str:
        return f"""You are a professional research analyst. Write a comprehensive research report about: {topic}

Use the following research sources:
{research_info}

Format the report with:
# Research Report: {topic}

## Executive Summary
(Brief overview of the topic and key findings)

## Key Findings
- Finding with citation [1]
- Finding with citation [2]
(etc.)

## Detailed Analysis
(Comprehensive analysis with citations throughout)

## Conclusion
(Summary of insights and implications)

## References
(Numbered list of all sources)

Requirements:
- Use [1], [2], [3] etc. for citations that correspond to the sources
- Be factual and cite sources for every claim
- Write in a professional academic tone
- Be thorough but concise"""

    def _generate_summary(self, topic: str, report: str) -> str:
        prompt = f"""Write a 2-3 sentence executive summary of this research about "{topic}":

{report[:2000]}"""
        try:
            return self._llm.generate_response(prompt)
        except Exception:
            return f"Research report on {topic} completed."

    def _generate_key_findings(self, topic: str, report: str) -> list[str]:
        prompt = f"""Extract 3-5 key findings from this research about "{topic}".
Return ONLY a JSON array of strings, nothing else.

{report[:2000]}

Format: ["finding 1", "finding 2", "finding 3"]"""
        try:
            response = self._llm.generate_response(prompt)
            start = response.find("[")
            end = response.rfind("]") + 1
            if start >= 0 and end > start:
                return json.loads(response[start:end])
        except Exception:
            pass
        return [f"Key research findings on {topic} identified"]

    def _format_sources(self, sources: list[dict]) -> str:
        lines = []
        for i, s in enumerate(sources, 1):
            lines.append(f"[{i}] {s.get('title', 'Unknown')} — {s.get('url', '')}")
            if s.get("snippet"):
                lines.append(f"    {s['snippet'][:200]}")
        return "\n".join(lines)

    @staticmethod
    def _sse(event_type: str, data: dict) -> str:
        """Format a Server-Sent Event string."""
        payload = json.dumps({"type": event_type, **data})
        return f"data: {payload}\n\n"


report_service = ReportService()
