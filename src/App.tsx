import { useState } from "react";
import Landing from "./components/Landing";
import Dashboard from "./components/Dashboard";
import QuizTaking from "./components/QuizTaking";
import Navbar from "./components/Navbar";
import AuthPage from "./components/AuthPage";
import StudentDashboard from "./components/StudentDashboard";

export type View = "landing" | "login" | "signup" | "dashboard" | "quiz" | "student-dashboard";
export type Role = "teacher" | "student" | null;

export default function App() {
  const [view, setView] = useState<View>("landing");
  const [activeTab, setActiveTab] = useState("upload");
  const [role, setRole] = useState<Role>(null);

  const showNav = view === "dashboard" || view === "student-dashboard" || view === "quiz";

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      {showNav && (
        <Navbar
          view={view}
          setView={setView}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          role={role}
          setRole={setRole}
        />
      )}
      {view === "landing" && <Landing setView={setView} />}
      {(view === "login" || view === "signup") && (
        <AuthPage
          mode={view}
          setView={setView}
          setRole={setRole}
        />
      )}
      {view === "dashboard" && role === "teacher" && (
        <Dashboard activeTab={activeTab} setActiveTab={setActiveTab} setView={setView} />
      )}
      {view === "student-dashboard" && role === "student" && (
        <StudentDashboard setView={setView} />
      )}
      {view === "quiz" && <QuizTaking setView={setView} role={role} />}
    </div>
  );
}
