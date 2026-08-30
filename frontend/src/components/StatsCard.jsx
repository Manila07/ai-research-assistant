/**
 * StatsCard.jsx
 * Premium statistics card with gradient icon and hover effects
 */

export default function StatsCard({ label, value, icon, trend, color = "indigo" }) {
  const colors = {
    indigo: "from-indigo-500/20 to-purple-500/20 border-indigo-500/30 text-indigo-400",
    emerald: "from-emerald-500/20 to-teal-500/20 border-emerald-500/30 text-emerald-400",
    amber: "from-amber-500/20 to-orange-500/20 border-amber-500/30 text-amber-400",
    rose: "from-rose-500/20 to-pink-500/20 border-rose-500/30 text-rose-400",
    cyan: "from-cyan-500/20 to-blue-500/20 border-cyan-500/30 text-cyan-400",
  };

  return (
    <div className="group relative rounded-xl border border-white/5 bg-white/[0.02] backdrop-blur-sm p-5 transition-all duration-300 hover:border-white/10 hover:bg-white/[0.04]">
      <div className="flex items-start justify-between">
        <div className={`flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br ${colors[color]} border shadow-lg`}>
          {icon || (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5m.75-9l3-3 2.148 2.148A12.061 12.061 0 0116.5 7.605" />
            </svg>
          )}
        </div>
        {trend && (
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
            trend > 0 ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400"
          }`}>
            {trend > 0 ? "+" : ""}{trend}%
          </span>
        )}
      </div>
      <div className="mt-4">
        <p className="text-2xl font-bold text-white tracking-tight">{value}</p>
        <p className="text-sm text-slate-400 mt-1">{label}</p>
      </div>
    </div>
  );
}
