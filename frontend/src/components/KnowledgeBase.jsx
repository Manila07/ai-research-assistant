/**
 * KnowledgeBase Component
 * -----------------------
 * Displays uploaded research documents and provides a UI foundation
 * for the future RAG knowledge base.
 * 
 * Features:
 * - Document list with status indicators
 * - Select and remove actions
 * - Empty state when no documents
 * - Ready for Version 3 RAG integration
 */

// Format file size to human-readable string
function formatFileSize(bytes) {
  if (!bytes || bytes === 0) return "0 Bytes";
  
  const units = ["Bytes", "KB", "MB", "GB"];
  const k = 1024;
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  const size = parseFloat((bytes / Math.pow(k, i)).toFixed(2));
  
  return `${size} ${units[i]}`;
}

// Get status display configuration
function getStatusConfig(status) {
  switch (status) {
    case "ready":
      return {
        label: "Ready",
        className: "status-ready",
        color: "var(--success)",
        backgroundColor: "rgba(5, 150, 105, 0.1)",
      };
    case "processing":
      return {
        label: "Processing",
        className: "status-processing",
        color: "var(--warning)",
        backgroundColor: "rgba(217, 119, 6, 0.1)",
      };
    case "error":
      return {
        label: "Error",
        className: "status-error",
        color: "var(--danger)",
        backgroundColor: "rgba(220, 38, 38, 0.1)",
      };
    default:
      return {
        label: "Unknown",
        className: "status-unknown",
        color: "var(--text-muted)",
        backgroundColor: "var(--bg-secondary)",
      };
  }
}

/**
 * KnowledgeBase Component
 * 
 * @param {Object} props
 * @param {Array} props.documents - Array of document objects
 * @param {Function} [props.onRemove] - Called with document when remove is clicked
 * @param {Function} [props.onSelect] - Called with document when select is clicked
 */
