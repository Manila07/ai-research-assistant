/**
 * ResearchProgress.jsx
 * Animated multi-step research progress indicator
 */

export default function ResearchProgress({ loading, step = 0 }) {
  if (!loading) return null;

  const steps = [
    "Generating search queries",
    "Searching web sources",
    "Analyzing sources",
    "Generating research report",
  ];

  return (
    <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-5 h-5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
        <p className="text-sm font-medium text-indigo-400">Researching your topic...</p>
      </div>
      <div className="space-y-2">
        {steps.map((s, i) => (
          <div key={i} className="flex items-center gap-2 text-xs">
            <span className={`w-1.5 h-1.5 rounded-full ${i <= step ? "bg-indigo-400" : "bg-white/20"}`} />
            <span className={i <= step ? "text-slate-300" : "text-slate-600"}>{s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
