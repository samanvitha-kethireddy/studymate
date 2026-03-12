import { useState } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Sidebar from "./components/Sidebar";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import Notes from "./pages/Notes";
import Calendar from "./pages/Calendar";
import Todo from "./pages/Todo";
import "./index.css";

function AppInner() {
  const { user } = useAuth();
  const [page, setPage] = useState("dashboard");

  if (!user) return <Auth />;

  return (
    <div className="app-shell">
      <Sidebar page={page} setPage={setPage} />
      <main className="main-content">
        {page === "dashboard" && <Dashboard setPage={setPage} />}
        {page === "notes" && <Notes />}
        {page === "calendar" && <Calendar />}
        {page === "todo" && <Todo />}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppInner />
    </AuthProvider>
  );
}