import { View, Role } from "../App";

interface NavbarProps {
  view: View;
  setView: (v: View) => void;
  activeTab: string;
  setActiveTab: (t: string) => void;
  role: Role;
  setRole: (r: Role) => void;
}

const teacherTabs = [
  { id: "upload", label: "Upload" },
  { id: "questions", label: "Questions" },
  { id: "teacher", label: "Teacher Review" },
  { id: "students", label: "Students" },
  { id: "analytics", label: "Analytics" },
];

export default function Navbar({ view, setView, activeTab, setActiveTab, role, setRole }: NavbarProps) {
  function handleLogout() {
    setRole(null);
    setView("landing");
  }

  const initials = role === "teacher" ? "TC" : "ST";
  const roleLabel = role === "teacher" ? "Teacher" : "Student";

  return (
    <nav
      className="sticky top-0 z-50 flex items-center justify-between px-6 py-3"
      style={{
        background: "rgba(7,11,20,0.92)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      {/* Logo */}
      <button onClick={() => setView(role === "teacher" ? "dashboard" : "student-dashboard")} className="flex items-center gap-2">
        <div
          className="w-7 h-7 rounded-lg flex items-center justify-center text-sm font-bold text-white"
          style={{ background: "var(--primary)" }}
        >
          Q
        </div>
        <span className="font-semibold text-sm" style={{ fontFamily: "Fraunces, serif" }}>
          QForge <span className="gradient-text">AI</span>
        </span>
      </button>

      {/* Teacher tabs */}
      {view === "dashboard" && role === "teacher" && (
        <div className="hidden md:flex items-center gap-1">
          {teacherTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="px-3 py-1.5 rounded-md text-xs font-medium transition-all"
              style={{
                color: activeTab === tab.id ? "var(--primary-foreground)" : "var(--muted-foreground)",
                background: activeTab === tab.id ? "var(--primary)" : "transparent",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}

      {/* Student nav */}
      {view === "student-dashboard" && role === "student" && (
        <div className="hidden md:flex items-center gap-1">
          {["My Quizzes", "Results", "Progress"].map((label) => (
            <button
              key={label}
              className="px-3 py-1.5 rounded-md text-xs font-medium transition-all"
              style={{ color: "var(--muted-foreground)" }}
            >
              {label}
            </button>
          ))}
        </div>
      )}

      {/* Right side */}
      <div className="flex items-center gap-3">
        {role === "teacher" && view !== "quiz" && (
          <button
            onClick={() => setView("quiz")}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all hover:opacity-80"
            style={{ background: "var(--accent)", color: "var(--accent-foreground)" }}
          >
            <span>▶</span> Preview Quiz
          </button>
        )}
        {role === "student" && view !== "quiz" && (
          <button
            onClick={() => setView("quiz")}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all hover:opacity-80"
            style={{ background: "var(--primary)", color: "white" }}
          >
            <span>▶</span> Take Quiz
          </button>
        )}

        {/* Role badge */}
        <div
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg"
          style={{ background: "var(--secondary)", border: "1px solid var(--border)" }}
        >
          <div
            className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold"
            style={{
              background: role === "teacher" ? "rgba(108,71,255,0.25)" : "rgba(0,229,195,0.15)",
              color: role === "teacher" ? "var(--primary)" : "var(--accent)",
            }}
          >
            {initials[0]}
          </div>
          <span className="text-xs font-medium hidden sm:block" style={{ color: "var(--muted-foreground)" }}>
            {roleLabel}
          </span>
        </div>

        <button
          onClick={handleLogout}
          className="text-xs px-3 py-1.5 rounded-lg transition-all hover:opacity-80"
          style={{ color: "var(--muted-foreground)", border: "1px solid var(--border)" }}
        >
          Sign out
        </button>
      </div>
    </nav>
  );
}
