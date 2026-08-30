/**
 * SourceCard.jsx
 * Premium research source card with credibility indicator
 */

export default function SourceCard({ source }) {
  if (!source) return null;

  const {
    citation_number,
    title = "Untitled Source",
    url,
    snippet = "No description available",
    source_type,
    credibility,
  } = source;

  const credibilityConfig = {
    high: { label: "High", color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" },
    medium: { label: "Medium", color: "text-amber-400 bg-amber-500/10 border-amber-500/20" },
    low: { label: "Low", color: "text-rose-400 bg-rose-500/10 border-rose-500/20" },
  };

  const c = credibility ? credibilityConfig[credibility.toLowerCase()] : null;

  return (
    <div className="group relative rounded-xl border border-white/5 bg-white/[0.02] hover:border-white/10 hover:bg-white/[0.04] transition-all duration-300 p-4">
      <div className="flex items-start gap-3">
        {/* Citation Number */}
        {citation_number != null && (
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 shrink-0">
            <span className="text-xs font-bold text-indigo-400">[{citation_number}]</span>
          </div>
        )}

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Title */}
          <div className="flex items-start justify-between gap-2 mb-1.5">
            {url ? (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-white hover:text-indigo-400 transition-colors line-clamp-2"
              >
                {title}
              </a>
            ) : (
              <span className="text-sm font-semibold text-white line-clamp-2">{title}</span>
            )}
          </div>

          {/* Meta Row */}
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            {source_type && (
              <span className="inline-flex items-center px-2 py-0.5 text-[10px] font-medium text-slate-400 bg-white/[0.05] border border-white/10 rounded-md capitalize">
                {source_type}
              </span>
            )}
            {c && (
              <span className={`inline-flex items-center px-2 py-0.5 text-[10px] font-medium rounded-md border ${c.color}`}>
                {c.label} credibility
              </span>
            )}
          </div>

          {/* Snippet */}
          <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
            {snippet}
          </p>

          {/* View Link */}
          {url && (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 mt-2 text-[11px] font-medium text-indigo-400 hover:text-indigo-300 transition-colors"
            >
              View Source
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
              </svg>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
