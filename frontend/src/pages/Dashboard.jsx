/**
 * Dashboard.jsx — Premium SaaS dashboard
 */

import StatsCard from "../components/StatsCard";
import EmptyState from "../components/EmptyState";

export default function Dashboard({ onNavigate, loading, result }) {
  const stats = {
    sessions: result ? 1 : 0,
    sources: result?.sources?.length || 0,
    documents: 0,
    reports: result?.report ? 1 : 0,
  };

  return (
    <div style={{ minHeight: "100%", padding: "28px 32px" }}>

      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: "#f1f5f9", letterSpacing: "-0.02em" }}>
            Research Dashboard
          </h1>
          <p style={{ fontSize: 14, color: "#64748b", marginTop: 4 }}>
            Welcome back. Here's an overview of your workspace.
          </p>
        </div>
        <button
          onClick={() => onNavigate("Research")}
          style={{
            display: "flex", alignItems: "center", gap: 8,
            padding: "10px 20px", fontSize: 14, fontWeight: 600,
            color: "#fff", border: "none", borderRadius: 10, cursor: "pointer",
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            boxShadow: "0 0 20px rgba(99,102,241,0.25)",
            transition: "all 0.2s ease",
          }}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          New Research
        </button>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 28 }}>
        <StatsCard label="Research Sessions" value={stats.sessions} color="indigo"
          icon={<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg>}
        />
        <StatsCard label="Sources Found" value={stats.sources} color="emerald"
          icon={<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m9.86-2.572a4.5 4.5 0 00-6.364 0l-4.5 4.5a4.5 4.5 0 001.242 7.244" /></svg>}
        />
        <StatsCard label="Documents" value={stats.documents} color="amber"
          icon={<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" /></svg>}
        />
        <StatsCard label="Reports" value={stats.reports} color="cyan"
          icon={<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" /></svg>}
        />
      </div>

      {/* Two-column layout: Quick Research + Quick Actions */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20, marginBottom: 28 }}>

        {/* Quick Research Card */}
        <div style={{
          padding: 28, borderRadius: 16,
          background: "rgba(255,255,255,0.02)",
          border: "1px solid rgba(255,255,255,0.06)",
          backdropFilter: "blur(12px)",
        }}>
          <h2 style={{ fontSize: 16, fontWeight: 600, color: "#f1f5f9", marginBottom: 6 }}>
            Start a New Research
          </h2>
          <p style={{ fontSize: 13, color: "#64748b", marginBottom: 20 }}>
            Enter a topic and the AI will search, analyze, and generate a cited research report.
          </p>
          <button
            onClick={() => onNavigate("Research")}
            style={{
              display: "flex", alignItems: "center", gap: 8,
              padding: "12px 24px", fontSize: 14, fontWeight: 600,
              color: "#fff", border: "none", borderRadius: 10, cursor: "pointer",
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              boxShadow: "0 0 20px rgba(99,102,241,0.2)",
              transition: "all 0.2s ease",
            }}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
            Open Research Workspace
          </button>
        </div>

        {/* Quick Actions */}
        <div style={{
          padding: 24, borderRadius: 16,
          background: "rgba(255,255,255,0.02)",
          border: "1px solid rgba(255,255,255,0.06)",
        }}>
          <h2 style={{ fontSize: 14, fontWeight: 600, color: "#f1f5f9", marginBottom: 16 }}>
            Quick Actions
          </h2>
          {[
            { label: "Start Research", page: "Research", color: "#6366f1" },
            { label: "Upload PDF", page: "Documents", color: "#f59e0b" },
            { label: "Ask Documents", page: "Ask PDF", color: "#22c55e" },
            { label: "View Reports", page: "Reports", color: "#06b6d4" },
          ].map((action) => (
            <button
              key={action.label}
              onClick={() => onNavigate(action.page)}
              style={{
                display: "flex", alignItems: "center", gap: 10,
                width: "100%", padding: "10px 14px", marginBottom: 8,
                borderRadius: 8, border: "none", cursor: "pointer",
                fontSize: 13, fontWeight: 500, color: "#e2e8f0",
                background: "rgba(255,255,255,0.03)",
                textAlign: "left",
                transition: "all 0.15s ease",
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.06)"}
              onMouseLeave={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.03)"}
            >
              <span style={{
                width: 8, height: 8, borderRadius: "50%",
                background: action.color, flexShrink: 0,
              }} />
              {action.label}
            </button>
          ))}
        </div>
      </div>

      {/* Bottom row: Recent Research + Recent Documents */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>

        {/* Recent Research */}
        <div style={{
          padding: 24, borderRadius: 16,
          background: "rgba(255,255,255,0.02)",
          border: "1px solid rgba(255,255,255,0.06)",
        }}>
          <h2 style={{ fontSize: 14, fontWeight: 600, color: "#f1f5f9", marginBottom: 16 }}>
            Recent Research
          </h2>
          {result ? (
            <div style={{
              padding: 14, borderRadius: 10,
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.05)",
            }}>
              <div style={{ fontSize: 14, fontWeight: 500, color: "#e2e8f0", marginBottom: 4 }}>
                {result.topic}
              </div>
              <div style={{ fontSize: 12, color: "#64748b" }}>
                {result.sources?.length || 0} sources · Completed
              </div>
            </div>
          ) : (
            <EmptyState
              title="No research yet"
              description="Your completed research sessions will appear here."
              actionLabel="Start Research"
              onAction={() => onNavigate("Research")}
            />
          )}
        </div>

        {/* Recent Documents */}
        <div style={{
          padding: 24, borderRadius: 16,
          background: "rgba(255,255,255,0.02)",
          border: "1px solid rgba(255,255,255,0.06)",
        }}>
          <h2 style={{ fontSize: 14, fontWeight: 600, color: "#f1f5f9", marginBottom: 16 }}>
            Recent Documents
          </h2>
          <EmptyState
            title="No documents uploaded"
            description="Upload PDF research papers to build your knowledge base."
            actionLabel="Upload PDF"
            onAction={() => onNavigate("Documents")}
          />
        </div>
      </div>
    </div>
  );
}
