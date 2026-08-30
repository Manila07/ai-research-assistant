/**
 * ResearchDashboard Component
 * --------------------------
 * Main Version 3 research workspace layout.
 * 
 * This is a UI/layout-only component that coordinates:
 * - DashboardHeader
 * - Sidebar navigation
 * - Research workspace (SearchBox, AgentWorkflow, ResearchProgress)
 * - Results display (ReportViewer, SourceCard)
 * - Knowledge base (PDFUploader, KnowledgeBase)
 * 
 * Does NOT implement any business logic, API calls, or state management.
 */

import { useState } from "react";
import DashboardHeader from "./DashboardHeader";
import Sidebar from "./Sidebar";
import AgentWorkflow from "./AgentWorkflow";
import SearchBox from "./SearchBox";
import ResearchProgress from "./ResearchProgress";
import ReportViewer from "./ReportViewer";
import SourceCard from "./SourceCard";
import PDFUploader from "./PDFUploader";
import KnowledgeBase from "./KnowledgeBase";

// Default workflow steps (idle state)
const DEFAULT_WORKFLOW = [
  { id: "planner", name: "Research Planner", description: "Breaks the topic into research questions", status: "idle" },
  { id: "researcher", name: "Web Researcher", description: "Finds relevant web sources", status: "idle" },
  { id: "evaluator", name: "Source Evaluator", description: "Evaluates source credibility", status: "idle" },
  { id: "synthesizer", name: "Research Synthesizer", description: "Synthesizes findings into insights", status: "idle" },
  { id: "citation", name: "Citation Checker", description: "Verifies citations and references", status: "idle" },
  { id: "report", name: "Final Report", description: "Generates the research report", status: "idle" },
];

/**
 * ResearchDashboard Component
 * 
 * @param {Object} props
 * @param {string} [props.activeNavItem] - Current active sidebar item
 * @param {Function} [props.onNavigate] - Called with item id when sidebar item clicked
 * @param {Function} [props.onNewResearch] - Called when new research is requested
 * @param {Function} [props.onSettings] - Called when settings is clicked
 * @param {boolean} [props.loading] - Loading state for research
 * @param {Object} [props.result] - Research result with summary, key_findings, sources, report
 * @param {string} [props.error] - Error message if research failed
 * @param {Function} [props.onResearchSubmit] - Called with research data when submitted
 * @param {Function} [props.onFilesSelected] - Called with selected files
 * @param {Array} [props.documents] - Array of uploaded documents
 * @param {Function} [props.onRemoveDocument] - Called when document is removed
 * @param {Function} [props.onSelectDocument] - Called when document is selected
 * @param {Array} [props.workflowSteps] - Agent workflow steps with status
 */
