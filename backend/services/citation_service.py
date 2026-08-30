"""
Citation Service Module
-----------------------
Handles cleaning, deduplicating, numbering, and formatting
research sources for citations.

This service is independent and reusable across the application.
"""

from typing import Optional


class CitationService:
    """
    A service class for managing research source citations.
    
    Provides methods to clean, number, and format sources
    into readable citation blocks.
    """

    def clean_sources(self, sources: list[dict]) -> list[dict]:
        """
        Clean and deduplicate a list of research sources.
        
        This method:
        - Removes sources without a valid URL
        - Removes duplicate URLs (keeps the first occurrence)
        - Removes duplicate sources (same title and URL)
        
        Args:
            sources: List of source dictionaries containing at minimum:
                     title, url, snippet, source_type, credibility
                     
        Returns:
            Cleaned list of unique sources with valid URLs.
        """
        if not sources:
            return []
        
        cleaned = []
        seen_urls: set[str] = set()
        
        for source in sources:
            # Skip if missing URL
            url = source.get("url", "")
            if not url or not url.strip():
                continue
            
            # Normalize URL for comparison
            normalized_url = url.strip().lower()
            
            # Skip duplicate URLs
            if normalized_url in seen_urls:
                continue
            
            # Add to cleaned list and track URL
            seen_urls.add(normalized_url)
            cleaned.append(source)
        
        return cleaned

    def add_citation_numbers(self, sources: list[dict]) -> list[dict]:
        """
        Add sequential citation numbers to each source.
        
        Numbers start at 1 and increment for each source.
        A deep copy is created to avoid modifying the original list.
        
        Args:
            sources: List of source dictionaries.
            
        Returns:
            New list of sources with citation_number field added.
        """
        if not sources:
            return []
        
        numbered_sources = []
        
        for index, source in enumerate(sources, start=1):
            # Create a new dict to avoid modifying the original
            numbered_source = {
                "citation_number": index,
                "title": source.get("title", "Untitled"),
                "url": source.get("url", ""),
                "snippet": source.get("snippet", ""),
                "source_type": source.get("source_type", "article"),
                "credibility": source.get("credibility", "unknown")
            }
            numbered_sources.append(numbered_source)
        
        return numbered_sources

    def format_citation(self, source: dict) -> str:
        """
        Format a single source into a readable citation string.
        
        Args:
            source: A dictionary containing source information.
                    Must include citation_number for the [n] prefix.
                    
        Returns:
            A formatted citation string.
        """
        citation_num = source.get("citation_number", "?")
        title = source.get("title", "Untitled")
        url = source.get("url", "No URL")
        source_type = source.get("source_type", "unknown")
        credibility = source.get("credibility", "unknown")
        
        return (
            f"[{citation_num}] {title}\n"
            f"URL: {url}\n"
            f"Type: {source_type}\n"
            f"Credibility: {credibility}"
        )

    def format_all_citations(self, sources: list[dict]) -> str:
        """
        Format all sources into a clean numbered citation block.
        
        This method:
        1. Cleans and deduplicates sources
        2. Adds citation numbers
        3. Formats each citation
        4. Joins them into a single text block
        
        Args:
            sources: List of source dictionaries.
            
        Returns:
            A string containing all formatted citations separated
            by blank lines. Returns empty string if no valid sources.
        """
        if not sources:
            return ""
        
        # Clean the sources first
        cleaned_sources = self.clean_sources(sources)
        
        if not cleaned_sources:
            return ""
        
        # Add citation numbers
        numbered_sources = self.add_citation_numbers(cleaned_sources)
        
        # Format each citation
        formatted_citations = []
        for source in numbered_sources:
            formatted_citations.append(self.format_citation(source))
        
        # Join with double newlines for readability
        return "\n\n".join(formatted_citations)


# Create a singleton instance for easy import across the application
# Usage: from backend.services.citation_service import citation_service
citation_service = CitationService()
