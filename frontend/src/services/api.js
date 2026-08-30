/**
 * API Client for AI Research Assistant
 * Handles both standard and streaming (SSE) requests.
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

// ------------------------------------------------------------------
// Standard API calls
// ------------------------------------------------------------------

export async function researchTopic(data) {
  const res = await fetch(`${API_BASE_URL}/api/research`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || `Research failed (${res.status})`);
  }
  return res.json();
}

export async function checkHealth() {
  const res = await fetch(`${API_BASE_URL}/health`);
  if (!res.ok) throw new Error("Backend unavailable");
  return res.json();
}

// ------------------------------------------------------------------
// Streaming research (SSE)
// ------------------------------------------------------------------

/**
 * Stream a research request.
 * @param {Object} data - { topic, research_depth, max_sources }
 * @param {Object} callbacks - { onProgress, onChunk, onSources, onSummary, onFindings, onFollowUps, onDone, onError }
 * @returns {AbortController} - Call .abort() to cancel
 */
export function streamResearch(data, callbacks) {
  const controller = new AbortController();

  (async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/research/stream`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, stream: true }),
        signal: controller.signal,
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        callbacks.onError?.(err.detail || `Streaming failed (${res.status})`);
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n\n");
        buffer = lines.pop(); // Keep incomplete line

        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          const jsonStr = line.slice(6).trim();
          if (!jsonStr) continue;

          try {
            const event = JSON.parse(jsonStr);
            switch (event.type) {
              case "progress":
                callbacks.onProgress?.(event);
                break;
              case "chunk":
                callbacks.onChunk?.(event);
                break;
              case "sources":
                callbacks.onSources?.(event);
                break;
              case "summary":
                callbacks.onSummary?.(event);
                break;
              case "findings":
                callbacks.onFindings?.(event);
                break;
              case "follow_ups":
                callbacks.onFollowUps?.(event);
                break;
              case "done":
                callbacks.onDone?.();
                break;
              case "error":
                callbacks.onError?.(event.message);
                break;
            }
          } catch {
            // Skip malformed JSON
          }
        }
      }
    } catch (err) {
      if (err.name !== "AbortError") {
        callbacks.onError?.(err.message);
      }
    }
  })();

  return controller;
}

// ------------------------------------------------------------------
// RAG query
// ------------------------------------------------------------------

export async function queryRAG(query, topK = 5) {
  const res = await fetch(`${API_BASE_URL}/api/rag/query`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, top_k: topK }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || `RAG query failed (${res.status})`);
  }
  return res.json();
}

// ------------------------------------------------------------------
// Document upload
// ------------------------------------------------------------------

export async function uploadDocument(file) {
  const formData = new FormData();
  formData.append("file", file);
  const res = await fetch(`${API_BASE_URL}/api/documents/upload`, {
    method: "POST",
    body: formData,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || `Upload failed (${res.status})`);
  }
  return res.json();
}
