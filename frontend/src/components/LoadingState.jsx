/**
 * LoadingState.jsx
 * Premium loading skeleton and spinner for AI Research Assistant
 */

export default function LoadingState({ type = "spinner", text = "Loading..." }) {
  if (type === "skeleton") {
    return (
      <div className="space-y-4 animate-pulse">
        <div className="h-4 bg-white/5 rounded-lg w-3/4" />
        <div className="h-4 bg-white/5 rounded-lg w-1/2" />
        <div className="h-4 bg-white/5 rounded-lg w-5/6" />
        <div className="h-32 bg-white/5 rounded-xl mt-6" />
      </div>
    );
  }

  if (type === "cards") {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="animate-pulse rounded-xl border border-white/5 bg-white/[0.02] p-6">
            <div className="h-10 w-10 bg-white/5 rounded-lg mb-4" />
            <div className="h-4 bg-white/5 rounded w-1/2 mb-3" />
            <div className="h-3 bg-white/5 rounded w-3/4" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-16 gap-4">
      <div className="relative">
        <div className="w-12 h-12 rounded-full border-2 border-white/10" />
        <div className="absolute inset-0 w-12 h-12 rounded-full border-2 border-transparent border-t-indigo-500 animate-spin" />
      </div>
      <p className="text-sm text-slate-400">{text}</p>
    </div>
  );
}
