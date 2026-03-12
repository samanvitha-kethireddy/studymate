import { useState } from "react";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const DAY_KEYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];

const TIMES = [
  "08:00", "09:00", "09:55", "10:50", "11:45",
  "LUNCH",
  "13:20", "14:15", "15:10", "16:05"
];

const CUSTOM_COLORS = [
  "#e06b6b", "#9b6be0", "#6b9ee0", "#4ec9a0",
  "#e0b44a", "#e08855", "#d4f040", "#f07070",
  "#60a8d4", "#d4609a"
];

const REPEAT_LABELS = { weekly: "Weekly", daily: "Daily", once: "Once" };

const DEFAULT_EVENTS = {
  Mon: [
    { id: 1, title: "OS", startTime: "09:00", endTime: "09:55", color: "#e06b6b", repeat: "weekly" },
    { id: 2, title: "DBMS", startTime: "09:55", endTime: "10:50", color: "#9b6be0", repeat: "weekly" },
    { id: 3, title: "Java", startTime: "10:50", endTime: "11:45", color: "#6b9ee0", repeat: "weekly" },
    { id: 4, title: "FCS", startTime: "11:45", endTime: "12:40", color: "#e0b44a", repeat: "weekly" },
    { id: 5, title: "DBMS Lab", startTime: "13:20", endTime: "16:05", color: "#9b6be0", repeat: "weekly" },
  ],
  Tue: [
    { id: 6, title: "OS", startTime: "09:00", endTime: "09:55", color: "#e06b6b", repeat: "weekly" },
    { id: 7, title: "Eng Theatre Lab", startTime: "09:55", endTime: "12:40", color: "#e08855", repeat: "weekly" },
    { id: 8, title: "DBMS", startTime: "13:20", endTime: "14:15", color: "#9b6be0", repeat: "weekly" },
    { id: 9, title: "Comp Network", startTime: "14:15", endTime: "15:10", color: "#4ec9a0", repeat: "weekly" },
  ],
  Wed: [
    { id: 10, title: "FCS", startTime: "09:00", endTime: "09:55", color: "#e0b44a", repeat: "weekly" },
    { id: 11, title: "IP Lab", startTime: "09:55", endTime: "12:40", color: "#6b9ee0", repeat: "weekly" },
    { id: 12, title: "Comp Network", startTime: "13:20", endTime: "14:15", color: "#4ec9a0", repeat: "weekly" },
    { id: 13, title: "DBMS", startTime: "14:15", endTime: "15:10", color: "#9b6be0", repeat: "weekly" },
    { id: 14, title: "OS", startTime: "15:10", endTime: "16:05", color: "#e06b6b", repeat: "weekly" },
  ],
  Thu: [
    { id: 15, title: "Java Lab", startTime: "09:00", endTime: "12:40", color: "#6b9ee0", repeat: "weekly" },
    { id: 16, title: "TT", startTime: "13:20", endTime: "16:05", color: "#8a8a96", repeat: "weekly" },
  ],
  Fri: [
    { id: 17, title: "DBMS", startTime: "09:00", endTime: "09:55", color: "#9b6be0", repeat: "weekly" },
    { id: 18, title: "Java", startTime: "09:55", endTime: "10:50", color: "#6b9ee0", repeat: "weekly" },
    { id: 19, title: "OS", startTime: "10:50", endTime: "11:45", color: "#e06b6b", repeat: "weekly" },
    { id: 20, title: "Comp Network", startTime: "11:45", endTime: "12:40", color: "#4ec9a0", repeat: "weekly" },
    { id: 21, title: "FCS", startTime: "13:20", endTime: "14:15", color: "#e0b44a", repeat: "weekly" },
    { id: 22, title: "Java", startTime: "14:15", endTime: "15:10", color: "#6b9ee0", repeat: "weekly" },
  ],
};

const EMPTY_FORM = { title: "", day: "Monday", startTime: "09:00", endTime: "10:00", color: "#6b9ee0", repeat: "weekly" };
const todayIdx = Math.min(Math.max(new Date().getDay() - 1, 0), 4);

