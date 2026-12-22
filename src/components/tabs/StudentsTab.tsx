import { View } from "../../App";

interface StudentsTabProps {
  setView: (v: View) => void;
}

const students = [
  { id: 1, name: "Amara Osei", avatar: "AO", score: 88, lastAttempt: "2026-09-12", quizzes: 5, trend: "up", weakTopics: ["Krebs cycle"] },
  { id: 2, name: "Lior Ben-David", avatar: "LB", score: 72, lastAttempt: "2026-09-13", quizzes: 4, trend: "up", weakTopics: ["Oxidative phosphorylation", "Enzymes"] },
  { id: 3, name: "Priya Menon", avatar: "PM", score: 95, lastAttempt: "2026-09-11", quizzes: 6, trend: "stable", weakTopics: [] },
  { id: 4, name: "Mateus Alves", avatar: "MA", score: 61, lastAttempt: "2026-09-13", quizzes: 3, trend: "down", weakTopics: ["Cellular respiration", "Glycolysis", "Bloom: Analyze"] },
  { id: 5, name: "Yuki Tanaka", avatar: "YT", score: 83, lastAttempt: "2026-09-10", quizzes: 5, trend: "up", weakTopics: ["True/False accuracy"] },
  { id: 6, name: "Fatima Al-Rashid", avatar: "FA", score: 77, lastAttempt: "2026-09-12", quizzes: 4, trend: "stable", weakTopics: ["Hard difficulty questions"] },
];

function trendIcon(t: string) {
  if (t === "up") return <span style={{ color: "#00e5c3" }}>↑</span>;
  if (t === "down") return <span style={{ color: "#ff6b6b" }}>↓</span>;
  return <span style={{ color: "#f7c948" }}>→</span>;
}

function scoreColor(s: number) {
  if (s >= 85) return "#00e5c3";
  if (s >= 70) return "#f7c948";
  return "#ff6b6b";
}

export default function StudentsTab({ setView }: StudentsTabProps) {
  const avg = Math.round(students.reduce((a, s) => a + s.score, 0) / students.length);

  return (
    <div className="space-y-6 animate-float-up">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold mb-1" style={{ fontFamily: "Fraunces, serif" }}>
            Student Performance
          </h1>
          <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
            Adaptive insights — subsequent quizzes auto-target each student's weak areas.
          </p>
        </div>

        <div className="flex gap-4">
          {[
            { label: "Class Average", value: `${avg}%`, color: scoreColor(avg) },
            { label: "Students", value: students.length, color: "var(--foreground)" },
            { label: "Quizzes Taken", value: students.reduce((a, s) => a + s.quizzes, 0), color: "var(--foreground)" },
          ].map((s) => (
            <div
              key={s.label}
              className="px-5 py-3 rounded-xl text-center"
              style={{ background: "var(--card)", border: "1px solid var(--border)" }}
            >
              <div className="text-2xl font-semibold" style={{ color: s.color as string, fontFamily: "Fraunces, serif" }}>
                {s.value}
              </div>
              <div className="text-xs" style={{ color: "var(--muted-foreground)" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {students.map((s) => (
          <div
            key={s.id}
            className="rounded-2xl p-4 flex items-center gap-4 transition-all hover:border-opacity-60"
            style={{ background: "var(--card)", border: "1px solid var(--border)" }}
          >
            {/* Avatar */}
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
              style={{ background: "rgba(108,71,255,0.2)", color: "var(--primary)" }}
            >
              {s.avatar}
            </div>

            {/* Name & info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>{s.name}</span>
                <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>
                  {trendIcon(s.trend)} {s.trend}
                </span>
              </div>
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-xs" style={{ color: "var(--muted-foreground)", fontFamily: "JetBrains Mono, monospace" }}>
                  {s.quizzes} quizzes · last {s.lastAttempt}
                </span>
                {s.weakTopics.length > 0 && (
                  <div className="flex gap-1 flex-wrap">
                    {s.weakTopics.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-1.5 py-0.5 rounded-md"
                        style={{ background: "rgba(255,107,107,0.1)", color: "#ff9090" }}
                      >
                        ⚠ {t}
                      </span>
                    ))}
                  </div>
                )}
                {s.weakTopics.length === 0 && (
                  <span className="text-xs px-1.5 py-0.5 rounded-md" style={{ background: "rgba(0,229,195,0.1)", color: "var(--accent)" }}>
                    ✓ No weak areas
                  </span>
                )}
              </div>
            </div>

            {/* Score bar */}
            <div className="flex items-center gap-3 shrink-0">
              <div className="w-24 hidden sm:block">
                <div className="h-1.5 rounded-full" style={{ background: "var(--secondary)" }}>
                  <div
                    className="h-1.5 rounded-full transition-all"
                    style={{ width: `${s.score}%`, background: scoreColor(s.score) }}
                  />
                </div>
              </div>
              <div
                className="text-sm font-bold w-10 text-right"
                style={{ color: scoreColor(s.score), fontFamily: "JetBrains Mono, monospace" }}
              >
                {s.score}%
              </div>
              <button
                onClick={() => setView("quiz")}
                className="text-xs px-3 py-1.5 rounded-lg transition-all hover:opacity-80"
                style={{ background: "rgba(108,71,255,0.15)", color: "#9b7bff" }}
              >
                Assign Quiz
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Adaptive note */}
      <div
        className="p-4 rounded-2xl"
        style={{ background: "rgba(108,71,255,0.08)", border: "1px solid rgba(108,71,255,0.2)" }}
      >
        <h3 className="text-sm font-semibold mb-1" style={{ color: "var(--primary)", fontFamily: "Fraunces, serif" }}>
          Adaptive Engine Active
        </h3>
        <p className="text-xs leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
          Next quiz for Mateus Alves will focus on Cellular Respiration and Glycolysis with Analyze-level questions.
          Priya Menon will receive a challenge set with Create/Evaluate-level questions at Hard difficulty.
        </p>
      </div>
    </div>
  );
}
