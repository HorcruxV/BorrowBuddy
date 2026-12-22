import { View } from "../App";

interface StudentDashboardProps {
  setView: (v: View) => void;
}

const assignedQuizzes = [
  {
    id: 1,
    title: "Biology: Cell Respiration — Week 4",
    subject: "Biology",
    questions: 5,
    difficulty: "Mixed",
    dueDate: "2026-09-27",
    status: "pending",
    teacher: "Dr. Sarah Chen",
  },
  {
    id: 2,
    title: "Biology: Photosynthesis — Week 3",
    subject: "Biology",
    questions: 8,
    difficulty: "Medium",
    dueDate: "2026-09-20",
    status: "completed",
    score: 88,
    teacher: "Dr. Sarah Chen",
  },
  {
    id: 3,
    title: "Biology: Enzymes & Kinetics — Week 2",
    subject: "Biology",
    questions: 6,
    difficulty: "Hard",
    dueDate: "2026-09-13",
    status: "completed",
    score: 72,
    teacher: "Dr. Sarah Chen",
  },
];

const recentResults = [
  { quiz: "Photosynthesis — Week 3", score: 88, date: "2026-09-19", improvement: "+6%" },
  { quiz: "Enzymes & Kinetics — Week 2", score: 72, date: "2026-09-12", improvement: "+0%" },
  { quiz: "Cell Membrane — Week 1", score: 65, date: "2026-09-06", improvement: null },
];

function scoreColor(s: number) {
  if (s >= 85) return "#00e5c3";
  if (s >= 70) return "#f7c948";
  return "#ff6b6b";
}

