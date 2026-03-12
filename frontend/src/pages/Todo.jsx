import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";

const PRIORITIES = [
  { id: "high", label: "High", color: "#e06b6b" },
  { id: "medium", label: "Medium", color: "#e0b44a" },
  { id: "low", label: "Low", color: "#4ec9a0" },
];

const SUBJECTS = ["os", "dbms", "java", "cn", "fcs", "eng", "other"];

export default function Todo() {
  const { token } = useAuth();
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");
  const [form, setForm] = useState({ text: "", priority: "medium", dueDate: "", subject: "other" });
  const [showForm, setShowForm] = useState(false);

  const headers = { "Content-Type": "application/json", Authorization: `Bearer ${token}` };

  useEffect(() => { fetchTodos(); }, []);

  const fetchTodos = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/todos", { headers });
      const data = await res.json();
      if (Array.isArray(data)) setTodos(data);
    } catch {}
  };

  const addTodo = async () => {
    if (!form.text.trim()) return;
    const res = await fetch("http://localhost:5000/api/todos", {
      method: "POST", headers,
      body: JSON.stringify(form),
    });
    const created = await res.json();
    setTodos([created, ...todos]);
    setForm({ text: "", priority: "medium", dueDate: "", subject: "other" });
    setShowForm(false);
  };

  const toggle = async (id) => {
    const res = await fetch(`http://localhost:5000/api/todos/${id}/toggle`, { method: "PUT", headers });
    const updated = await res.json();
    setTodos(todos.map(t => t._id === id ? updated : t));
  };

  const deleteTodo = async (id) => {
    await fetch(`http://localhost:5000/api/todos/${id}`, { method: "DELETE", headers });
    setTodos(todos.filter(t => t._id !== id));
  };

  const filtered = filter === "all" ? todos
    : filter === "done" ? todos.filter(t => t.completed)
    : filter === "active" ? todos.filter(t => !t.completed)
    : todos.filter(t => t.priority === filter);

  const done = todos.filter(t => t.completed).length;
  const progress = todos.length > 0 ? Math.round((done / todos.length) * 100) : 0;

  const isOverdue = (dueDate) => dueDate && new Date(dueDate) < new Date() ;

  return (
    <div>
      <div className="page-header page-header-row">
        <div>
          <div className="page-title">To-Do</div>
          <div className="page-sub">{done} of {todos.length} tasks complete</div>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? "Cancel" : "+ Add Task"}
        </button>
      </div>

      {/* Progress bar */}
      {todos.length > 0 && (
        <div style={{ marginBottom: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: 12, color: "var(--text2)", fontFamily: "Geist Mono" }}>
            <span>Progress</span>
            <span>{progress}%</span>
          </div>
          <div style={{ height: 4, background: "var(--bg3)", borderRadius: 2, overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${progress}%`, background: "var(--accent)", borderRadius: 2, transition: "width 0.4s ease" }} />
          </div>
        </div>
      )}

      {/* Add form */}
      {showForm && (
        <div className="card" style={{ marginBottom: 16 }}>
          <div className="card-title">New Task</div>
          <div className="form-group" style={{ marginBottom: 12 }}>
            <input
              className="form-input"
              placeholder="What needs to be done?"
              value={form.text}
              onChange={e => setForm({ ...form, text: e.target.value })}
              onKeyDown={e => e.key === "Enter" && addTodo()}
              autoFocus
            />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 12 }}>
            <div className="form-group">
              <label className="form-label">Priority</label>
              <select className="form-input" value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })}>
                {PRIORITIES.map(p => <option key={p.id} value={p.id}>{p.label}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Subject</label>
              <select className="form-input" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })}>
                {SUBJECTS.map(s => <option key={s} value={s}>{s.toUpperCase()}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Due Date</label>
              <input className="form-input" type="date" value={form.dueDate} onChange={e => setForm({ ...form, dueDate: e.target.value })} />
            </div>
          </div>
          <button className="btn btn-primary" onClick={addTodo}>Add Task</button>
        </div>
      )}

      {/* Filter tabs */}
      <div style={{ display: "flex", gap: 6, marginBottom: 16, flexWrap: "wrap" }}>
        {[
          { id: "all", label: `All (${todos.length})` },
          { id: "active", label: `Active (${todos.filter(t => !t.completed).length})` },
          { id: "done", label: `Done (${done})` },
          { id: "high", label: "🔴 High" },
          { id: "medium", label: "🟡 Medium" },
          { id: "low", label: "🟢 Low" },
        ].map(f => (
          <button
            key={f.id}
            className="btn"
            style={{
              fontSize: 12, padding: "5px 12px",
              background: filter === f.id ? "var(--accent)" : "var(--bg2)",
              color: filter === f.id ? "#0a0a0b" : "var(--text2)",
              border: `1px solid ${filter === f.id ? "var(--accent)" : "var(--border)"}`,
            }}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Todo list */}
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {filtered.length === 0 && (
          <div className="card" style={{ textAlign: "center", color: "var(--text3)", fontSize: 13, padding: 32 }}>
            {filter === "all" ? "No tasks yet — add one above!" : "No tasks in this category"}
          </div>
        )}

        {filtered.map(todo => {
          const priority = PRIORITIES.find(p => p.id === todo.priority);
          const overdue = isOverdue(todo.dueDate) && !todo.completed;

          return (
            <div
              key={todo._id}
              className="card"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "12px 16px",
                opacity: todo.completed ? 0.5 : 1,
                transition: "opacity 0.2s",
                borderLeft: `3px solid ${priority?.color || "var(--border)"}`,
              }}
            >
              {/* Checkbox */}
              <div
                onClick={() => toggle(todo._id)}
                style={{
                  width: 18, height: 18, borderRadius: 4,
                  border: `2px solid ${todo.completed ? "var(--accent)" : "var(--border2)"}`,
                  background: todo.completed ? "var(--accent)" : "none",
                  cursor: "pointer", display: "grid", placeItems: "center",
                  flexShrink: 0, transition: "all 0.15s",
                }}
              >
                {todo.completed && <span style={{ fontSize: 10, color: "#0a0a0b", fontWeight: 700 }}>✓</span>}
              </div>

              {/* Text */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{
                  fontSize: 14,
                  fontWeight: 500,
                  textDecoration: todo.completed ? "line-through" : "none",
                  color: todo.completed ? "var(--text3)" : "var(--text)"
                }}>
                  {todo.text}
                </div>
                <div style={{ display: "flex", gap: 8, marginTop: 3, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 10, fontFamily: "Geist Mono", color: priority?.color, background: priority?.color + "22", padding: "1px 5px", borderRadius: 3 }}>
                    {priority?.label}
                  </span>
                  <span style={{ fontSize: 10, fontFamily: "Geist Mono", color: "var(--text3)" }}>
                    {todo.subject?.toUpperCase()}
                  </span>
                  {todo.dueDate && (
                    <span style={{ fontSize: 10, fontFamily: "Geist Mono", color: overdue ? "var(--os)" : "var(--text3)" }}>
                      {overdue ? "⚠ Overdue · " : "Due · "}
                      {new Date(todo.dueDate).toLocaleDateString()}
                    </span>
                  )}
                </div>
              </div>

              {/* Delete */}
              <button
                className="btn btn-danger"
                style={{ fontSize: 11, padding: "4px 8px", flexShrink: 0 }}
                onClick={() => deleteTodo(todo._id)}
              >✕</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}