import { useState } from "react";
import { View, Role } from "../App";

interface QuizTakingProps {
  setView: (v: View) => void;
  role: Role;
}

const quizQuestions = [
  {
    id: 1,
    type: "MCQ",
    text: "Which organelle is the primary site of ATP production through aerobic respiration?",
    options: ["Ribosome", "Mitochondria", "Nucleus", "Golgi apparatus"],
    answer: "Mitochondria",
    difficulty: "Medium",
  },
  {
    id: 2,
    type: "True/False",
    text: "Photosynthesis occurs in the chloroplasts of plant cells.",
    options: ["True", "False"],
    answer: "True",
    difficulty: "Easy",
  },
  {
    id: 3,
    type: "MCQ",
    text: "During cellular respiration, which stage produces the most ATP molecules per glucose molecule?",
    options: ["Glycolysis", "Pyruvate oxidation", "Krebs cycle", "Oxidative phosphorylation"],
    answer: "Oxidative phosphorylation",
    difficulty: "Hard",
  },
  {
    id: 4,
    type: "MCQ",
    text: "A mutation disrupts the proton gradient across the inner mitochondrial membrane. Which process would be most directly impacted?",
    options: ["Glycolysis", "DNA replication", "ATP synthase activity", "Lipid synthesis"],
    answer: "ATP synthase activity",
    difficulty: "Hard",
  },
  {
    id: 5,
    type: "True/False",
    text: "NADH and FADH2 are electron carriers produced during the Krebs cycle.",
    options: ["True", "False"],
    answer: "True",
    difficulty: "Medium",
  },
];

