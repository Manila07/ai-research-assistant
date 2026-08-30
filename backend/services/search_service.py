import logging

logger = logging.getLogger(__name__)


def search(
    self,
    topic: str,
    depth: str = "standard",
    max_results: int = 5,
) -> dict:
    if not self._client:
        raise RuntimeError(
            "Search service not initialized. Set SEARCH_API_KEY in backend/.env"
        )

    if not topic or not topic.strip():
        raise ValueError("Search topic cannot be empty.")

    # Map app depth to Tavily's expected values
    depth_map = {
        "quick": "fast",
        "standard": "basic",
        "deep": "advanced",
    }
    tavily_depth = depth_map.get(depth, "basic")

    result_count = {
        "quick": min(3, max_results),
        "standard": min(5, max_results),
        "deep": min(10, max_results),
    }.get(depth, min(5, max_results))

    logger.info(f"Searching: '{topic}' (depth={tavily_depth}, max={result_count})")

    try:
        response = self._client.search(
            query=topic,
            max_results=result_count,
            search_depth=tavily_depth,  # Now "basic"|"advanced"|"fast"|"ultra-fast"
        )

        raw_results = response.get("results", [])
        sources = []

        for i, r in enumerate(raw_results):
            source = {
                "title": r.get("title", "Untitled"),
                "url": r.get("url", ""),
                "snippet": r.get("content", ""),
                "source_type": "web",
                "credibility": self._assess_credibility(r.get("url", "")),
                "citation_number": i + 1,
            }
            sources.append(source)

        return {"sources": sources, "queries": [topic]}

    except Exception as e:
        logger.error(f"Search failed for '{topic}': {e}")
        raise RuntimeError(f"Search error: {str(e)}")
