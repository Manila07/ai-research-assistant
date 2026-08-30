import React, { useState, useRef, useCallback } from "react";
import { streamResearch } from "../services/api";

const STAGES = [
  { id: "planning", label: "Planning", icon: "🧠" },
  { id: "searching", label: "Searching", icon: "🔍" },
  { id: "analyzing", label: "Analyzing", icon: "📊" },
  { id: "synthesizing", label: "Writing Report", icon: "✍️" },
  { id: "finalizing", label: "Summarizing", icon: "📋" },
  { id: "follow_ups", label: "Suggestions", icon: "💡" },
  { id: "complete", label: "Complete", icon: "✅" },
];

export default function Research() {
  const [topic, setTopic] = useState("");
  const [depth, setDepth] = useState("standard");
  const [maxSources, setMaxSources] = useState(5);
  const [loading, setLoading] = useState(false);
  const [stage, setStage] = useState(null);
  const [report, setReport] = useState("");
  const [summary, setSummary] = useState("");
  const [findings, setFindings] = useState([]);
  const [sources, setSources] = useState([]);
  const [followUps, setFollowUps] = useState([]);
  const [error, setError] = useState("");
  const [exporting, setExporting] = useState(false);
  const controllerRef = useRef(null);

  const handleSearch = useCallback(() => {
    if (!topic.trim() || loading) return;

    // Reset state
    setReport("");
    setSummary("");
    setFindings([]);
    setSources([]);
    setFollowUps([]);
    setError("");
    setStage("planning");
    setLoading(true);

    controllerRef.current = streamResearch(
      { topic: topic.trim(), research_depth: depth, max_sources: maxSources },
      {
        onProgress: (e) => setStage(e.stage),
        onChunk: (e) => setReport((prev) => prev + e.text),
        onSources: (e) => setSources(e.sources || []),
        onSummary: (e) => setSummary(e.summary || ""),
        onFindings: (e) => setFindings(e.findings || []),
        onFollowUps: (e) => setFollowUps(e.follow_ups || []),
        onDone: () => setLoading(false),
        onError: (msg) => { setError(msg); setLoading(false); setStage(null); },
      }
    );
  }, [topic, depth, maxSources, loading]);

  const handleStop = () => {
    controllerRef.current?.abort();
    setLoading(false);
    setStage(null);
  };

  const handleFollowUp = (q) => {
    setTopic(q);
    setTimeout(() => handleSearch(), 100);
  };

  const handleExport = () => {
    if (!report) return;
    setExporting(true);
    const blob = new Blob([report], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `research-${topic.replace(/\s+/g, "-").toLowerCase()}.md`;
    a.click();
    URL.revokeObjectURL(url);
    setTimeout(() => setExporting(false), 1000);
  };

  const stageIndex = STAGES.findIndex((s) => s.id === stage);

  return (
    <div style={s.page}>
      {/* Header */}
      <div style={s.header}>
        <h1 style={s.title}>Web Research</h1>
        <p style={s.subtitle}>AI-powered research with real-time progress and cited reports</p>
      </div>

      {/* Input Card */}
      <div style={s.card}>
        <div style={s.inputRow}>
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="What would you like to research?"
            disabled={loading}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            style={s.input}
          />
          <button
            onClick={loading ? handleStop : handleSearch}
            style={loading ? s.stopBtn : s.searchBtn}
          >
            {loading ? "⏹ Stop" : "🔍 Research"}
          </button>
        </div>
        <div style={s.optionsRow}>
          <select value={depth} onChange={(e) => setDepth(e.target.value)} disabled={loading} style={s.select}>
            <option value="quick">Quick</option>
            <option value="standard">Standard</option>
            <option value="deep">Deep</option>
          </select>
          <select value={maxSources} onChange={(e) => setMaxSources(Number(e.target.value))} disabled={loading} style={s.select}>
            {[3, 5, 10, 15, 20].map((n) => (
              <option key={n} value={n}>{n} sources</option>
            ))}
          </select>
        </div>
      </div>

      {/* Progress */}
      {loading && (
        <div style={s.card}>
          <div style={s.progressHeader}>Research in Progress</div>
          <div style={s.stageBar}>
            {STAGES.map((s2, i) => {
              const isActive = s2.id === stage;
              const isDone = i < stageIndex;
              return (
                <div key={s2.id} style={{ ...s.stageItem, opacity: isActive ? 1 : isDone ? 0.7 : 0.3 }}>
                  <div style={{ ...s.stageDot, background: isActive ? "#6366f1" : isDone ? "#22c55e" : "#334155" }}>
                    {isDone ? "✓" : s2.icon}
                  </div>
                  <span style={s.stageLabel}>{s2.label}</span>
                </div>
              );
            })}
          </div>
          <div style={s.progressBar}>
            <div style={{ ...s.progressFill, width: `${((stageIndex + 1) / STAGES.length) * 100}%` }} />
          </div>
        </div>
      )}

      {/* Error */}
      {error && (
        <div style={s.errorCard}>
          <span>⚠️ {error}</span>
        </div>
      )}

      {/* Summary */}
      {summary && (
        <div style={s.card}>
          <h2 style={s.sectionTitle}>Executive Summary</h2>
          <p style={s.summaryText}>{summary}</p>
        </div>
      )}

      {/* Key Findings */}
      {findings.length > 0 && (
        <div style={s.card}>
          <h2 style={s.sectionTitle}>Key Findings</h2>
          <ul style={s.findingsList}>
            {findings.map((f, i) => (
              <li key={i} style={s.findingItem}>
                <span style={s.findingNum}>{i + 1}</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Report */}
      {report && (
        <div style={s.card}>
          <div style={s.reportHeader}>
            <h2 style={s.sectionTitle}>Research Report</h2>
            <button onClick={handleExport} style={s.exportBtn}>
              {exporting ? "✅ Downloaded" : "📥 Export Markdown"}
            </button>
          </div>
          <div style={s.reportContent}>
            {report.split("\n").map((line, i) => {
              if (line.startsWith("# ")) return <h1 key={i} style={s.reportH1}>{line.slice(2)}</h1>;
              if (line.startsWith("## ")) return <h2 key={i} style={s.reportH2}>{line.slice(3)}</h2>;
              if (line.startsWith("### ")) return <h3 key={i} style={s.reportH3}>{line.slice(4)}</h3>;
              if (line.startsWith("- ")) return <li key={i} style={s.reportLi}>{line.slice(2)}</li>;
              if (line.trim() === "") return <br key={i} />;
              return <p key={i} style={s.reportP}>{line}</p>;
            })}
          </div>
        </div>
      )}

      {/* Sources */}
      {sources.length > 0 && (
        <div style={s.card}>
          <h2 style={s.sectionTitle}>Sources ({sources.length})</h2>
          <div style={s.sourcesGrid}>
            {sources.map((src, i) => (
              <div key={i} style={s.sourceCard}>
                <span style={s.sourceNum}>[{i + 1}]</span>
                <div style={s.sourceBody}>
                  <a href={src.url} target="_blank" rel="noopener noreferrer" style={s.sourceLink}>
                    {src.title || "Untitled"}
                  </a>
                  <p style={s.sourceSnippet}>{src.snippet || ""}</p>
                  <span style={s.sourceType}>{src.source_type || "web"}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Follow-up Suggestions */}
      {followUps.length > 0 && !loading && (
        <div style={s.card}>
          <h2 style={s.sectionTitle}>💡 Suggested Follow-ups</h2>
          <div style={s.followUpGrid}>
            {followUps.map((q, i) => (
              <button key={i} onClick={() => handleFollowUp(q)} style={s.followUpBtn}>
                {q}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ------------------------------------------------------------------
// Styles
// ------------------------------------------------------------------
const s = {
  page: { display: "flex", flexDirection: "column", gap: "20px", height: "100%", color: "#f8fafc", padding: "24px" },
  header: { flexShrink: 0 },
  title: { fontSize: "24px", fontWeight: "700", margin: "0 0 6px 0" },
  subtitle: { color: "#94a3b8", margin: 0, fontSize: "14px" },
  card: { backgroundColor: "#1e293b", border: "1px solid #334155", borderRadius: "12px", padding: "20px" },
  inputRow: { display: "flex", gap: "12px" },
  input: { flex: 1, padding: "12px 16px", fontSize: "15px", borderRadius: "8px", border: "1px solid #334155", backgroundColor: "#0f172a", color: "#f8fafc", outline: "none" },
  searchBtn: { padding: "12px 24px", fontSize: "14px", fontWeight: "600", borderRadius: "8px", border: "none", backgroundColor: "#6366f1", color: "#fff", cursor: "pointer", whiteSpace: "nowrap" },
  stopBtn: { padding: "12px 24px", fontSize: "14px", fontWeight: "600", borderRadius: "8px", border: "none", backgroundColor: "#ef4444", color: "#fff", cursor: "pointer", whiteSpace: "nowrap" },
  optionsRow: { display: "flex", gap: "12px", marginTop: "12px" },
  select: { padding: "8px 12px", borderRadius: "6px", border: "1px solid #334155", backgroundColor: "#0f172a", color: "#f8fafc", fontSize: "13px" },
  progressHeader: { fontSize: "14px", fontWeight: "600", marginBottom: "16px", color: "#94a3b8" },
  stageBar: { display: "flex", justifyContent: "space-between", gap: "8px", marginBottom: "12px" },
  stageItem: { display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", flex: 1, transition: "opacity 0.3s" },
  stageDot: { width: "36px", height: "36px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px", transition: "background 0.3s" },
  stageLabel: { fontSize: "11px", color: "#94a3b8", textAlign: "center" },
  progressBar: { height: "4px", backgroundColor: "#334155", borderRadius: "2px", overflow: "hidden" },
  progressFill: { height: "100%", backgroundColor: "#6366f1", borderRadius: "2px", transition: "width 0.5s ease" },
  errorCard: { backgroundColor: "#1e293b", border: "1px solid #ef4444", borderRadius: "12px", padding: "16px", color: "#fca5a5", fontSize: "14px" },
  sectionTitle: { fontSize: "16px", fontWeight: "600", margin: "0 0 12px 0" },
  summaryText: { color: "#cbd5e1", lineHeight: "1.6", margin: 0 },
  findingsList: { listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px" },
  findingItem: { display: "flex", gap: "10px", alignItems: "flex-start", color: "#cbd5e1", fontSize: "14px" },
  findingNum: { background: "#6366f1", color: "#fff", width: "22px", height: "22px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: "600", flexShrink: 0 },
  reportHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" },
  exportBtn: { padding: "8px 16px", fontSize: "13px", fontWeight: "500", borderRadius: "6px", border: "1px solid #475569", backgroundColor: "transparent", color: "#94a3b8", cursor: "pointer" },
  reportContent: { color: "#cbd5e1", lineHeight: "1.7", fontSize: "14px" },
  reportH1: { fontSize: "20px", fontWeight: "700", margin: "16px 0 8px 0", color: "#f8fafc" },
  reportH2: { fontSize: "17px", fontWeight: "600", margin: "14px 0 6px 0", color: "#e2e8f0" },
  reportH3: { fontSize: "15px", fontWeight: "600", margin: "10px 0 4px 0", color: "#e2e8f0" },
  reportP: { margin: "4px 0" },
  reportLi: { marginLeft: "20px", marginBottom: "4px" },
  sourcesGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "12px" },
  sourceCard: { display: "flex", gap: "10px", padding: "12px", backgroundColor: "#0f172a", border: "1px solid #334155", borderRadius: "8px" },
  sourceNum: { color: "#6366f1", fontWeight: "700", fontSize: "13px", flexShrink: 0 },
  sourceBody: { flex: 1, minWidth: 0 },
  sourceLink: { color: "#93c5fd", fontSize: "14px", fontWeight: "500", textDecoration: "none", wordBreak: "break-word" },
  sourceSnippet: { color: "#64748b", fontSize: "12px", margin: "4px 0 0 0", lineHeight: "1.4" },
  sourceType: { fontSize: "11px", color: "#475569", textTransform: "uppercase", letterSpacing: "0.5px" },
  followUpGrid: { display: "flex", flexDirection: "column", gap: "8px" },
  followUpBtn: { textAlign: "left", padding: "12px 16px", fontSize: "14px", color: "#e2e8f0", backgroundColor: "#0f172a", border: "1px solid #334155", borderRadius: "8px", cursor: "pointer", transition: "border-color 0.2s" },
};
