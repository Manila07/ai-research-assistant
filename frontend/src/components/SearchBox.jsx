/**
 * SearchBox.jsx
 * Premium research input with topic, depth selector, and source limit
 */

import { useState } from "react";

const depths = [
  { value: "quick", label: "Quick", desc: "~2 min, 3 sources" },
  { value: "standard", label: "Standard", desc: "~5 min, 5 sources" },
  { value: "deep", label: "Deep", desc: "~10 min, 10+ sources" },
];

export default function SearchBox({ onSubmit, loading = false }) {
  const [topic, setTopic] = useState("");
  const [researchDepth, setResearchDepth] = useState("standard");
  const [maxSources, setMaxSources] = useState(5);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const trimmed = topic.trim();
    if (trimmed.length < 3) {
      setError("Topic must be at least 3 characters.");
      return;
    }
    if (maxSources < 1 || maxSources > 20) {
      setError("Max sources must be between 1 and 20.");
      return;
    }

    onSubmit({
      topic: trimmed,
      research_depth: researchDepth,
      max_sources: Number(maxSources),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Topic Input */}
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Research Topic
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-slate-500">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
          </div>
          <input
            type="text"
            value={topic}
            onChange={(e) => { setTopic(e.target.value); setError(""); }}
            placeholder="What do you want to research?"
            disabled={loading}
            className="w-full pl-12 pr-4 py-3.5 bg-white/[0.03] border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed text-sm"
          />
        </div>
      </div>

      {/* Depth Selector */}
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Research Depth
        </label>
        <div className="grid grid-cols-3 gap-3">
          {depths.map((d) => (
            <button
              key={d.value}
              type="button"
              disabled={loading}
              onClick={() => setResearchDepth(d.value)}
              className={`relative flex flex-col items-center p-3 rounded-xl border text-center transition-all duration-200 disabled:opacity-50 ${
                researchDepth === d.value
                  ? "border-indigo-500/50 bg-indigo-500/10 text-white shadow-[0_0_20px_rgba(99,102,241,0.1)]"
                  : "border-white/10 bg-white/[0.02] text-slate-400 hover:border-white/20 hover:bg-white/[0.04]"
              }`}
            >
              {researchDepth === d.value && (
                <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(99,102,241,0.6)]" />
              )}
              <span className="text-sm font-semibold">{d.label}</span>
              <span className="text-[11px] text-slate-500 mt-1">{d.desc}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Max Sources */}
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Maximum Sources
        </label>
        <div className="flex items-center gap-4">
          <input
            type="range"
            min="1"
            max="20"
            value={maxSources}
            onChange={(e) => setMaxSources(Number(e.target.value))}
            disabled={loading}
            className="flex-1 h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer accent-indigo-500 disabled:opacity-50 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-indigo-500 [&::-webkit-slider-thumb]:shadow-[0_0_10px_rgba(99,102,241,0.5)] [&::-webkit-slider-thumb]:cursor-pointer"
          />
          <span className="w-10 text-center text-sm font-mono font-semibold text-indigo-400 bg-white/[0.03] border border-white/10 rounded-lg py-1">
            {maxSources}
          </span>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm">
          <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
          </svg>
          {error}
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={loading || topic.trim().length < 3}
        className="w-full py-3.5 px-6 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-[0_0_25px_rgba(99,102,241,0.25)] hover:shadow-[0_0_30px_rgba(99,102,241,0.4)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <div className="w-4 h-4 rounded-full border-2 border-white/20 border-t-white animate-spin" />
            Researching...
          </>
        ) : (
          <>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
            Start Research
          </>
        )}
      </button>
    </form>
  );
}
