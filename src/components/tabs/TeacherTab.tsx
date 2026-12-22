import { useState } from "react";

const pendingQuestions = [
  {
    id: 1,
    type: "MCQ",
    text: "Which organelle is the primary site of ATP production through aerobic respiration?",
    options: ["Ribosome", "Mitochondria", "Nucleus", "Golgi apparatus"],
    answer: "Mitochondria",
    source: "Chapter 5, p. 142",
    difficulty: "Medium",
    bloom: "Understand",
    safetyScore: 99,
    confidence: 97,
  },
  {
    id: 3,
    type: "MCQ",
    text: "During cellular respiration, which stage produces the most ATP molecules per glucose molecule?",
    options: ["Glycolysis", "Pyruvate oxidation", "Krebs cycle", "Oxidative phosphorylation"],
    answer: "Oxidative phosphorylation",
    source: "Chapter 5, p. 156",
    difficulty: "Hard",
    bloom: "Analyze",
    safetyScore: 100,
    confidence: 94,
  },
  {
    id: 5,
    type: "MCQ",
    text: "A mutation disrupts the proton gradient across the inner mitochondrial membrane. Which process would be most directly impacted?",
    options: ["Glycolysis", "DNA replication", "ATP synthase activity", "Lipid synthesis"],
    answer: "ATP synthase activity",
    source: "Chapter 5, p. 161",
    difficulty: "Hard",
    bloom: "Evaluate",
    safetyScore: 100,
    confidence: 91,
  },
];

type Decision = "approved" | "rejected" | null;

