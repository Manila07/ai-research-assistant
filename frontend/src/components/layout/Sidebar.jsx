const navItems = [
  { icon: "📊", label: "Dashboard" },
  { icon: "🔍", label: "Research" },
  { icon: "📄", label: "Documents" },
  { icon: "💬", label: "Ask PDF" },
  { icon: "📑", label: "Reports" },
  { icon: "🕐", label: "History" },
  { icon: "⚙️", label: "Settings" },
];

export default function Sidebar({ active, onNavigate, backendOnline }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">🧠</div>
        <div className="sidebar-logo-text">AI Research</div>
      </div>
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <div
            key={item.label}
            className={`nav-item ${active === item.label ? "active" : ""}`}
            onClick={() => onNavigate(item.label)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </div>
        ))}
      </nav>
      <div className="sidebar-footer">
        <div className="backend-status">
          <span className={`status-dot ${backendOnline ? "online" : ""}`} />
          <span>{backendOnline ? "Backend online" : "Backend offline"}</span>
        </div>
      </div>
    </aside>
  );
}
