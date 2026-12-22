import { useState } from "react";
import { View } from "../../App";

interface QuestionsTabProps {
  setView: (v: View) => void;
}

const questions = [
  {
    id: 1,
    type: "MCQ",
    difficulty: "Medium",
    bloom: "Understand",
    text: "Which organelle is the primary site of ATP production through aerobic respiration?",
    options: ["Ribosome", "Mitochondria", "Nucleus", "Golgi apparatus"],
    answer: "Mitochondria",
    source: "Chapter 5, p. 142",
    verified: true,
    status: "pending",
  },
  {
    id: 2,
    type: "True/False",
    difficulty: "Easy",
    bloom: "Remember",
    text: "Photosynthesis occurs in the chloroplasts of plant cells.",
    options: ["True", "False"],
    answer: "True",
    source: "Chapter 4, p. 118",
    verified: true,
    status: "approved",
  },
  {
    id: 3,
    type: "MCQ",
    difficulty: "Hard",
    bloom: "Analyze",
    text: "During cellular respiration, which stage produces the most ATP molecules per glucose molecule?",
    options: ["Glycolysis", "Pyruvate oxidation", "Krebs cycle", "Oxidative phosphorylation"],
    answer: "Oxidative phosphorylation",
    source: "Chapter 5, p. 156",
    verified: true,
    status: "pending",
  },
  {
    id: 4,
    type: "Short Answer",
    difficulty: "Medium",
    bloom: "Apply",
    text: "Explain why the enzyme-substrate relationship is often described using the 'lock and key' model.",
    options: [],
    answer: "The shape of an enzyme's active site matches its specific substrate like a lock and key, ensuring specificity.",
    source: "Chapter 6, p. 171",
    verified: true,
    status: "rejected",
  },
  {
    id: 5,
    type: "MCQ",
    difficulty: "Hard",
    bloom: "Evaluate",
    text: "A mutation disrupts the proton gradient across the inner mitochondrial membrane. Which process would be most directly impacted?",
    options: ["Glycolysis", "DNA replication", "ATP synthase activity", "Lipid synthesis"],
    answer: "ATP synthase activity",
    source: "Chapter 5, p. 161",
    verified: true,
    status: "pending",
  },
  {
    id: 6,
    type: "Fill in the Blank",
    difficulty: "Easy",
    bloom: "Remember",
    text: "The process by which cells break down glucose to release energy is called ___________.",
    options: [],
    answer: "Cellular respiration",
    source: "Chapter 5, p. 138",
    verified: true,
    status: "approved",
  },
];

const typeColors: Record<string, string> = {
  MCQ: "rgba(108,71,255,0.2)",
  "True/False": "rgba(0,229,195,0.15)",
  "Short Answer": "rgba(247,201,72,0.15)",
  "Fill in the Blank": "rgba(255,100,100,0.15)",
};
const typeTextColors: Record<string, string> = {
  MCQ: "#9b7bff",
  "True/False": "#00e5c3",
  "Short Answer": "#f7c948",
  "Fill in the Blank": "#ff8080",
};
const statusColors: Record<string, string> = {
  pending: "#f7c948",
  approved: "#00e5c3",
  rejected: "#ff6b6b",
};

export default function QuestionsTab({ setView }: QuestionsTabProps) {
  const [filter, setFilter] = useState("all");
  const [expanded, setExpanded] = useState<number | null>(null);

  const filtered = filter === "all" ? questions : questions.filter((q) => q.status === filter);

  return (
    <div className="space-y-6 animate-float-up">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold mb-1" style={{ fontFamily: "Fraunces, serif" }}>
            Generated Questions
          </h1>
          <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
            {questions.length} questions · {questions.filter((q) => q.verified).length} verified · Biology Chapter 5
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex gap-1 p-1 rounded-xl" style={{ background: "var(--secondary)" }}>
            {["all", "pending", "approved", "rejected"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className="px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all"
                style={{
                  background: filter === f ? "var(--card)" : "transparent",
                  color: filter === f ? "var(--foreground)" : "var(--muted-foreground)",
                }}
              >
                {f}
              </button>
            ))}
          </div>

          <button
            onClick={() => setView("quiz")}
            className="px-4 py-2 rounded-lg text-xs font-semibold transition-all hover:opacity-80"
            style={{ background: "var(--accent)", color: "var(--accent-foreground)" }}
          >
            ▶ Launch Quiz
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {filtered.map((q) => (
          <div
            key={q.id}
            className="rounded-2xl overflow-hidden transition-all cursor-pointer"
            style={{ background: "var(--card)", border: "1px solid var(--border)" }}
            onClick={() => setExpanded(expanded === q.id ? null : q.id)}
          >
            <div className="p-4 flex items-start gap-4">
              <div
                className="text-xs font-semibold px-2 py-1 rounded-lg shrink-0 mt-0.5"
                style={{ background: typeColors[q.type], color: typeTextColors[q.type] }}
              >
                {q.type}
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium leading-snug" style={{ color: "var(--foreground)" }}>
                  {q.text}
                </p>
                <div className="flex items-center gap-3 mt-2">
                  <span className="text-xs" style={{ color: "var(--muted-foreground)", fontFamily: "JetBrains Mono, monospace" }}>
                    {q.source}
                  </span>
                  <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>·</span>
                  <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>{q.difficulty}</span>
                  <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>·</span>
                  <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>{q.bloom}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {q.verified && (
                  <span className="text-xs px-1.5 py-0.5 rounded" style={{ background: "rgba(0,229,195,0.1)", color: "var(--accent)", fontFamily: "JetBrains Mono, monospace" }}>
                    ✓ verified
                  </span>
                )}
                <span
                  className="text-xs px-2 py-0.5 rounded-full capitalize"
                  style={{
                    background: `${statusColors[q.status]}20`,
                    color: statusColors[q.status],
                  }}
                >
                  {q.status}
                </span>
                <span style={{ color: "var(--muted-foreground)", fontSize: "10px" }}>
                  {expanded === q.id ? "▲" : "▼"}
                </span>
              </div>
            </div>

            {expanded === q.id && (
              <div
                className="px-4 pb-4 pt-0 border-t"
                style={{ borderColor: "var(--border)" }}
              >
                {q.options.length > 0 && (
                  <div className="mt-3 space-y-2">
                    {q.options.map((opt) => (
                      <div
                        key={opt}
                        className="flex items-center gap-3 p-2.5 rounded-xl text-sm"
                        style={{
                          background: opt === q.answer ? "rgba(0,229,195,0.1)" : "var(--secondary)",
                          color: opt === q.answer ? "var(--accent)" : "var(--muted-foreground)",
                          border: opt === q.answer ? "1px solid rgba(0,229,195,0.25)" : "1px solid transparent",
                        }}
                      >
                        <span>{opt === q.answer ? "✓" : "○"}</span>
                        <span>{opt}</span>
                      </div>
                    ))}
                  </div>
                )}
                {q.options.length === 0 && (
                  <div className="mt-3 p-3 rounded-xl text-sm" style={{ background: "rgba(0,229,195,0.08)", color: "var(--accent)" }}>
                    <strong>Model Answer:</strong> {q.answer}
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