export default function Calendar() {
  const [events, setEvents] = useState(DEFAULT_EVENTS);
  const [modal, setModal] = useState(null); // null | { mode: 'add'|'edit', form, dayKey? }
  const [editingId, setEditingId] = useState(null);

  const openAdd = (day, time) => {
    const dayKey = DAY_KEYS[DAYS.indexOf(day)] || "Mon";
    setEditingId(null);
    setModal({
      mode: "add",
      form: { ...EMPTY_FORM, day, startTime: time !== "LUNCH" ? time : "13:00" },
      dayKey,
    });
  };

  const openEdit = (e, dayKey, ev) => {
    e.stopPropagation();
    setEditingId(ev.id);
    setModal({
      mode: "edit",
      form: { ...ev, day: DAYS[DAY_KEYS.indexOf(dayKey)] },
      dayKey,
    });
  };

  const handleForm = (field, value) => {
    setModal(prev => ({ ...prev, form: { ...prev.form, [field]: value } }));
  };

  const saveModal = () => {
    if (!modal.form.title.trim()) return;
    const dayKey = DAY_KEYS[DAYS.indexOf(modal.form.day)];

    if (modal.mode === "add") {
      const newEvent = { ...modal.form, id: Date.now() };
      setEvents(prev => ({ ...prev, [dayKey]: [...(prev[dayKey] || []), newEvent] }));
    } else {
      // Remove from old day, add to new day
      const oldDayKey = modal.dayKey;
      setEvents(prev => {
        const updated = { ...prev };
        updated[oldDayKey] = (updated[oldDayKey] || []).filter(e => e.id !== editingId);
        updated[dayKey] = [...(updated[dayKey] || []), { ...modal.form, id: editingId }];
        return updated;
      });
    }
    setModal(null);
    setEditingId(null);
  };

  const deleteEvent = (dayKey, id) => {
    setEvents(prev => ({ ...prev, [dayKey]: prev[dayKey].filter(e => e.id !== id) }));
    setModal(null);
  };

  const getEventsForSlot = (dayKey, time) =>
    (events[dayKey] || []).filter(e => e.startTime === time);

  return (
    <div>
      <div className="page-header page-header-row">
        <div>
          <div className="page-title">Timetable</div>
          <div className="page-sub">Click any cell to add · click an event to edit</div>
        </div>
        <button className="btn btn-primary" onClick={() => setModal({ mode: "add", form: EMPTY_FORM })}>
          + Add Class
        </button>
      </div>

      <div style={{ overflowX: "auto" }}>
        <div className="timetable-grid" style={{ minWidth: 680 }}>
          <div className="tt-header" style={{ border: "none", background: "none" }} />
          {DAYS.map((d, i) => (
            <div key={d} className={`tt-header ${i === todayIdx ? "tt-today" : ""}`}>
              <div>{d.slice(0, 3)}</div>
              {i === todayIdx && <div style={{ fontSize: 9, marginTop: 1 }}>TODAY</div>}
            </div>
          ))}

          {TIMES.map((time) => (
            <>
              <div key={time + "_t"} className="tt-time">
                {time === "LUNCH" ? "🍽" : time}
              </div>
              {DAYS.map((day, dayI) => {
                const dayKey = DAY_KEYS[dayI];
                if (time === "LUNCH") {
                  return <div key={dayKey} className="tt-lunch">lunch</div>;
                }
                const slotEvents = getEventsForSlot(dayKey, time);
                return (
                  <div
                    key={dayKey}
                    style={{ display: "flex", flexDirection: "column", gap: 2, minHeight: 36, cursor: "pointer" }}
                    onClick={() => slotEvents.length === 0 && openAdd(day, time)}
                  >
                    {slotEvents.length === 0 ? (
                      <div className="tt-empty tt-empty-hover" title="Click to add" />
                    ) : (
                      slotEvents.map(ev => (
                        <div
                          key={ev.id}
                          className="tt-cell"
                          style={{
                            background: ev.color + "22",
                            color: ev.color,
                            border: `1px solid ${ev.color}55`,
                            cursor: "pointer",
                          }}
                          onClick={(e) => openEdit(e, dayKey, ev)}
                        >
                          <div>
                            <div style={{ fontSize: 11, fontWeight: 500 }}>{ev.title}</div>
                            <div style={{ fontSize: 9, opacity: 0.7, fontFamily: "Geist Mono" }}>{ev.endTime} · {REPEAT_LABELS[ev.repeat]}</div>
                          </div>
                          <span style={{ fontSize: 10, opacity: 0.5 }}>✎</span>
                        </div>
                      ))
                    )}
                  </div>
                );
              })}
            </>
          ))}
        </div>
      </div>

      {/* Modal */}
      {modal && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">{modal.mode === "add" ? "Add Class" : "Edit Class"}</div>
              <button className="modal-close" onClick={() => setModal(null)}>✕</button>
            </div>

            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Subject Name</label>
                <input className="form-input" placeholder="e.g. Mathematics" value={modal.form.title} onChange={e => handleForm("title", e.target.value)} />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div className="form-group">
                  <label className="form-label">Day</label>
                  <select className="form-input" value={modal.form.day} onChange={e => handleForm("day", e.target.value)}>
                    {DAYS.map(d => <option key={d}>{d}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Repeat</label>
                  <select className="form-input" value={modal.form.repeat} onChange={e => handleForm("repeat", e.target.value)}>
                    <option value="weekly">Every week</option>
                    <option value="daily">Every day</option>
                    <option value="once">Once only</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Start Time</label>
                  <input className="form-input" type="time" value={modal.form.startTime} onChange={e => handleForm("startTime", e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">End Time</label>
                  <input className="form-input" type="time" value={modal.form.endTime} onChange={e => handleForm("endTime", e.target.value)} />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Color</label>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", paddingTop: 4 }}>
                  {CUSTOM_COLORS.map(c => (
                    <div
                      key={c}
                      onClick={() => handleForm("color", c)}
                      style={{
                        width: 24, height: 24, borderRadius: "50%", background: c,
                        cursor: "pointer",
                        border: modal.form.color === c ? "2px solid white" : "2px solid transparent",
                        transition: "all 0.1s", transform: modal.form.color === c ? "scale(1.2)" : "scale(1)"
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="modal-footer">
              {modal.mode === "edit" && (
                <button className="btn btn-danger" onClick={() => deleteEvent(modal.dayKey, editingId)}>
                  Delete
                </button>
              )}
              <div style={{ display: "flex", gap: 8, marginLeft: "auto" }}>
                <button className="btn btn-ghost" onClick={() => setModal(null)}>Cancel</button>
                <button className="btn btn-primary" onClick={saveModal}>
                  {modal.mode === "add" ? "Add Class" : "Save Changes"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}