import { useState, useEffect, useRef } from "react";
import { useAuth } from "../context/AuthContext";

const SUBJECTS = [
  { id: "all", label: "All Notes", color: "var(--text2)" },
  { id: "os", label: "OS", color: "var(--os)" },
  { id: "dbms", label: "DBMS", color: "var(--dbms)" },
  { id: "java", label: "Java", color: "var(--java)" },
  { id: "cn", label: "Comp Network", color: "var(--cn)" },
  { id: "fcs", label: "FCS", color: "var(--fcs)" },
  { id: "eng", label: "Eng Theatre", color: "var(--eng)" },
  { id: "other", label: "Other", color: "var(--text2)" },
];

const FILE_ICONS = {
  "application/pdf": "📄",
  "image/jpeg": "🖼️",
  "image/png": "🖼️",
  "image/gif": "🖼️",
  "application/msword": "📝",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "📝",
  "application/vnd.ms-powerpoint": "📊",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation": "📊",
  "text/plain": "📃",
};

const formatSize = (bytes) => {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1048576) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / 1048576).toFixed(1) + " MB";
};

export default function Notes() {
  const { token } = useAuth();
  const [notes, setNotes] = useState([]);
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [saved, setSaved] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef();

  const headers = { "Content-Type": "application/json", Authorization: `Bearer ${token}` };
  const authHeaders = { Authorization: `Bearer ${token}` };

  useEffect(() => { fetchNotes(); }, []);

  const fetchNotes = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/notes", { headers });
      const data = await res.json();
      if (Array.isArray(data)) {
        setNotes(data);
        if (data.length > 0) selectNote(data[0]);
      }
    } catch {}
  };

  const selectNote = (note) => {
    setSelected(note);
    setTitle(note.title);
    setBody(note.body);
    setSaved(false);
  };

  const saveNote = async () => {
    if (!title) return;
    if (selected?._id) {
      const res = await fetch(`http://localhost:5000/api/notes/${selected._id}`, {
        method: "PUT", headers,
        body: JSON.stringify({ title, body }),
      });
      const updated = await res.json();
      setNotes(notes.map(n => n._id === updated._id ? updated : n));
      setSelected(updated);
    } else {
      const res = await fetch("http://localhost:5000/api/notes", {
        method: "POST", headers,
        body: JSON.stringify({ title, body, subject: filter === "all" ? "other" : filter }),
      });
      const created = await res.json();
      setNotes([created, ...notes]);
      setSelected(created);
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const deleteNote = async () => {
    if (!selected?._id) return;
    await fetch(`http://localhost:5000/api/notes/${selected._id}`, { method: "DELETE", headers });
    const remaining = notes.filter(n => n._id !== selected._id);
    setNotes(remaining);
    if (remaining.length > 0) selectNote(remaining[0]);
    else { setSelected(null); setTitle(""); setBody(""); }
  };

  const uploadFile = async (e) => {
    const file = e.target.files[0];
    if (!file || !selected?._id) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch(`http://localhost:5000/api/notes/${selected._id}/upload`, {
        method: "POST",
        headers: authHeaders,
        body: formData,
      });
      const updated = await res.json();
      setNotes(notes.map(n => n._id === updated._id ? updated : n));
      setSelected(updated);
    } catch {}
    setUploading(false);
    fileRef.current.value = "";
  };

  const deleteAttachment = async (attachmentId) => {
    if (!selected?._id) return;
    const res = await fetch(`http://localhost:5000/api/notes/${selected._id}/attachment/${attachmentId}`, {
      method: "DELETE", headers,
    });
    const updated = await res.json();
    setNotes(notes.map(n => n._id === updated._id ? updated : n));
    setSelected(updated);
  };

  const newNote = () => { setSelected(null); setTitle(""); setBody(""); setSaved(false); };
  const filtered = filter === "all" ? notes : notes.filter(n => n.subject === filter);

  return (
    <div>
      <div className="page-header">
        <div className="page-title">Notes</div>
        <div className="page-sub">Write, organize and attach files</div>
      </div>

      <div className="notes-layout">
        {/* Sidebar */}
        <div className="notes-sidebar">
          <div className="notes-sidebar-header">
            <span style={{ fontSize: 12, fontWeight: 500, color: "var(--text2)" }}>Subjects</span>
            <button className="btn btn-primary" style={{ padding: "4px 10px", fontSize: 11 }} onClick={newNote}>+ New</button>
          </div>
          <div className="subject-filter">
            {SUBJECTS.map(s => (
              <div key={s.id} className={`filter-item ${filter === s.id ? "active" : ""}`} onClick={() => setFilter(s.id)}>
                <div className="filter-dot" style={{ background: s.color }} />
                <span>{s.label}</span>
                <span className="filter-count">{s.id === "all" ? notes.length : notes.filter(n => n.subject === s.id).length}</span>
              </div>
            ))}
          </div>
          <div className="note-list" style={{ borderTop: "1px solid var(--border)" }}>
            {filtered.map(note => (
              <div
                key={note._id}
                style={{
                  padding: "10px 12px",
                  background: selected?._id === note._id ? "var(--bg3)" : "none",
                  borderBottom: "1px solid var(--border)",
                  cursor: "pointer",
                  display: "flex", gap: 8, alignItems: "flex-start",
                  transition: "background 0.1s"
                }}
                onClick={() => selectNote(note)}
              >
                <div><div className="note-mini-tag">{note.subject?.toUpperCase()}</div></div>
                <div style={{ minWidth: 0 }}>
                  <div className="note-mini-title" style={{ fontSize: 12 }}>{note.title}</div>
                  <div className="note-mini-date">
                    {new Date(note.updatedAt).toLocaleDateString()}
                    {note.attachments?.length > 0 && ` · 📎 ${note.attachments.length}`}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Editor */}
        <div className="notes-main">
          <div className="note-editor-header">
            <input className="note-title-input" placeholder="Note title..." value={title} onChange={e => setTitle(e.target.value)} />
            <button className="btn btn-danger" style={{ marginRight: 6, fontSize: 12, padding: "6px 10px" }} onClick={deleteNote}>Delete</button>
            <button className="btn btn-primary" style={{ minWidth: 70 }} onClick={saveNote}>
              {saved ? "Saved ✓" : "Save"}
            </button>
          </div>

          <textarea
            className="note-body-input"
            placeholder="Start writing..."
            value={body}
            onChange={e => { setBody(e.target.value); setSaved(false); }}
            style={{ flex: selected?.attachments?.length > 0 ? "0 0 auto" : 1, minHeight: 200 }}
          />

          {/* Attachments */}
          {selected?._id && (
            <div className="attachments-area">
              <div className="attachments-header">
                <span className="card-title" style={{ margin: 0 }}>Attachments</span>
                <input ref={fileRef} type="file" style={{ display: "none" }} onChange={uploadFile} />
                <button
                  className="btn btn-ghost"
                  style={{ fontSize: 11, padding: "4px 10px" }}
                  onClick={() => fileRef.current.click()}
                  disabled={uploading}
                >
                  {uploading ? "Uploading..." : "+ Upload File"}
                </button>
              </div>

              {selected.attachments?.length === 0 && (
                <div style={{ fontSize: 12, color: "var(--text3)", padding: "8px 0" }}>
                  No attachments yet — upload PDFs, images, docs
                </div>
              )}

              <div className="attachments-list">
                {selected.attachments?.map(att => (
                  <div key={att._id} className="attachment-item">
                    <span style={{ fontSize: 18 }}>{FILE_ICONS[att.mimetype] || "📎"}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 12, fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {att.originalname}
                      </div>
                      <div style={{ fontSize: 11, color: "var(--text3)", fontFamily: "Geist Mono" }}>
                        {formatSize(att.size)}
                      </div>
                    </div>
                    
                    <a  href={`http://localhost:5000${att.path}`}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-ghost"
                      style={{ fontSize: 11, padding: "3px 8px", textDecoration: "none" }}
                    >
                      Open
                    </a>
                    <button
                      className="btn btn-danger"
                      style={{ fontSize: 11, padding: "3px 8px" }}
                      onClick={() => deleteAttachment(att._id)}
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}