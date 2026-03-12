import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Auth() {
  const { login } = useAuth();
  const [isSignup, setIsSignup] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    setError("");
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:5000/api/auth/${isSignup ? "signup" : "login"}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      login(data.user, data.token);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  return (
    <div className="login-page">
      <div className="login-left">
        <div className="login-tagline">
          Your notes.<br />Your schedule.<br />One place.
        </div>
        <div className="login-sub">
          StudyMate keeps your academic life organized — notes by subject, your weekly timetable, all in one clean workspace.
        </div>
      </div>

      <div className="login-right">
        <div className="login-form">
          <div className="login-title">{isSignup ? "Create account" : "Welcome back"}</div>
          <div className="login-subtitle">{isSignup ? "Join StudyMate today" : "Sign in to your workspace"}</div>

          {isSignup && (
            <div className="form-group" style={{ marginBottom: 14 }}>
              <label className="form-label">Full Name</label>
              <input className="form-input" name="name" placeholder="Your name" onChange={handle} />
            </div>
          )}

          <div className="form-group" style={{ marginBottom: 14 }}>
            <label className="form-label">Email</label>
            <input className="form-input" name="email" placeholder="you@email.com" onChange={handle} />
          </div>

          <div className="form-group" style={{ marginBottom: 14 }}>
            <label className="form-label">Password</label>
            <input className="form-input" name="password" type="password" placeholder="••••••••" onChange={handle} onKeyDown={(e) => e.key === "Enter" && submit()} />
          </div>

          {error && <div style={{ color: "var(--os)", fontSize: 12, marginBottom: 10 }}>{error}</div>}

          <button className="btn btn-primary btn-full" onClick={submit} disabled={loading}>
            {loading ? "Please wait..." : isSignup ? "Create account →" : "Sign in →"}
          </button>

          <div className="login-note">
            {isSignup ? "Already have an account? " : "Don't have an account? "}
            <span onClick={() => setIsSignup(!isSignup)}>
              {isSignup ? "Sign in" : "Sign up"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}