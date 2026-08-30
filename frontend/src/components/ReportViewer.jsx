import React, { useState } from "react";

export default function ReportViewer({ report }) {
  const [copied, setCopied] = useState(false);
  const [exported, setExported] = useState(false);

  if (!report) {
    return (
      <div style={s.empty}>
        <p style={s.emptyText}>Your research report will appear here.</p>
      </div>
    );
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(report);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* fallback */
      const ta = document.createElement("textarea");
      ta.value = report;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleExport = () => {
    const blob = new Blob([report], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "research-report.md";
    a.click();
    URL.revokeObjectURL(url);
    setExported(true);
    setTimeout(() => setExported(false), 2000);
  };

  return (
    <div style={s.container}>
      <div style={s.toolbar}>
        <h2 style={s.title}>Research Report</h2>
        <div style={s.actions}>
          <button onClick={handleCopy} style={s.actionBtn}>
            {copied ? "✅ Copied" : "📋 Copy"}
          </button>
          <button onClick={handleExport} style={s.actionBtn}>
            {exported ? "✅ Downloaded" : "📥 Export"}
          </button>
        </div>
      </div>
      <div style={s.content}>
        {report.split("\n").map((line, i) => {
          if (line.startsWith("# ")) return <h1 key={i} style={s.h1}>{line.slice(2)}</h1>;
          if (line.startsWith("## ")) return <h2 key={i} style={s.h2}>{line.slice(3)}</h2>;
          if (line.startsWith("### ")) return <h3 key={i} style={s.h3}>{line.slice(4)}</h3>;
          if (line.startsWith("- ")) return <li key={i} style={s.li}>{line.slice(2)}</li>;
          if (line.trim() === "") return <br key={i} />;
          return <p key={i} style={s.p}>{line}</p>;
        })}
      </div>
    </div>
  );
}

const s = {
  container: {},
  toolbar: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" },
  title: { fontSize: "16px", fontWeight: "600", margin: 0 },
  actions: { display: "flex", gap: "8px" },
  actionBtn: { padding: "6px 12px", fontSize: "12px", borderRadius: "6px", border: "1px solid #475569", backgroundColor: "transparent", color: "#94a3b8", cursor: "pointer" },
  content: { color: "#cbd5e1", lineHeight: "1.7", fontSize: "14px" },
  h1: { fontSize: "20px", fontWeight: "700", margin: "16px 0 8px 0", color: "#f8fafc" },
  h2: { fontSize: "17px", fontWeight: "600", margin: "14px 0 6px 0", color: "#e2e8f0" },
  h3: { fontSize: "15px", fontWeight: "600", margin: "10px 0 4px 0", color: "#e2e8f0" },
  p: { margin: "4px 0" },
  li: { marginLeft: "20px", marginBottom: "4px" },
  empty: { padding: "40px", textAlign: "center", color: "#64748b" },
  emptyText: { margin: 0, fontSize: "14px" },
};