export default function QuizTaking({ setView, role }: QuizTakingProps) {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const q = quizQuestions[current];
  const selected = answers[q.id];
  const isLast = current === quizQuestions.length - 1;

  function selectAnswer(opt: string) {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [q.id]: opt }));
  }

  function next() {
    if (isLast) {
      setShowResult(true);
    } else {
      setSubmitted(false);
      setCurrent((c) => c + 1);
    }
  }

  const score = quizQuestions.filter((q) => answers[q.id] === q.answer).length;
  const pct = Math.round((score / quizQuestions.length) * 100);

  const backDestination: View = role === "teacher" ? "dashboard" : role === "student" ? "student-dashboard" : "landing";

  if (showResult) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <div
          className="max-w-md w-full rounded-3xl p-8 text-center"
          style={{ background: "var(--card)", border: "1px solid var(--border)" }}
        >
          <div className="text-6xl mb-4">
            {pct >= 80 ? "🎉" : pct >= 60 ? "📘" : "💪"}
          </div>
          <h2 className="text-3xl font-semibold mb-2" style={{ fontFamily: "Fraunces, serif" }}>
            Quiz Complete
          </h2>
          <div className="text-5xl font-bold my-6 gradient-text" style={{ fontFamily: "Fraunces, serif" }}>
            {pct}%
          </div>
          <p className="text-sm mb-2" style={{ color: "var(--muted-foreground)" }}>
            {score} of {quizQuestions.length} correct
          </p>
          <p className="text-sm mb-8" style={{ color: "var(--muted-foreground)" }}>
            {pct >= 80
              ? "Excellent work! You have mastered this material."
              : pct >= 60
              ? "Good effort — review the flagged topics for improvement."
              : "Your adaptive quiz will target your weak areas next time."}
          </p>

          <div className="space-y-2 mb-8 text-left">
            {quizQuestions.map((q, i) => {
              const correct = answers[q.id] === q.answer;
              return (
                <div
                  key={q.id}
                  className="flex items-start gap-3 p-3 rounded-xl text-sm"
                  style={{
                    background: correct ? "rgba(0,229,195,0.08)" : "rgba(255,107,107,0.08)",
                    border: `1px solid ${correct ? "rgba(0,229,195,0.2)" : "rgba(255,107,107,0.2)"}`,
                  }}
                >
                  <span style={{ color: correct ? "var(--accent)" : "#ff6b6b" }}>
                    {correct ? "✓" : "✗"}
                  </span>
                  <span style={{ color: "var(--muted-foreground)", fontSize: "12px" }}>
                    Q{i + 1}: {correct ? "Correct" : `Answer: ${q.answer}`}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => {
                setAnswers({});
                setCurrent(0);
                setSubmitted(false);
                setShowResult(false);
              }}
              className="flex-1 py-3 rounded-xl text-sm font-semibold transition-all hover:opacity-80"
              style={{ background: "var(--secondary)", color: "var(--foreground)" }}
            >
              Retry
            </button>
            <button
              onClick={() => setView(backDestination)}
              className="flex-1 py-3 rounded-xl text-sm font-semibold transition-all hover:opacity-80"
              style={{ background: "var(--primary)", color: "white" }}
            >
              {role === "teacher" ? "Back to Dashboard" : "Back to My Quizzes"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12">
      <div className="w-full max-w-2xl mb-6 flex items-center justify-between">
        <button
          onClick={() => setView(backDestination)}
          className="text-sm transition-all hover:opacity-60"
          style={{ color: "var(--muted-foreground)" }}
        >
          ← Exit Quiz
        </button>
        <div className="flex items-center gap-2">
          <span className="text-xs" style={{ color: "var(--muted-foreground)", fontFamily: "JetBrains Mono, monospace" }}>
            {current + 1} / {quizQuestions.length}
          </span>
          <span
            className="text-xs px-2 py-0.5 rounded-full"
            style={{
              background: q.difficulty === "Easy" ? "rgba(0,229,195,0.1)" : q.difficulty === "Medium" ? "rgba(247,201,72,0.1)" : "rgba(255,107,107,0.1)",
              color: q.difficulty === "Easy" ? "var(--accent)" : q.difficulty === "Medium" ? "#f7c948" : "#ff6b6b",
            }}
          >
            {q.difficulty}
          </span>
        </div>
      </div>

      <div className="w-full max-w-2xl mb-8">
        <div className="h-1 rounded-full" style={{ background: "var(--secondary)" }}>
          <div
            className="h-1 rounded-full transition-all"
            style={{
              width: `${((current + 1) / quizQuestions.length) * 100}%`,
              background: "linear-gradient(90deg, var(--primary), var(--accent))",
            }}
          />
        </div>
      </div>

      <div
        className="w-full max-w-2xl rounded-3xl p-8"
        style={{ background: "var(--card)", border: "1px solid var(--border)" }}
      >
        <div className="flex items-center gap-2 mb-6">
          <span className="text-xs px-2 py-0.5 rounded-lg" style={{ background: "rgba(108,71,255,0.2)", color: "#9b7bff" }}>
            {q.type}
          </span>
        </div>

        <h2 className="text-xl font-medium leading-snug mb-8" style={{ fontFamily: "Fraunces, serif", color: "var(--foreground)" }}>
          {q.text}
        </h2>

        <div className="space-y-3 mb-8">
          {q.options.map((opt) => {
            const isSelected = selected === opt;
            const isCorrect = opt === q.answer;
            const showCorrect = submitted && isCorrect;
            const showWrong = submitted && isSelected && !isCorrect;

            return (
              <button
                key={opt}
                onClick={() => selectAnswer(opt)}
                className="w-full text-left px-5 py-4 rounded-2xl text-sm font-medium transition-all"
                style={{
                  background: showCorrect
                    ? "rgba(0,229,195,0.12)"
                    : showWrong
                    ? "rgba(255,107,107,0.12)"
                    : isSelected
                    ? "rgba(108,71,255,0.15)"
                    : "var(--secondary)",
                  border: showCorrect
                    ? "1px solid rgba(0,229,195,0.4)"
                    : showWrong
                    ? "1px solid rgba(255,107,107,0.4)"
                    : isSelected
                    ? "1px solid rgba(108,71,255,0.4)"
                    : "1px solid transparent",
                  color: showCorrect
                    ? "var(--accent)"
                    : showWrong
                    ? "#ff6b6b"
                    : isSelected
                    ? "var(--primary)"
                    : "var(--foreground)",
                  cursor: submitted ? "default" : "pointer",
                }}
              >
                <span className="mr-3">
                  {showCorrect ? "✓" : showWrong ? "✗" : isSelected ? "●" : "○"}
                </span>
                {opt}
              </button>
            );
          })}
        </div>

        {submitted && (
          <div
            className="mb-6 p-4 rounded-xl text-sm"
            style={{
              background: selected === q.answer ? "rgba(0,229,195,0.06)" : "rgba(255,107,107,0.06)",
              border: `1px solid ${selected === q.answer ? "rgba(0,229,195,0.2)" : "rgba(255,107,107,0.2)"}`,
              color: selected === q.answer ? "var(--accent)" : "#ff9090",
            }}
          >
            {selected === q.answer
              ? "✓ Correct! Well done."
              : `✗ Incorrect. The correct answer is "${q.answer}".`}
          </div>
        )}

        <div className="flex justify-end">
          {!submitted ? (
            <button
              onClick={() => setSubmitted(true)}
              disabled={!selected}
              className="px-6 py-3 rounded-xl text-sm font-semibold transition-all disabled:opacity-40 hover:opacity-80"
              style={{ background: "var(--primary)", color: "white" }}
            >
              Submit Answer
            </button>
          ) : (
            <button
              onClick={next}
              className="px-6 py-3 rounded-xl text-sm font-semibold transition-all hover:opacity-80"
              style={{ background: "var(--primary)", color: "white" }}
            >
              {isLast ? "See Results →" : "Next Question →"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