export default function TeacherTab() {
  const [decisions, setDecisions] = useState<Record<number, Decision>>({});
  const [editingId, setEditingId] = useState<number | null>(null);
  const [edits, setEdits] = useState<Record<number, string>>({});
  const [feedback, setFeedback] = useState<Record<number, string>>({});

  function decide(id: number, d: Decision) {
    setDecisions((prev) => ({ ...prev, [id]: d }));
  }

  const approved = Object.values(decisions).filter((d) => d === "approved").length;
  const rejected = Object.values(decisions).filter((d) => d === "rejected").length;
  const pending = pendingQuestions.length - approved - rejected;

  return (
    <div className="space-y-6 animate-float-up">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold mb-1" style={{ fontFamily: "Fraunces, serif" }}>
            Teacher Review Queue
          </h1>
          <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
            Review AI-generated questions before releasing them to students.
          </p>
        </div>

        <div className="flex gap-4 text-center">
          {[
            { label: "Pending", value: pending, color: "#f7c948" },
            { label: "Approved", value: approved, color: "#00e5c3" },
            { label: "Rejected", value: rejected, color: "#ff6b6b" },
          ].map((s) => (
            <div
              key={s.label}
              className="px-5 py-3 rounded-xl"
              style={{ background: "var(--card)", border: "1px solid var(--border)" }}
            >
              <div className="text-2xl font-semibold" style={{ color: s.color, fontFamily: "Fraunces, serif" }}>
                {s.value}
              </div>
              <div className="text-xs" style={{ color: "var(--muted-foreground)" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {pendingQuestions.map((q) => {
          const decision = decisions[q.id];
          const isEditing = editingId === q.id;
          const questionText = edits[q.id] ?? q.text;

          return (
            <div
              key={q.id}
              className="rounded-2xl p-5 transition-all"
              style={{
                background: "var(--card)",
                border: `1px solid ${decision === "approved" ? "rgba(0,229,195,0.3)" : decision === "rejected" ? "rgba(255,107,107,0.3)" : "var(--border)"}`,
                opacity: decision ? 0.75 : 1,
              }}
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-3">
                    <span
                      className="text-xs px-2 py-0.5 rounded-lg"
                      style={{ background: "rgba(108,71,255,0.2)", color: "#9b7bff" }}
                    >
                      {q.type}
                    </span>
                    <span className="text-xs" style={{ color: "var(--muted-foreground)", fontFamily: "JetBrains Mono, monospace" }}>
                      {q.source}
                    </span>
                    <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>·</span>
                    <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>{q.difficulty}</span>
                    <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>·</span>
                    <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>{q.bloom}</span>
                  </div>

                  {isEditing ? (
                    <textarea
                      className="w-full text-sm p-3 rounded-xl outline-none resize-none leading-relaxed"
                      style={{
                        background: "var(--secondary)",
                        border: "1px solid var(--primary)",
                        color: "var(--foreground)",
                        height: "80px",
                      }}
                      value={questionText}
                      onChange={(e) => setEdits((prev) => ({ ...prev, [q.id]: e.target.value }))}
                    />
                  ) : (
                    <p className="text-sm leading-relaxed" style={{ color: "var(--foreground)" }}>
                      {questionText}
                    </p>
                  )}
                </div>

                {/* Quality indicators */}
                <div className="shrink-0 space-y-2 text-right">
                  <div>
                    <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>Safety</span>
                    <div className="text-sm font-semibold" style={{ color: "var(--accent)", fontFamily: "JetBrains Mono, monospace" }}>
                      {q.safetyScore}%
                    </div>
                  </div>
                  <div>
                    <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>Confidence</span>
                    <div className="text-sm font-semibold" style={{ color: "#9b7bff", fontFamily: "JetBrains Mono, monospace" }}>
                      {q.confidence}%
                    </div>
                  </div>
                </div>
              </div>

              {/* Options */}
              <div className="grid grid-cols-2 gap-2 mb-4">
                {q.options.map((opt) => (
                  <div
                    key={opt}
                    className="text-xs p-2 rounded-lg"
                    style={{
                      background: opt === q.answer ? "rgba(0,229,195,0.1)" : "var(--secondary)",
                      color: opt === q.answer ? "var(--accent)" : "var(--muted-foreground)",
                      border: opt === q.answer ? "1px solid rgba(0,229,195,0.25)" : "1px solid transparent",
                    }}
                  >
                    {opt === q.answer ? "✓ " : ""}{opt}
                  </div>
                ))}
              </div>

              {/* Feedback input */}
              <div className="mb-4">
                <input
                  placeholder="Add feedback or notes (optional)…"
                  className="w-full text-xs px-3 py-2 rounded-lg outline-none"
                  style={{
                    background: "var(--secondary)",
                    border: "1px solid var(--border)",
                    color: "var(--foreground)",
                  }}
                  value={feedback[q.id] ?? ""}
                  onChange={(e) => setFeedback((prev) => ({ ...prev, [q.id]: e.target.value }))}
                />
              </div>

              {/* Actions */}
              {decision ? (
                <div
                  className="flex items-center justify-between p-3 rounded-xl text-sm font-medium"
                  style={{
                    background: decision === "approved" ? "rgba(0,229,195,0.08)" : "rgba(255,107,107,0.08)",
                    color: decision === "approved" ? "var(--accent)" : "#ff6b6b",
                  }}
                >
                  <span>{decision === "approved" ? "✓ Approved — will be included in quiz" : "✗ Rejected — excluded from quiz"}</span>
                  <button
                    onClick={() => decide(q.id, null)}
                    className="text-xs underline opacity-60 hover:opacity-100"
                    style={{ color: "inherit" }}
                  >
                    Undo
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => decide(q.id, "approved")}
                    className="flex-1 py-2 rounded-xl text-sm font-semibold transition-all hover:opacity-80"
                    style={{ background: "rgba(0,229,195,0.15)", color: "var(--accent)", border: "1px solid rgba(0,229,195,0.3)" }}
                  >
                    ✓ Approve
                  </button>
                  <button
                    onClick={() => setEditingId(isEditing ? null : q.id)}
                    className="flex-1 py-2 rounded-xl text-sm font-semibold transition-all hover:opacity-80"
                    style={{
                      background: isEditing ? "rgba(108,71,255,0.2)" : "var(--secondary)",
                      color: isEditing ? "var(--primary)" : "var(--muted-foreground)",
                    }}
                  >
                    ✎ {isEditing ? "Done Editing" : "Edit"}
                  </button>
                  <button
                    onClick={() => decide(q.id, "rejected")}
                    className="flex-1 py-2 rounded-xl text-sm font-semibold transition-all hover:opacity-80"
                    style={{ background: "rgba(255,107,107,0.1)", color: "#ff6b6b", border: "1px solid rgba(255,107,107,0.2)" }}
                  >
                    ✗ Reject
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {approved + rejected === pendingQuestions.length && (
        <div
          className="p-5 rounded-2xl text-center"
          style={{ background: "rgba(0,229,195,0.08)", border: "1px solid rgba(0,229,195,0.25)" }}
        >
          <p className="text-sm font-semibold mb-1" style={{ color: "var(--accent)" }}>
            ✓ All questions reviewed!
          </p>
          <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>
            {approved} approved · {rejected} rejected · Quiz is ready to assign to students.
          </p>
        </div>
      )}
    </div>
  );
}