function ResearchDashboard({
  // Navigation props
  activeNavItem = "research",
  onNavigate,
  onNewResearch,
  onSettings,
  
  // Research props
  loading = false,
  result = null,
  error = null,
  onResearchSubmit,
  
  // Document/Knowledge base props
  onFilesSelected,
  documents = [],
  onRemoveDocument,
  onSelectDocument,
  
  // Workflow props
  workflowSteps = DEFAULT_WORKFLOW,
}) {
  // Sidebar collapsed state
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="app" style={styles.app}>
      {/* Header */}
      <DashboardHeader
        onNewResearch={onNewResearch}
        onSettings={onSettings}
      />

      {/* Main Layout: Sidebar + Content */}
      <div className="dashboard-layout" style={styles.layout}>
        {/* Sidebar Navigation */}
        <Sidebar
          activeItem={activeNavItem}
          onNavigate={onNavigate}
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        />

        {/* Main Content Area */}
        <main className="main-panel" style={styles.mainPanel}>
          <div style={styles.contentWrapper}>
            
            {/* Research Workspace Section */}
            <section className="research-workspace" style={styles.researchWorkspace} aria-label="Research Workspace">
              <div style={styles.sectionHeader}>
                <h2 style={styles.sectionTitle}>Research Workspace</h2>
                <p style={styles.sectionDescription}>
                  Enter a topic to begin AI-powered research
                </p>
              </div>
              <SearchBox
                onSubmit={onResearchSubmit}
                loading={loading}
              />
            </section>

            {/* AI Workflow Section */}
            <section className="card" style={styles.workflowSection} aria-label="AI Research Workflow">
              <div style={styles.sectionHeader}>
                <h2 style={styles.sectionTitle}>AI Research Workflow</h2>
                <p style={styles.sectionDescription}>
                  Watch the AI agents work through the research process
                </p>
              </div>
              <AgentWorkflow steps={workflowSteps} />
            </section>

            {/* Loading Progress */}
            <ResearchProgress loading={loading} />

            {/* Error Display */}
            {error && (
              <div className="error-message" style={styles.errorContainer} role="alert">
                <h3 style={styles.errorTitle}>Research Error</h3>
                <p style={styles.errorText}>{error}</p>
              </div>
            )}

            {/* Results Section */}
            {result && !loading && (
              <div className="research-content" style={styles.resultsContainer} aria-label="Research Results">
                
                {/* Report Section */}
                {result.report && (
                  <section className="card" style={styles.reportSection} aria-label="Research Report">
                    <div style={styles.sectionHeader}>
                      <h2 style={styles.sectionTitle}>Research Report</h2>
                    </div>
                    <ReportViewer report={result.report} />
                  </section>
                )}

                {/* Sources Section */}
                {result.sources && result.sources.length > 0 && (
                  <section className="card" style={styles.sourcesSection} aria-label="Sources">
                    <div style={styles.sectionHeader}>
                      <h2 style={styles.sectionTitle}>Sources</h2>
                      <span style={styles.sourceCount}>{result.sources.length} sources</span>
                    </div>
                    <div style={styles.sourceList}>
                      {result.sources.map((source, index) => (
                        <SourceCard
                          key={source.citation_number || index}
                          source={source}
                        />
                      ))}
                    </div>
                  </section>
                )}

                {/* Key Findings Section */}
                {result.key_findings && result.key_findings.length > 0 && (
                  <section className="card" style={styles.findingsSection} aria-label="Key Findings">
                    <div style={styles.sectionHeader}>
                      <h2 style={styles.sectionTitle}>Key Findings</h2>
                    </div>
                    <ul style={styles.findingsList}>
                      {result.key_findings.map((finding, index) => (
                        <li key={index} style={styles.findingItem}>
                          {finding}
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
              </div>
            )}

            {/* Knowledge Base Section */}
            <section className="card" style={styles.knowledgeSection} aria-label="Knowledge Base">
              <div style={styles.sectionHeader}>
                <h2 style={styles.sectionTitle}>Knowledge Base</h2>
                <p style={styles.sectionDescription}>
                  Upload research documents for future RAG-powered analysis
                </p>
              </div>
              
              <div style={styles.knowledgeContent}>
                <PDFUploader
                  onFilesSelected={onFilesSelected}
                  disabled={loading}
                />
                <KnowledgeBase
                  documents={documents}
                  onRemove={onRemoveDocument}
                  onSelect={onSelectDocument}
                />
              </div>
            </section>

          </div>
        </main>
      </div>
    </div>
  );
}

// Component styles
const styles = {
  app: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
  },
  layout: {
    display: "flex",
    flex: 1,
    overflow: "hidden",
  },
  mainPanel: {
    flex: 1,
    overflow: "auto",
    backgroundColor: "var(--bg-primary)",
  },
  contentWrapper: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "var(--space-lg)",
    display: "flex",
    flexDirection: "column",
    gap: "var(--space-lg)",
  },
  researchWorkspace: {
    backgroundColor: "var(--bg-card)",
    borderRadius: "var(--radius-lg)",
    border: "1px solid var(--border-color)",
    padding: "var(--space-lg)",
    boxShadow: "var(--shadow-sm)",
  },
  sectionHeader: {
    marginBottom: "var(--space-md)",
  },
  sectionTitle: {
    fontSize: "18px",
    fontWeight: "700",
    color: "var(--text-primary)",
    margin: "0 0 var(--space-xs) 0",
  },
  sectionDescription: {
    fontSize: "14px",
    color: "var(--text-secondary)",
    margin: 0,
  },
  workflowSection: {
    padding: "var(--space-lg)",
  },
  errorContainer: {
    padding: "var(--space-md)",
    backgroundColor: "rgba(220, 38, 38, 0.05)",
    border: "1px solid rgba(220, 38, 38, 0.2)",
    borderRadius: "var(--radius-md)",
  },
  errorTitle: {
    fontSize: "16px",
    fontWeight: "600",
    color: "var(--danger)",
    margin: "0 0 var(--space-sm) 0",
  },
  errorText: {
    fontSize: "14px",
    color: "var(--text-secondary)",
    margin: 0,
  },
  resultsContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "var(--space-lg)",
    animation: "fadeIn 0.3s ease",
  },
  reportSection: {
    padding: "var(--space-lg)",
  },
  sourcesSection: {
    padding: "var(--space-lg)",
  },
  sourceCount: {
    fontSize: "13px",
    fontWeight: "500",
    color: "var(--accent)",
    backgroundColor: "rgba(79, 70, 229, 0.1)",
    padding: "4px 10px",
    borderRadius: "12px",
  },
  sourceList: {
    display: "flex",
    flexDirection: "column",
    gap: "var(--space-sm)",
  },
  findingsSection: {
    padding: "var(--space-lg)",
  },
  findingsList: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  findingItem: {
    padding: "var(--space-sm) 0",
    borderBottom: "1px solid var(--border-color)",
    fontSize: "14px",
    color: "var(--text-secondary)",
    lineHeight: "1.6",
  },
  knowledgeSection: {
    padding: "var(--space-lg)",
  },
  knowledgeContent: {
    display: "flex",
    flexDirection: "column",
    gap: "var(--space-lg)",
  },
};

export default ResearchDashboard;
