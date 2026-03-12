import { useAuth } from "../context/AuthContext";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];

const DEFAULT_SCHEDULE = {
  Mon: [
    { time: "09:00–09:55", subject: "OS", type: "Lecture", color: "os" },
    { time: "09:55–10:50", subject: "DBMS", type: "Lecture", color: "dbms" },
    { time: "10:50–11:45", subject: "Java", type: "Lecture", color: "java" },
    { time: "11:45–12:40", subject: "FCS", type: "Lecture", color: "fcs" },
    { time: "13:20–16:05", subject: "DBMS Lab", type: "Lab", color: "dbms" },
  ],
  Tue: [
    { time: "09:00–09:55", subject: "OS", type: "Lecture", color: "os" },
    { time: "09:55–12:40", subject: "Eng Theatre Lab", type: "Lab", color: "eng" },
    { time: "13:20–14:15", subject: "DBMS", type: "Lecture", color: "dbms" },
    { time: "14:15–15:10", subject: "Comp Network", type: "Lecture", color: "cn" },
  ],
  Wed: [
    { time: "09:00–09:55", subject: "FCS", type: "Lecture", color: "fcs" },
    { time: "09:55–12:40", subject: "IP Lab", type: "Lab", color: "java" },
    { time: "13:20–14:15", subject: "Comp Network", type: "Lecture", color: "cn" },
    { time: "14:15–15:10", subject: "DBMS", type: "Lecture", color: "dbms" },
    { time: "15:10–16:05", subject: "OS", type: "Lecture", color: "os" },
  ],
  Thu: [
    { time: "09:00–12:40", subject: "Java Lab", type: "Lab", color: "java" },
    { time: "13:20–16:05", subject: "TT", type: "Other", color: "fcs" },
  ],
  Fri: [
    { time: "09:00–09:55", subject: "DBMS", type: "Lecture", color: "dbms" },
    { time: "09:55–10:50", subject: "Java", type: "Lecture", color: "java" },
    { time: "10:50–11:45", subject: "OS", type: "Lecture", color: "os" },
    { time: "11:45–12:40", subject: "Comp Network", type: "Lecture", color: "cn" },
    { time: "13:20–14:15", subject: "FCS", type: "Lecture", color: "fcs" },
    { time: "14:15–15:10", subject: "Java", type: "Lecture", color: "java" },
  ],
};

export default function Dashboard({ setPage }) {
  const { user } = useAuth();
  const now = new Date();
  const hour = now.getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const dayIdx = Math.min(Math.max(now.getDay() - 1, 0), 4);
  const dayKey = DAYS[dayIdx];
  const todaySchedule = DEFAULT_SCHEDULE[dayKey] || [];
  const dayName = now.toLocaleDateString("en-US", { weekday: "long" });
  const dateStr = now.toLocaleDateString("en-US", { month: "long", day: "numeric" });

  return (
    <div>
      <div className="page-header">
        <div className="page-title">{greeting}, {user?.name?.split(" ")[0]} ✦</div>
        <div className="page-sub">{dayName}, {dateStr}</div>
      </div>

      <div className="dashboard-grid">
        <div className="stat-cards">
          {[
            { value: String(todaySchedule.length), label: "Classes Today", color: "var(--accent)" },
            { value: "5", label: "Days a Week", color: "var(--accent2)" },
            { value: "∞", label: "Notes", color: "var(--accent3)" },
            { value: "1", label: "Workspace", color: "var(--cn)" },
          ].map((s) => (
            <div key={s.label} className="stat-card" style={{ "--accent-color": s.color }}>
              <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="card schedule-card">
          <div className="card-title">Today — {dayName}</div>
          {todaySchedule.length === 0 ? (
            <div style={{ color: "var(--text2)", fontSize: 13 }}>No classes today 🎉</div>
          ) : (
            todaySchedule.map((item, i) => (
              <div key={i} className="schedule-item">
                <div className="schedule-time">{item.time}</div>
                <div className={`schedule-dot bg-${item.color}`} />
                <div>
                  <div className="schedule-subject">{item.subject}</div>
                  <div className="schedule-type">{item.type}</div>
                </div>
              </div>
            ))
          )}
          <button className="btn btn-ghost" style={{ marginTop: 14, fontSize: 12, padding: "6px 12px" }} onClick={() => setPage("calendar")}>
            View full timetable →
          </button>
        </div>

        <div className="card notes-mini">
          <div className="card-title">Quick Actions</div>
          {[
            { icon: "◈", label: "New note", sub: "Start writing", action: () => setPage("notes") },
            { icon: "◷", label: "Edit timetable", sub: "Add or remove classes", action: () => setPage("calendar") },
          ].map((a, i) => (
            <div key={i} className="note-mini-item" onClick={a.action}>
              <div style={{ fontSize: 18, color: "var(--accent)", marginTop: 2 }}>{a.icon}</div>
              <div>
                <div className="note-mini-title">{a.label}</div>
                <div className="note-mini-date">{a.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}