export default function StudentDashboard({ setView }: StudentDashboardProps) {
  const avg = Math.round(recentResults.reduce((a, r) => a + r.score, 0) / recentResults.length);

  return (
    <div className="min-h-screen px-6 py-8 max-w-5xl mx-auto space-y-8 animate-float-up">

      {/* Welcome header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs mb-1" style={{ color: "var(--accent)", fontFamily: "JetBrains Mono, monospace" }}>
            // student dashboard
          </p>
          <h1 className="text-3xl font-semibold" style={{ fontFamily: "Fraunces, serif" }}>
            Good morning, Amara 👋
          </h1>
          <p className="text-sm mt-1" style={{ color: "var(--muted-foreground)" }}>
            You have 1 quiz pending. Your adaptive set is ready.
          </p>
        </div>

        <button
          onClick={() => setView("quiz")}
          className="px-6 py-3 rounded-xl text-sm font-semibold transition-all hover:opacity-90 glow-primary flex items-center gap-2 w-fit"
          style={{ background: "var(--primary)", color: "white" }}
        >
          <span>▶</span> Start Pending Quiz
        </button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Average Score", value: `${avg}%`, color: scoreColor(avg) },
          { label: "Quizzes Completed", value: "3", color: "var(--foreground)" },
          { label: "Questions Answered", value: "77", color: "var(--foreground)" },
          { label: "Streak", value: "4 days", color: "#f7c948" },
        ].map((s) => (
          <div
            key={s.label}
            className="rounded-2xl p-4"
            style={{ background: "var(--card)", border: "1px solid var(--border)" }}
          >
            <div className="text-xs mb-2" style={{ color: "var(--muted-foreground)" }}>{s.label}</div>
            <div className="text-2xl font-semibold" style={{ color: s.color, fontFamily: "Fraunces, serif" }}>
              {s.value}
            </div>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Assigned quizzes */}
        <div className="md:col-span-2 space-y-4">
          <h2 className="text-base font-semibold" style={{ fontFamily: "Fraunces, serif" }}>
            Assigned Quizzes
          </h2>

          <div className="space-y-3">
            {assignedQuizzes.map((q) => (
              <div
                key={q.id}
                className="rounded-2xl p-4 flex items-center gap-4 transition-all"
                style={{
                  background: "var(--card)",
                  border: `1px solid ${q.status === "pending" ? "rgba(108,71,255,0.3)" : "var(--border)"}`,
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0"
                  style={{ background: "rgba(108,71,255,0.1)" }}
                >
                  {q.status === "pending" ? "📝" : "✅"}
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium" style={{ color: "var(--foreground)" }}>{q.title}</p>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    <span className="text-xs" style={{ color: "var(--muted-foreground)", fontFamily: "JetBrains Mono, monospace" }}>
                      {q.questions} questions
                    </span>
                    <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>·</span>
                    <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>{q.difficulty}</span>
                    <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>·</span>
                    <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>
                      {q.status === "pending" ? `Due ${q.dueDate}` : `Completed ${q.dueDate}`}
                    </span>
                  </div>
                </div>

                {q.status === "pending" ? (
                  <button
                    onClick={() => setView("quiz")}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold shrink-0 transition-all hover:opacity-80"
                    style={{ background: "var(--primary)", color: "white" }}
                  >
                    Start
                  </button>
                ) : (
                  <div className="text-right shrink-0">
                    <div
                      className="text-lg font-bold"
                      style={{ color: scoreColor(q.score!), fontFamily: "JetBrains Mono, monospace" }}
                    >
                      {q.score}%
                    </div>
                    <div className="text-xs" style={{ color: "var(--muted-foreground)" }}>score</div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right sidebar */}
        <div className="space-y-4">
          {/* Progress chart */}
          <div
            className="rounded-2xl p-4"
            style={{ background: "var(--card)", border: "1px solid var(--border)" }}
          >
            <h3 className="text-sm font-semibold mb-4" style={{ fontFamily: "Fraunces, serif" }}>
              Score Progress
            </h3>
            <div className="flex items-end gap-2" style={{ height: "80px" }}>
              {recentResults.slice().reverse().map((r, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div
                    className="w-full rounded-t-md"
                    style={{
                      height: `${(r.score / 100) * 70}px`,
                      background: scoreColor(r.score),
                      opacity: 0.7 + i * 0.15,
                    }}
                  />
                  <span className="text-xs" style={{ color: "var(--muted-foreground)", fontFamily: "JetBrains Mono, monospace" }}>
                    {r.score}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-2 flex justify-between">
              {recentResults.slice().reverse().map((r, i) => (
                <span key={i} className="text-xs" style={{ color: "var(--muted-foreground)" }}>
                  Wk {i + 1}
                </span>
              ))}
            </div>
          </div>

          {/* Adaptive insight */}
          <div
            className="rounded-2xl p-4"
            style={{ background: "rgba(108,71,255,0.08)", border: "1px solid rgba(108,71,255,0.2)" }}
          >
            <p className="text-xs font-semibold mb-2" style={{ color: "var(--primary)", fontFamily: "Fraunces, serif" }}>
              Adaptive Engine
            </p>
            <p className="text-xs leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
              Your next quiz will focus on <strong style={{ color: "var(--foreground)" }}>Krebs Cycle</strong> and <strong style={{ color: "var(--foreground)" }}>Analyze-level</strong> questions based on your recent performance.
            </p>
          </div>

          {/* Weak topics */}
          <div
            className="rounded-2xl p-4"
            style={{ background: "var(--card)", border: "1px solid var(--border)" }}
          >
            <p className="text-xs font-semibold mb-3" style={{ fontFamily: "Fraunces, serif" }}>
              Topics to Review
            </p>
            <div className="space-y-2">
              {["Krebs Cycle", "Oxidative Phosphorylation"].map((t) => (
                <div
                  key={t}
                  className="flex items-center gap-2 text-xs px-2 py-1.5 rounded-lg"
                  style={{ background: "rgba(255,107,107,0.08)", color: "#ff9090" }}
                >
                  <span>⚠</span> {t}
                </div>
              ))}
              <div
                className="flex items-center gap-2 text-xs px-2 py-1.5 rounded-lg"
                style={{ background: "rgba(0,229,195,0.08)", color: "var(--accent)" }}
              >
                <span>✓</span> Photosynthesis (strong)
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
