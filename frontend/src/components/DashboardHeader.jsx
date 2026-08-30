/**
 * Dashboard.jsx
 * Premium AI Research Assistant dashboard
 */

import { useState, useEffect } from "react";
import { researchTopic, checkHealth, uploadDocument } from "../services/api";

const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

export default function Dashboard({ onNavigate }) {
  const [backendStatus, setBackendStatus] = useState("checking");
  const [stats, setStats] = useState({ research: 0, documents: 0, reports: 0 });
  const [recentResearch, setRecentResearch] = useState([]);
  const [quickTopic, setQuickTopic] = useState("");
  const [quickDepth, setQuickDepth] = useState("standard");
  const [isResearching, setIsResearching] = useState(false);

  useEffect(() => {
    const check = async () => {
      try {
        const res = await fetch(`${API_URL}/health`);
        if (res.ok) {
          setBackendStatus("online");
        } else {
          setBackendStatus("offline");
        }
      } catch {
        setBackendStatus("offline");
      }
    };
    check();
  }, []);

  const handleQuickResearch = async () => {
    if (!quickTopic.trim() || quickTopic.trim().length < 3) return;
    setIsResearching(true);
    try {
      await researchTopic({
        topic: quickTopic.trim(),
        research_depth: quickDepth,
        max_sources: 5,
      });
      setQuickTopic("");
      onNavigate("Research");
    } catch (err) {
      console.error("Research failed:", err);
    } finally {
      setIsResearching(false);
    }
  };

  const actions = [
    {
      title: "Web Research",
      description: "Research any topic with AI-powered web search and citations",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
        </svg>
      ),
      page: "Research",
      color: "from-indigo-500 to-purple-600",
    },
    {
      title: "Upload Documents",
      description: "Upload PDF papers for RAG-based Q&A and knowledge base",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
        </svg>
      ),
      page: "Documents",
      color: "from-emerald-500 to-teal-600",
    },
    {
      title: "Ask Your Documents",
      description: "Chat with your research papers using RAG technology",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
        </svg>
      ),
      page: "Ask PDF",
      color: "from-cyan-500 to-blue-600",
    },
  ];

  const statCards = [
    { label: "Research Projects", value: stats.research, icon: "📊", change: "+0 this week" },
    { label: "Documents Indexed", value: stats.documents, icon: "📄", change: "Ready for RAG" },
    { label: "Reports Generated", value: stats.reports, icon: "📝", change: "Export available" },
    { label: "AI Queries", value: 0, icon: "🤖", change: "Start asking" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0e1a] p-6 md:p-8 lg:p-10">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">
            Research Dashboard
          </h1>
          <p className="text-slate-400 mt-1">
            Research smarter with AI-powered analysis and citations
          </p>
        </div>
        <button
          onClick={() => onNavigate("Research")}
          className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold rounded-xl shadow-lg shadow-indigo-500/25 transition-all duration-200"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          New Research
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map((stat, i) => (
          <div
            key={i}
            className="bg-[#111827]/80 backdrop-blur-sm border border-white/5 rounded-2xl p-5 hover:border-white/10 transition-all duration-200"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-2xl">{stat.icon}</span>
              <span className="text-xs text-slate-500 font-medium">{stat.change}</span>
            </div>
            <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
            <div className="text-sm text-slate-400">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Research Card */}
        <div className="lg:col-span-2 bg-[#111827]/80 backdrop-blur-sm border border-white/5 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 flex items-center justify-center">
              <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">Quick Research</h2>
              <p className="text-sm text-slate-400">Start a new research session</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Research Topic
              </label>
              <input
                type="text"
                value={quickTopic}
                onChange={(e) => setQuickTopic(e.target.value)}
                placeholder="What would you like to research?"
                className="w-full px-4 py-3 bg-[#0f172a] border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all"
                disabled={isResearching}
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Research Depth
                </label>
                <select
                  value={quickDepth}
                  onChange={(e) => setQuickDepth(e.target.value)}
                  className="w-full px-4 py-3 bg-[#0f172a] border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
                  disabled={isResearching}
                >
                  <option value="quick">Quick (1-2 min)</option>
                  <option value="standard">Standard (3-5 min)</option>
                  <option value="deep">Deep (5-10 min)</option>
                </select>
              </div>

              <div className="flex items-end">
                <button
                  onClick={handleQuickResearch}
                  disabled={isResearching || !quickTopic.trim() || quickTopic.trim().length < 3}
                  className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-xl shadow-lg shadow-indigo-500/25 transition-all duration-200 flex items-center justify-center gap-2"
                >
                  {isResearching ? (
                    <>
                      <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Researching...
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                      </svg>
                      Start Research
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-[#111827]/80 backdrop-blur-sm border border-white/5 rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Quick Actions</h2>
          <div className="space-y-3">
            {actions.map((action, i) => (
              <button
                key={i}
                onClick={() => onNavigate(action.page)}
                className="w-full flex items-center gap-3 p-3 rounded-xl bg-[#0f172a] hover:bg-[#1e293b] border border-white/5 hover:border-white/10 transition-all duration-200 text-left group"
              >
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${action.color} flex items-center justify-center text-white shadow-lg`}>
                  {action.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-white group-hover:text-indigo-400 transition-colors">
                    {action.title}
                  </div>
                  <div className="text-xs text-slate-500 truncate">
                    {action.description}
                  </div>
                </div>
                <svg className="w-4 h-4 text-slate-600 group-hover:text-slate-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity & Backend Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        {/* Recent Research */}
        <div className="bg-[#111827]/80 backdrop-blur-sm border border-white/5 rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Recent Research</h2>
          {recentResearch.length === 0 ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-[#0f172a] flex items-center justify-center">
                <svg className="w-8 h-8 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-slate-500 text-sm">No research history yet</p>
              <button
                onClick={() => onNavigate("Research")}
                className="mt-3 text-indigo-400 hover:text-indigo-300 text-sm font-medium transition-colors"
              >
                Start your first research →
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {recentResearch.map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-[#0f172a] hover:bg-[#1e293b] transition-all cursor-pointer">
                  <div className="w-2 h-2 rounded-full bg-indigo-500" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-white truncate">{item.topic}</div>
                    <div className="text-xs text-slate-500">{item.date}</div>
                  </div>
                  <span className="text-xs px-2 py-1 rounded-full bg-indigo-500/10 text-indigo-400">
                    {item.depth}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Backend Status & Tips */}
        <div className="bg-[#111827]/80 backdrop-blur-sm border border-white/5 rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">System Status</h2>
          
          <div className="space-y-3 mb-6">
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#0f172a]">
              <div className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${backendStatus === "online" ? "bg-emerald-500" : backendStatus === "checking" ? "bg-amber-500" : "bg-red-500"}`} />
                <span className="text-sm text-slate-300">Backend API</span>
              </div>
              <span className={`text-xs font-medium px-2 py-1 rounded-full ${backendStatus === "online" ? "bg-emerald-500/10 text-emerald-400" : backendStatus === "checking" ? "bg-amber-500/10 text-amber-400" : "bg-red-500/10 text-red-400"}`}>
                {backendStatus === "online" ? "Connected" : backendStatus === "checking" ? "Checking..." : "Offline"}
              </span>
            </div>
            
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#0f172a]">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-indigo-500" />
                <span className="text-sm text-slate-300">Embedding Engine</span>
              </div>
              <span className="text-xs font-medium px-2 py-1 rounded-full bg-indigo-500/10 text-indigo-400">
                Local
              </span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20">
            <h3 className="text-sm font-semibold text-white mb-2">💡 Quick Tip</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Start by uploading a PDF research paper, then ask questions about it using the Ask PDF feature. The AI will extract and index your document for intelligent Q&A.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
