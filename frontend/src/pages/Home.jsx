/**
 * Home Page Component
 * -------------------
 * Main research page that connects all components together.
 * 
 * Workflow:
 * 1. User enters a research topic via SearchBox
 * 2. Shows loading progress via ResearchProgress
 * 3. Displays results: summary, findings, report, and sources
 */

import { useState } from "react";
import SearchBox from "../components/SearchBox";
import ResearchProgress from "../components/ResearchProgress";
import ReportViewer from "../components/ReportViewer";
import SourceCard from "../components/SourceCard";
import { researchTopic } from "../services/api";

/**
 * Home Page Component
 */
function Home() {
  // State management
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  /**
   * Handles the research submission
   * @param {Object} data - The research request data from SearchBox
   */
  async function handleResearch(data) {
    // Clear previous results and errors
    setResult(null);
    setError(null);
    setLoading(true);

    try {
      // Call the backend API
      const response = await researchTopic(data);
      setResult(response);
    } catch (err) {
      // Store a readable error message
      setError(err.message || "An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={styles.container}>
      {/* Page Header */}
      <header style={styles.header}>
        <h1 style={styles.title}>AI Research Assistant</h1>
        <p style={styles.description}>
          Research a topic using AI-powered web search and generate a cited research report.
        </p>
      </header>

      {/* Search Form */}
      <section style={styles.searchSection}>
        <SearchBox onSubmit={handleResearch} loading={loading} />
      </section>

      {/* Loading Progress */}
      <ResearchProgress loading={loading} />

      {/* Error Message */}
      {error && (
        <div style={styles.errorContainer} role="alert">
          <h3 style={styles.errorTitle}>Something went wrong</h3>
          <p style={styles.errorMessage}>{error}</p>
          <p style={styles.errorHint}>
            Please check your backend server and API keys, then try again.
          </p>
        </div>
      )}

      {/* Research Results */}
      {result && (
        <section style={styles.resultsSection} aria-label="Research Results">
          {/* Summary */}
          <div style={styles.card}>
            <h2 style={styles.sectionTitle}>Summary</h2>
            <p style={styles.summaryText}>{result.summary}</p>
          </div>

          {/* Key Findings */}
          {result.key_findings && result.key_findings.length > 0 && (
            <div style={styles.card}>
              <h2 style={styles.sectionTitle}>Key Findings</h2>
              <ul style={styles.findingsList}>
                {result.key_findings.map((finding, index) => (
                  <li key={index} style={styles.findingItem}>
                    {finding}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Research Report */}
          <ReportViewer report={result.report} />

          {/* Sources */}
          {result.sources && result.sources.length > 0 && (
            <div style={styles.card}>
              <h2 style={styles.sectionTitle}>
                Sources ({result.sources.length})
              </h2>
              <div style={styles.sourcesList}>
                {result.sources.map((source, index) => (
                  <SourceCard
                    key={source.citation_number || index}
                    source={source}
                  />
                ))}
              </div>
            </div>
          )}
        </section>
      )}
    </main>
  );
}

// Inline styles
const styles = {
  container: {
    maxWidth: "800px",
    margin: "0 auto",
    padding: "40px 20px",
  },
  header: {
    textAlign: "center",
    marginBottom: "32px",
  },
  title: {
    fontSize: "32px",
    fontWeight: "700",
    color: "#212121",
    margin: "0 0 8px 0",
  },
  description: {
    fontSize: "16px",
    color: "#666",
    margin: 0,
  },
  searchSection: {
    marginBottom: "32px",
  },
  resultsSection: {
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  },
  card: {
    backgroundColor: "#fff",
    border: "1px solid #e0e0e0",
    borderRadius: "12px",
    padding: "24px",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.08)",
  },
  sectionTitle: {
    fontSize: "20px",
    fontWeight: "600",
    color: "#1976d2",
    margin: "0 0 16px 0",
    paddingBottom: "8px",
    borderBottom: "1px solid #e0e0e0",
  },
  summaryText: {
    fontSize: "15px",
    lineHeight: "1.7",
    color: "#444",
    margin: 0,
  },
  findingsList: {
    margin: 0,
    paddingLeft: "20px",
  },
  findingItem: {
    fontSize: "15px",
    lineHeight: "1.6",
    color: "#444",
    marginBottom: "8px",
  },
  sourcesList: {
    display: "flex",
    flexDirection: "column",
    gap: "0",
  },
  errorContainer: {
    backgroundColor: "#ffebee",
    border: "1px solid #ef9a9a",
    borderRadius: "12px",
    padding: "24px",
    textAlign: "center",
  },
  errorTitle: {
    fontSize: "18px",
    fontWeight: "600",
    color: "#c62828",
    margin: "0 0 8px 0",
  },
  errorMessage: {
    fontSize: "15px",
    color: "#d32f2f",
    margin: "0 0 8px 0",
  },
  errorHint: {
    fontSize: "13px",
    color: "#666",
    margin: 0,
  },
};

export default Home;
