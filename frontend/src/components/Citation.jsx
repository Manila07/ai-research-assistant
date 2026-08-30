/**
 * Citation.jsx
 * Premium numbered citation reference
 */

export default function Citation({ number, source }) {
  if (!source) return null;

  const {
    title = "Untitled Source",
    url,
    snippet,
    source_type,
    credibility,
  } = source;

  const credibilityColor = {
    high: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    medium: "text-amber-400 bg-amber-500/10 border-amber-500/20",
    low: "text-rose-400 bg-rose-500/10 border-rose-500/20",
  };

  return (
    <div className="flex gap-3 p-3 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all group">
      {/* Citation number */}
      <div className="flex items-start justify-center flex-shrink-0">
        <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 text-[11px] font-bold text-indigo-400">
          {number}
        </span>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        {url ? (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-white hover:text-indigo-400 transition-colors line-clamp-1"
          >
            {title}
          </a>
        ) : (
          <span className="text-sm font-medium text-white line-clamp-1">{title}</span>
        )}

        {/* Meta badges */}
        <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
          {source_type && (
            <span className="px-1.5 py-0.5 rounded text-[10px] font-medium border border-white/10 bg-white/5 text-slate-400">
              {source_type}
            </span>
          )}
          {credibility && (
            <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium border ${credibilityColor[credibility] || "text-slate-400 bg-white/5 border-white/10"}`}>
              {credibility}
            </span>
          )}
        </div>

        {snippet && (
          <p className="mt-1.5 text-xs text-slate-500 line-clamp-2 leading-relaxed">{snippet}</p>
        )}
      </div>
    </div>
  );
}
