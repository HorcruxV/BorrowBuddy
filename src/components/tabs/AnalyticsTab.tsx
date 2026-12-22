const topicData = [
  { topic: "ATP Synthesis", correct: 82, total: 100 },
  { topic: "Glycolysis", correct: 58, total: 100 },
  { topic: "Krebs Cycle", correct: 64, total: 100 },
  { topic: "Oxidative Phosphorylation", correct: 51, total: 100 },
  { topic: "Enzyme Kinetics", correct: 76, total: 100 },
  { topic: "Photosynthesis", correct: 88, total: 100 },
];

const bloomData = [
  { level: "Remember", avg: 91 },
  { level: "Understand", avg: 83 },
  { level: "Apply", avg: 74 },
  { level: "Analyze", avg: 61 },
  { level: "Evaluate", avg: 55 },
  { level: "Create", avg: 48 },
];

const weeklyActivity = [
  { day: "Mon", quizzes: 14 },
  { day: "Tue", quizzes: 22 },
  { day: "Wed", quizzes: 18 },
  { day: "Thu", quizzes: 31 },
  { day: "Fri", quizzes: 27 },
  { day: "Sat", quizzes: 9 },
  { day: "Sun", quizzes: 5 },
];

const maxActivity = Math.max(...weeklyActivity.map((d) => d.quizzes));

function scoreColor(s: number) {
  if (s >= 80) return "#00e5c3";
  if (s >= 65) return "#f7c948";
  return "#ff6b6b";
}

export default function AnalyticsTab() {
  return (
    <div className="space-y-6 animate-float-up">
      <div>
        <h1 className="text-2xl font-semibold mb-1" style={{ fontFamily: "Fraunces, serif" }}>
          Assessment Analytics
        </h1>
        <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
          Class performance across topics, Bloom's taxonomy levels, and time.
        </p>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Questions Generated", value: "247", sub: "+32 this week", color: "var(--primary)" },
          { label: "Avg. Class Score", value: "79%", sub: "+4% vs last week", color: "#00e5c3" },
          { label: "Quizzes Completed", value: "126", sub: "across 6 students", color: "#f7c948" },
          { label: "Safety Flags", value: "0", sub: "all content clear", color: "#00e5c3" },
        ].map((k) => (
          <div
            key={k.label}
            className="rounded-2xl p-4"
            style={{ background: "var(--card)", border: "1px solid var(--border)" }}
          >
            <div className="text-xs mb-2" style={{ color: "var(--muted-foreground)" }}>{k.label}</div>
            <div className="text-3xl font-semibold mb-1" style={{ color: k.color, fontFamily: "Fraunces, serif" }}>
              {k.value}
            </div>
            <div className="text-xs" style={{ color: "var(--muted-foreground)", fontFamily: "JetBrains Mono, monospace" }}>
              {k.sub}
            </div>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {/* Topic performance */}
        <div
          className="rounded-2xl p-5"
          style={{ background: "var(--card)", border: "1px solid var(--border)" }}
        >
          <h2 className="text-base font-semibold mb-4" style={{ fontFamily: "Fraunces, serif" }}>
            Performance by Topic
          </h2>
          <div className="space-y-3">
            {topicData.map((t) => {
              const pct = Math.round((t.correct / t.total) * 100);
              return (
                <div key={t.topic}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs" style={{ color: "var(--foreground)" }}>{t.topic}</span>
                    <span
                      className="text-xs font-semibold"
                      style={{ color: scoreColor(pct), fontFamily: "JetBrains Mono, monospace" }}
                    >
                      {pct}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full" style={{ background: "var(--secondary)" }}>
                    <div
                      className="h-2 rounded-full transition-all"
                      style={{
                        width: `${pct}%`,
                        background: `linear-gradient(90deg, ${scoreColor(pct)}, ${scoreColor(pct)}aa)`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bloom's performance */}
        <div
          className="rounded-2xl p-5"
          style={{ background: "var(--card)", border: "1px solid var(--border)" }}
        >
          <h2 className="text-base font-semibold mb-4" style={{ fontFamily: "Fraunces, serif" }}>
            Bloom's Taxonomy Performance
          </h2>
          <div className="space-y-3">
            {bloomData.map((b, i) => (
              <div key={b.level} className="flex items-center gap-3">
                <div className="text-xs w-20 shrink-0" style={{ color: "var(--muted-foreground)" }}>
                  {b.level}
                </div>
                <div className="flex-1 h-6 rounded-lg overflow-hidden relative" style={{ background: "var(--secondary)" }}>
                  <div
                    className="h-full rounded-lg transition-all flex items-center pl-2"
                    style={{
                      width: `${b.avg}%`,
                      background: `rgba(108,71,255,${0.3 + i * 0.05})`,
                    }}
                  />
                </div>
                <div
                  className="text-xs font-semibold w-8 text-right shrink-0"
                  style={{ color: scoreColor(b.avg), fontFamily: "JetBrains Mono, monospace" }}
                >
                  {b.avg}%
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs mt-4" style={{ color: "var(--muted-foreground)" }}>
            Higher-order thinking skills (Analyze, Evaluate, Create) show most room for growth.
          </p>
        </div>
      </div>

      {/* Weekly activity */}
      <div
        className="rounded-2xl p-5"
        style={{ background: "var(--card)", border: "1px solid var(--border)" }}
      >
        <h2 className="text-base font-semibold mb-5" style={{ fontFamily: "Fraunces, serif" }}>
          Quiz Activity This Week
        </h2>
        <div className="flex items-end gap-3" style={{ height: "120px" }}>
          {weeklyActivity.map((d) => (
            <div key={d.day} className="flex-1 flex flex-col items-center gap-2">
              <span
                className="text-xs font-semibold"
                style={{ color: "var(--muted-foreground)", fontFamily: "JetBrains Mono, monospace" }}
              >
                {d.quizzes}
              </span>
              <div className="w-full rounded-t-md transition-all" style={{
                height: `${(d.quizzes / maxActivity) * 80}px`,
                background: "linear-gradient(180deg, var(--primary), rgba(108,71,255,0.4))",
                minHeight: "4px",
              }} />
              <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>{d.day}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Content safety log */}
      <div
        className="rounded-2xl p-5"
        style={{ background: "var(--card)", border: "1px solid var(--border)" }}
      >
        <h2 className="text-base font-semibold mb-4" style={{ fontFamily: "Fraunces, serif" }}>
          Content Safety Log
        </h2>
        <div className="space-y-2">
          {[
            { time: "09:14 AM", file: "Chapter5_Biology.pdf", status: "clean", score: 100 },
            { time: "11:32 AM", file: "Lecture_Slide_Week3.png (OCR)", status: "clean", score: 99 },
            { time: "02:05 PM", file: "Student_Notes_Upload.txt", status: "clean", score: 100 },
            { time: "03:48 PM", file: "History_Module3.docx", status: "clean", score: 98 },
          ].map((log) => (
            <div
              key={log.time}
              className="flex items-center justify-between text-xs px-3 py-2.5 rounded-xl"
              style={{ background: "var(--secondary)" }}
            >
              <span style={{ color: "var(--muted-foreground)", fontFamily: "JetBrains Mono, monospace" }}>
                {log.time}
              </span>
              <span style={{ color: "var(--foreground)" }}>{log.file}</span>
              <div className="flex items-center gap-2">
                <span style={{ color: "var(--accent)" }}>✓ {log.status}</span>
                <span style={{ color: "var(--muted-foreground)", fontFamily: "JetBrains Mono, monospace" }}>
                  {log.score}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
