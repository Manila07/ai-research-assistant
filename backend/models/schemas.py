"""
Pydantic schemas for the AI Research Assistant API.
These define the request/response models with validation.
"""

from pydantic import BaseModel, Field
from typing import Literal


class ResearchRequest(BaseModel):
    """
    Request model for initiating a research task.
    
    Example:
        {
            "topic": "quantum computing applications",
            "research_depth": "deep",
            "max_sources": 10
        }
    """

    topic: str = Field(
        ...,
        min_length=3,
        description="The research topic to investigate",
        examples=["quantum computing applications"]
    )

    research_depth: Literal["quick", "standard", "deep"] = Field(
        default="standard",
        description="How thoroughly to research the topic"
    )

    max_sources: int = Field(
        default=5,
        ge=1,
        le=20,
        description="Maximum number of sources to collect (1-20)"
    )


class Source(BaseModel):
    """
    Represents a single research source found during the investigation.
    """

    title: str = Field(
        ...,
        description="Title of the source"
    )

    url: str = Field(
        ...,
        description="URL link to the source"
    )

    snippet: str = Field(
        ...,
        description="Relevant excerpt or summary from the source"
    )

    source_type: str = Field(
        ...,
        description="Type of source (e.g., 'article', 'academic', 'news')"
    )

    credibility: str = Field(
        ...,
        description="Credibility rating (e.g., 'high', 'medium', 'low')"
    )


class ResearchResponse(BaseModel):
    """
    Response model containing the research results.
    Returned after a successful research request.
    """

    topic: str = Field(
        ...,
        description="The original research topic"
    )

    summary: str = Field(
        ...,
        description="Brief summary of the research findings"
    )

    key_findings: list[str] = Field(
        ...,
        description="List of main findings from the research"
    )

    sources: list[Source] = Field(
        ...,
        description="Sources used in the research"
    )

    report: str = Field(
        ...,
        description="Detailed research report"
    )