function KnowledgeBase({ documents = [], onRemove, onSelect }) {
  // Ensure documents is always an array
  const safeDocuments = Array.isArray(documents) ? documents : [];
  const documentCount = safeDocuments.length;

  /**
   * Handle document selection
   * @param {Object} document - The document to select
   */
  function handleSelect(document) {
    if (onSelect && document) {
      onSelect(document);
    }
  }

  /**
   * Handle document removal
   * @param {Object} document - The document to remove
   */
  function handleRemove(document) {
    if (onRemove && document) {
      onRemove(document);
    }
  }

  return (
    <div className="knowledge-base" style={styles.container}>
      {/* Header Section */}
      <header style={styles.header}>
        <div style={styles.titleRow}>
          <h2 style={styles.title}>Knowledge Base</h2>
          {documentCount > 0 && (
            <span style={styles.count}>{documentCount} document{documentCount !== 1 ? "s" : ""}</span>
          )}
        </div>
        <p style={styles.description}>
          Your research documents and knowledge sources.
        </p>
      </header>

      {/* Empty State */}
      {documentCount === 0 ? (
        <div className="empty-state" style={styles.emptyState}>
          <div style={styles.emptyIcon} aria-hidden="true">
            <svg
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <polyline points="10 9 9 9 8 9" />
            </svg>
          </div>
          <h3 style={styles.emptyTitle}>No documents added yet</h3>
          <p style={styles.emptyDescription}>
            Upload research papers and documents to build your knowledge base.
          </p>
        </div>
      ) : (
        /* Document List */
        <div style={styles.documentList} role="list" aria-label="Research documents">
          {safeDocuments.map((doc) => {
            // Safely extract document data with fallbacks
            const id = doc?.id || Math.random().toString(36).substr(2, 9);
            const name = doc?.name || "Untitled Document";
            const size = doc?.size || 0;
            const status = doc?.status || "ready";
            const statusConfig = getStatusConfig(status);

            return (
              <div
                key={id}
                className="document-card"
                style={styles.documentCard}
                role="listitem"
              >
                {/* Document Icon */}
                <div style={styles.docIcon} aria-hidden="true">
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                  </svg>
                </div>

                {/* Document Info */}
                <div style={styles.docInfo}>
                  <h4 style={styles.docName} title={name}>
                    {name}
                  </h4>
                  <div style={styles.docMeta}>
                    <span style={styles.docSize}>{formatFileSize(size)}</span>
                    <span style={styles.docSeparator}>•</span>
                    <span
                      className={`document-status ${statusConfig.className}`}
                      style={{
                        ...styles.docStatus,
                        color: statusConfig.color,
                        backgroundColor: statusConfig.backgroundColor,
                      }}
                    >
                      {statusConfig.label}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div style={styles.docActions}>
                  <button
                    className="btn btn-sm btn-primary"
                    style={styles.selectButton}
                    onClick={() => handleSelect(doc)}
                    aria-label={`Select ${name}`}
                  >
                    Select
                  </button>
                  <button
                    className="btn btn-sm btn-ghost"
                    style={styles.removeButton}
                    onClick={() => handleRemove(doc)}
                    aria-label={`Remove ${name}`}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Future Features Note */}
      {documentCount > 0 && (
        <footer style={styles.footer}>
          <p style={styles.footerText}>
            Version 3 will include vector embeddings, semantic search, and RAG-powered research.
          </p>
        </footer>
      )}
    </div>
  );
}

// Component styles
const styles = {
  container: {
    backgroundColor: "var(--bg-card)",
    borderRadius: "var(--radius-lg)",
    border: "1px solid var(--border-color)",
    padding: "var(--space-lg)",
    boxShadow: "var(--shadow-sm)",
  },
  header: {
    marginBottom: "var(--space-lg)",
  },
  titleRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "var(--space-xs)",
    flexWrap: "wrap",
    gap: "var(--space-sm)",
  },
  title: {
    fontSize: "20px",
    fontWeight: "700",
    color: "var(--text-primary)",
    margin: 0,
  },
  count: {
    fontSize: "13px",
    fontWeight: "500",
    color: "var(--accent)",
    backgroundColor: "rgba(79, 70, 229, 0.1)",
    padding: "4px 10px",
    borderRadius: "12px",
  },
  description: {
    fontSize: "14px",
    color: "var(--text-secondary)",
    margin: 0,
    lineHeight: "1.5",
  },
  emptyState: {
    textAlign: "center",
    padding: "48px 24px",
    backgroundColor: "var(--bg-secondary)",
    borderRadius: "var(--radius-md)",
    border: "1px dashed var(--border-color)",
  },
  emptyIcon: {
    color: "var(--text-muted)",
    marginBottom: "var(--space-md)",
  },
  emptyTitle: {
    fontSize: "16px",
    fontWeight: "600",
    color: "var(--text-primary)",
    margin: "0 0 var(--space-sm) 0",
  },
  emptyDescription: {
    fontSize: "14px",
    color: "var(--text-secondary)",
    margin: 0,
    maxWidth: "300px",
    marginInline: "auto",
  },
  documentList: {
    display: "flex",
    flexDirection: "column",
    gap: "var(--space-sm)",
  },
  documentCard: {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-md)",
    padding: "var(--space-md)",
    backgroundColor: "var(--bg-secondary)",
    borderRadius: "var(--radius-md)",
    border: "1px solid var(--border-color)",
    transition: "all var(--transition)",
  },
  docIcon: {
    flexShrink: 0,
    width: "48px",
    height: "48px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(220, 38, 38, 0.1)",
    borderRadius: "var(--radius-sm)",
    color: "var(--danger)",
  },
  docInfo: {
    flex: 1,
    minWidth: 0,
  },
  docName: {
    fontSize: "14px",
    fontWeight: "600",
    color: "var(--text-primary)",
    margin: "0 0 4px 0",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  docMeta: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "12px",
  },
  docSize: {
    color: "var(--text-muted)",
  },
  docSeparator: {
    color: "var(--text-muted)",
  },
  docStatus: {
    fontSize: "11px",
    fontWeight: "600",
    padding: "2px 8px",
    borderRadius: "10px",
    textTransform: "capitalize",
  },
  docActions: {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-sm)",
    flexShrink: 0,
  },
  selectButton: {
    padding: "6px 12px",
    fontSize: "13px",
    fontWeight: "500",
  },
  removeButton: {
    padding: "6px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "var(--text-muted)",
    transition: "color var(--transition)",
  },
  footer: {
    marginTop: "var(--space-lg)",
    paddingTop: "var(--space-md)",
    borderTop: "1px solid var(--border-color)",
  },
  footerText: {
    fontSize: "12px",
    color: "var(--text-muted)",
    margin: 0,
    fontStyle: "italic",
  },
};

export default KnowledgeBase;
