

export default function ChatMessage({ message }) {
  const { role = "assistant", content = "", sources = [] } = message;
  const isUser = role === "user";

  return (
    <div className={`flex items-start gap-3 ${isUser ? "flex-row-reverse" : ""}`}>
      {/* Avatar */}
      <div
        className={`flex items-center justify-center w-8 h-8 rounded-lg flex-shrink-0 shadow-lg ${
          isUser
            ? "bg-gradient-to-br from-slate-600 to-slate-700"
            : "bg-gradient-to-br from-indigo-500 to-purple-600 shadow-indigo-500/20"
        }`}
      >
        {isUser ? (
          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
          </svg>
        ) : (
          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
          </svg>
        )}
      </div>

      {/* Bubble */}
      <div className={`max-w-[80%] ${isUser ? "items-end" : "items-start"} flex flex-col gap-1`}>
        <div
          className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
            isUser
              ? "bg-indigo-600/90 text-white rounded-tr-md"
              : "border border-white/5 bg-white/[0.04] text-slate-200 rounded-tl-md"
          }`}
        >
          {content}
        </div>

        {/* Sources */}
        {!isUser && sources.length > 0 && (
          <div className="mt-2 space-y-1">
            <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wider px-1">Sources</p>
            <div className="flex flex-wrap gap-1.5">
              {sources.map((src, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium border border-white/10 bg-white/[0.03] text-slate-400"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500/60" />
                  {src.filename || src.title || `Source ${i + 1}`}
                  {src.page && <span className="text-slate-600">p.{src.page}</span>}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
