import { useAuth } from "../context/AuthContext";

const nav = [
  { id: "dashboard", icon: "⊞", label: "Dashboard" },
  { id: "notes", icon: "◈", label: "Notes" },
  { id: "calendar", icon: "◷", label: "Timetable" },
  { id: "todo", icon: "✓", label: "To-Do" },
];

export default function Sidebar({ page, setPage }) {
  const { user, logout } = useAuth();

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span className="logo-mark">S</span>
        <span className="logo-text">StudyMate</span>
      </div>

      <div className="sidebar-user">
        <div className="avatar">{user?.name?.[0]?.toUpperCase() || "S"}</div>
        <div>
          <div className="user-name">{user?.name || "Student"}</div>
          <div className="user-sub">your workspace</div>
        </div>
      </div>

      <nav className="sidebar-nav">
        {nav.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${page === item.id ? "active" : ""}`}
            onClick={() => setPage(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <button className="btn btn-ghost" style={{ width: "100%", fontSize: 12 }} onClick={logout}>
          Sign out
        </button>
      </div>
    </aside>
  );
}