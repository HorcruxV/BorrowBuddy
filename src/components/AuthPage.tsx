import { useState } from "react";
import { View, Role } from "../App";

interface AuthPageProps {
  mode: "login" | "signup";
  setView: (v: View) => void;
  setRole: (r: Role) => void;
}

const teacherAccounts = [
  { email: "dr.chen@school.edu", password: "teacher123", name: "Dr. Sarah Chen" },
  { email: "mr.davis@school.edu", password: "teacher123", name: "Mr. James Davis" },
];

const studentAccounts = [
  { email: "amara@student.edu", password: "student123", name: "Amara Osei" },
  { email: "lior@student.edu", password: "student123", name: "Lior Ben-David" },
  { email: "priya@student.edu", password: "student123", name: "Priya Menon" },
];

export default function AuthPage({ mode, setView, setRole }: AuthPageProps) {
  const [selectedRole, setSelectedRole] = useState<"teacher" | "student">("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (mode === "signup") {
      if (!name.trim()) return setError("Please enter your full name.");
      if (password.length < 6) return setError("Password must be at least 6 characters.");
      if (password !== confirmPassword) return setError("Passwords do not match.");
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setRole(selectedRole);
        setView(selectedRole === "teacher" ? "dashboard" : "student-dashboard");
      }, 1200);
      return;
    }

    // Login
    const accounts = selectedRole === "teacher" ? teacherAccounts : studentAccounts;
    const match = accounts.find((a) => a.email === email && a.password === password);
    if (!match) {
      setError("Invalid credentials. Try teacher123 or student123 as password.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setRole(selectedRole);
      setView(selectedRole === "teacher" ? "dashboard" : "student-dashboard");
    }, 1000);
  }

  const isLogin = mode === "login";

  return (
    <div
      className="min-h-screen flex mesh-bg"
      style={{ background: "var(--background)" }}
    >
      {/* Left panel — branding */}
      <div
        className="hidden lg:flex flex-col justify-between w-2/5 p-12 relative overflow-hidden"
        style={{
          background: "linear-gradient(145deg, rgba(108,71,255,0.18) 0%, rgba(0,229,195,0.06) 100%)",
          borderRight: "1px solid var(--border)",
        }}
      >
        {/* Logo */}
        <button onClick={() => setView("landing")} className="flex items-center gap-2 group w-fit">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-white"
            style={{ background: "var(--primary)" }}
          >
            Q
          </div>
          <span className="font-semibold" style={{ fontFamily: "Fraunces, serif", fontSize: "1.1rem" }}>
            QForge <span className="gradient-text">AI</span>
          </span>
        </button>

        {/* Illustration / quote */}
        <div className="space-y-8">
          <blockquote>
            <p
              className="text-3xl font-semibold leading-snug mb-6"
              style={{ fontFamily: "Fraunces, serif", color: "var(--foreground)" }}
            >
              "Assessment is not just measuring learning — it is{" "}
              <em className="not-italic gradient-text">shaping</em> it."
            </p>
            <footer className="text-sm" style={{ color: "var(--muted-foreground)" }}>
              — QForge AI Manifesto
            </footer>
          </blockquote>

          {/* Floating feature cards */}
          <div className="space-y-3">
            {[
              { icon: "🧠", text: "LLM-generated, teacher-verified questions" },
              { icon: "📊", text: "Adaptive quizzes that respond to each student" },
              { icon: "🛡️", text: "Safety scanning on every piece of content" },
            ].map((f) => (
              <div
                key={f.text}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm"
                style={{
                  background: "rgba(13,21,37,0.6)",
                  border: "1px solid var(--border)",
                  color: "var(--muted-foreground)",
                }}
              >
                <span>{f.icon}</span>
                <span>{f.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>
          © 2026 QForge AI
        </p>

        {/* Decorative glow */}
        <div
          className="absolute -bottom-20 -right-20 w-64 h-64 rounded-full opacity-20"
          style={{ background: "radial-gradient(circle, var(--primary), transparent 70%)" }}
        />
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <button
            onClick={() => setView("landing")}
            className="flex items-center gap-2 mb-8 lg:hidden"
          >
            <div className="w-7 h-7 rounded-lg flex items-center justify-center font-bold text-white text-xs" style={{ background: "var(--primary)" }}>Q</div>
            <span style={{ fontFamily: "Fraunces, serif", fontWeight: 600 }}>QForge <span className="gradient-text">AI</span></span>
          </button>

          <div className="mb-8">
            <h1 className="text-3xl font-semibold mb-2" style={{ fontFamily: "Fraunces, serif" }}>
              {isLogin ? "Welcome back" : "Create your account"}
            </h1>
            <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
              {isLogin
                ? "Sign in to your QForge AI account."
                : "Start generating smarter quizzes today."}
            </p>
          </div>

          {/* Role selector */}
          <div
            className="flex gap-1 p-1 rounded-xl mb-6"
            style={{ background: "var(--secondary)" }}
          >
            {(["student", "teacher"] as const).map((r) => (
              <button
                key={r}
                onClick={() => { setSelectedRole(r); setError(""); setEmail(""); setPassword(""); }}
                className="flex-1 py-2.5 rounded-lg text-sm font-semibold capitalize flex items-center justify-center gap-2 transition-all"
                style={{
                  background: selectedRole === r ? "var(--card)" : "transparent",
                  color: selectedRole === r ? "var(--foreground)" : "var(--muted-foreground)",
                  border: selectedRole === r ? "1px solid var(--border)" : "1px solid transparent",
                  boxShadow: selectedRole === r ? "0 2px 8px rgba(0,0,0,0.3)" : "none",
                }}
              >
                <span>{r === "student" ? "🎓" : "👩‍🏫"}</span>
                {r === "student" ? "Student" : "Teacher"}
              </button>
            ))}
          </div>

          {/* Demo hint */}
          {isLogin && (
            <div
              className="mb-5 px-4 py-2.5 rounded-xl text-xs flex items-start gap-2"
              style={{ background: "rgba(108,71,255,0.08)", border: "1px solid rgba(108,71,255,0.2)" }}
            >
              <span style={{ color: "var(--primary)" }}>ℹ</span>
              <div style={{ color: "var(--muted-foreground)" }}>
                {selectedRole === "teacher" ? (
                  <span>Demo: <span style={{ color: "var(--foreground)", fontFamily: "JetBrains Mono, monospace" }}>dr.chen@school.edu</span> / <span style={{ color: "var(--foreground)", fontFamily: "JetBrains Mono, monospace" }}>teacher123</span></span>
                ) : (
                  <span>Demo: <span style={{ color: "var(--foreground)", fontFamily: "JetBrains Mono, monospace" }}>amara@student.edu</span> / <span style={{ color: "var(--foreground)", fontFamily: "JetBrains Mono, monospace" }}>student123</span></span>
                )}
              </div>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--muted-foreground)" }}>
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder={selectedRole === "teacher" ? "Dr. Sarah Chen" : "Amara Osei"}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                  style={{
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    color: "var(--foreground)",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "var(--primary)")}
                  onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--muted-foreground)" }}>
                Email Address
              </label>
              <input
                type="email"
                placeholder={selectedRole === "teacher" ? "teacher@school.edu" : "student@school.edu"}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                style={{
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                  color: "var(--foreground)",
                }}
                onFocus={(e) => (e.target.style.borderColor = "var(--primary)")}
                onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
              />
            </div>

            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--muted-foreground)" }}>
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-4 py-3 pr-10 rounded-xl text-sm outline-none transition-all"
                  style={{
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    color: "var(--foreground)",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "var(--primary)")}
                  onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {!isLogin && (
              <div>
                <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--muted-foreground)" }}>
                  Confirm Password
                </label>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                  style={{
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    color: "var(--foreground)",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "var(--primary)")}
                  onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
                />
              </div>
            )}

            {!isLogin && selectedRole === "teacher" && (
              <div>
                <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--muted-foreground)" }}>
                  Subject / Department <span style={{ color: "var(--muted-foreground)", fontWeight: 400 }}>(optional)</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Biology, Mathematics"
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                  style={{
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    color: "var(--foreground)",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "var(--primary)")}
                  onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
                />
              </div>
            )}

            {!isLogin && selectedRole === "student" && (
              <div>
                <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--muted-foreground)" }}>
                  Student ID <span style={{ color: "var(--muted-foreground)", fontWeight: 400 }}>(optional)</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. STU-2026-0042"
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                  style={{
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    color: "var(--foreground)",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "var(--primary)")}
                  onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
                />
              </div>
            )}

            {error && (
              <div
                className="px-4 py-3 rounded-xl text-xs"
                style={{ background: "rgba(255,107,107,0.1)", color: "#ff9090", border: "1px solid rgba(255,107,107,0.2)" }}
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl text-sm font-semibold transition-all disabled:opacity-60 flex items-center justify-center gap-2"
              style={{ background: "var(--primary)", color: "white", marginTop: "8px" }}
            >
              {loading ? (
                <>
                  <span className="animate-spin">⟳</span>
                  {isLogin ? "Signing in…" : "Creating account…"}
                </>
              ) : isLogin ? (
                `Sign in as ${selectedRole === "teacher" ? "Teacher" : "Student"} →`
              ) : (
                `Create ${selectedRole === "teacher" ? "Teacher" : "Student"} Account →`
              )}
            </button>
          </form>

          {/* Toggle mode */}
          <p className="mt-6 text-center text-sm" style={{ color: "var(--muted-foreground)" }}>
            {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
            <button
              onClick={() => {
                setView(isLogin ? "signup" : "login");
                setError("");
              }}
              className="font-semibold transition-all hover:opacity-80"
              style={{ color: "var(--primary)" }}
            >
              {isLogin ? "Sign up" : "Sign in"}
            </button>
          </p>

          <p className="mt-3 text-center text-xs" style={{ color: "var(--muted-foreground)" }}>
            <button onClick={() => setView("landing")} className="hover:underline">
              ← Back to home
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
