/**
 * App.jsx — Final Integration
 * AI Research Assistant V3
 */

import { useState, useEffect } from "react";
import { researchTopic } from "./services/api";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

import Dashboard from "./pages/Dashboard";
import Research from "./pages/Research";
import Documents from "./pages/Documents";
import AskPDF from "./pages/AskPDF";
import Reports from "./pages/Reports";
import History from "./pages/History";
import Settings from "./pages/Settings";

const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

export default function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [backendOnline, setBackendOnline] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [documents, setDocuments] = useState([]);

  // Health check
  useEffect(() => {
    const check = async () => {
      try {
        const res = await fetch(`${API_URL}/health`);
        setBackendOnline(res.ok);
      } catch {
        setBackendOnline(false);
      }
    };
    check();
    const interval = setInterval(check, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleNavigate = (page) => setActivePage(page);

  const handleResearch = async (data) => {
    setLoading(true);
    setError(null);
    setResult(null);
    setActivePage("Research");
    try {
      const response = await researchTopic(data);
      setResult(response);
    } catch (err) {
      setError(err.message || "Research failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleFilesSelected = (files) => {
    const newDocs = Array.from(files).map((f) => ({
      id: crypto.randomUUID?.() || Math.random().toString(36).slice(2),
      name: f.name,
      size: f.size,
      status: "ready",
    }));
    setDocuments((prev) => [...prev, ...newDocs]);
  };

  const handleRemoveDocument = (doc) => {
    setDocuments((prev) => prev.filter((d) => d.id !== doc.id));
  };

  const renderPage = () => {
    switch (activePage) {
      case "Research":
        return <Research loading={loading} result={result} error={error} onResearchSubmit={handleResearch} />;
      case "Documents":
        return <Documents documents={documents} onFilesSelected={handleFilesSelected} onRemoveDocument={handleRemoveDocument} />;
      case "Ask PDF":
        return <AskPDF documents={documents} />;
      case "Reports":
        return <Reports />;
      case "History":
        return <History />;
      case "Settings":
        return <Settings />;
      default:
        return <Dashboard onNavigate={handleNavigate} loading={loading} result={result} />;
    }
  };

  return (
    <div style={{
      display: "flex",
      width: "100vw",
      height: "100vh",
      overflow: "hidden",
      background: "#0a0d18",
    }}>
      {/* Sidebar */}
      <div style={{ width: 260, height: "100vh", flexShrink: 0 }}>
        <Sidebar active={activePage} onNavigate={handleNavigate} backendOnline={backendOnline} />
      </div>

      {/* Main */}
      <div style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        height: "100vh",
        overflow: "hidden",
      }}>
        <Header />
        <main style={{ flex: 1, overflowY: "auto" }}>
          {renderPage()}
        </main>
      </div>
    </div>
  );
}

