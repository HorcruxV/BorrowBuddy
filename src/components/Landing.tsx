import { View } from "../App";

const features = [
  {
    icon: "📄",
    title: "Multimodal Input",
    desc: "Upload PDFs, DOCX files, images, or paste raw text. OCR extracts content from scanned documents and slides automatically.",
  },
  {
    icon: "🧠",
    title: "LLM-Powered Generation",
    desc: "GPT-4-class models craft MCQs, True/False, short answer, and fill-in-the-blank questions grounded in your source material.",
  },
  {
    icon: "✅",
    title: "Self-Verification",
    desc: "Every question is validated against the original source — factual accuracy, distractors, and difficulty levels are cross-checked before delivery.",
  },
  {
    icon: "👩‍🏫",
    title: "Teacher Approval Module",
    desc: "Educators review, edit, accept, or reject AI-generated questions before they reach students. Full audit trail included.",
  },
  {
    icon: "📊",
    title: "Adaptive Assessment",
    desc: "Student responses feed back into the system. Subsequent quizzes target gaps, adjust difficulty, and surface weak areas.",
  },
  {
    icon: "🛡️",
    title: "Safety & Content Guard",
    desc: "Multi-layer detection flags harmful, biased, or inappropriate content before questions are served or approved.",
  },
];

const stats = [
  { value: "94%", label: "Question accuracy rate" },
  { value: "3×", label: "Faster quiz creation" },
  { value: "12+", label: "Question formats" },
  { value: "99.8%", label: "Safety detection" },
];

const steps = [
  { num: "01", title: "Upload Content", desc: "Drop in a PDF chapter, lecture slides, or paste your notes. Images are processed through OCR." },
  { num: "02", title: "Configure & Generate", desc: "Set question type, count, difficulty, and bloom's taxonomy level. The AI generates a full quiz in seconds." },
  { num: "03", title: "Teacher Reviews", desc: "Educators approve, tweak, or reject each question. Approved sets are released to students." },
  { num: "04", title: "Assess & Adapt", desc: "Students take quizzes. Performance analytics guide the next quiz's personalization." },
];

interface LandingProps {
  setView: (v: View) => void;
}

export default function Landing({ setView }: LandingProps) {
  return (
    <div className="mesh-bg min-h-screen">
      {/* Nav */}
      <nav className="flex items-center justify-between px-8 py-5 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center font-bold text-white text-sm"
            style={{ background: "var(--primary)" }}
          >
            Q
          </div>
          <span style={{ fontFamily: "Fraunces, serif", fontSize: "1.1rem", fontWeight: 600 }}>
            QForge <span className="gradient-text">AI</span>
          </span>
        </div>
        <div className="hidden md:flex items-center gap-6">
          <a href="#features" className="text-sm transition-colors hover:opacity-80" style={{ color: "var(--muted-foreground)" }}>Features</a>
          <a href="#how" className="text-sm transition-colors hover:opacity-80" style={{ color: "var(--muted-foreground)" }}>How It Works</a>
          <a href="#stats" className="text-sm transition-colors hover:opacity-80" style={{ color: "var(--muted-foreground)" }}>Results</a>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setView("login")}
            className="px-4 py-2 rounded-lg text-sm font-medium transition-all hover:opacity-80"
            style={{ color: "var(--muted-foreground)", border: "1px solid var(--border)" }}
          >
            Sign In
          </button>
          <button
            onClick={() => setView("signup")}
            className="px-4 py-2 rounded-lg text-sm font-semibold transition-all hover:opacity-90"
            style={{ background: "var(--primary)", color: "white" }}
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-8 pt-20 pb-28 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-8 mono"
            style={{
              background: "rgba(108,71,255,0.15)",
              color: "var(--accent)",
              border: "1px solid rgba(108,71,255,0.3)",
              fontFamily: "JetBrains Mono, monospace",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "var(--accent)" }} />
            Multimodal · LLM · NLP · OCR
          </div>

          <h1
            className="text-5xl md:text-6xl font-semibold leading-tight mb-6"
            style={{ fontFamily: "Fraunces, serif", lineHeight: 1.1 }}
          >
            Quiz creation,{" "}
            <em className="not-italic gradient-text">forged</em>{" "}
            by AI
          </h1>

          <p className="text-base leading-relaxed mb-10" style={{ color: "var(--muted-foreground)", maxWidth: "38ch" }}>
            Upload any educational content — text, PDFs, images — and QForge AI generates verified, adaptive quiz questions in seconds. Trusted by educators, guided by intelligence.
          </p>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setView("signup")}
              className="px-6 py-3 rounded-xl font-semibold text-sm transition-all glow-primary hover:opacity-90"
              style={{ background: "var(--primary)", color: "white" }}
            >
              Start Generating →
            </button>
            <button
              onClick={() => setView("login")}
              className="px-6 py-3 rounded-xl font-semibold text-sm transition-all hover:opacity-80"
              style={{
                background: "transparent",
                color: "var(--foreground)",
                border: "1px solid var(--border)",
              }}
            >
              Sign In
            </button>
          </div>
        </div>

        {/* Hero visual */}
        <div className="relative hidden md:block">
          <div
            className="rounded-2xl p-6 relative overflow-hidden"
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
            }}
          >
            {/* Scan line effect */}
            <div
              className="absolute inset-x-0 h-0.5 opacity-30"
              style={{
                background: "linear-gradient(90deg, transparent, var(--accent), transparent)",
                animation: "scan-line 3s linear infinite",
                top: 0,
              }}
            />

            <div className="mb-4 flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#ff5f57" }} />
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#febc2e" }} />
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#28c840" }} />
              <span className="ml-2 text-xs mono" style={{ color: "var(--muted-foreground)", fontFamily: "JetBrains Mono, monospace" }}>
                qforge_engine.py
              </span>
            </div>

            <div className="space-y-3 text-sm" style={{ fontFamily: "JetBrains Mono, monospace" }}>
              <div style={{ color: "var(--muted-foreground)" }}>
                <span style={{ color: "#6c47ff" }}>from</span>{" "}
                <span style={{ color: "var(--accent)" }}>qforge</span>{" "}
                <span style={{ color: "#6c47ff" }}>import</span>{" "}
                <span style={{ color: "var(--foreground)" }}>QuizEngine</span>
              </div>
              <div style={{ color: "var(--muted-foreground)" }}>
                <br />
                engine = QuizEngine(
              </div>
              <div className="pl-4" style={{ color: "var(--foreground)" }}>
                <span style={{ color: "var(--muted-foreground)" }}>source=</span>
                <span style={{ color: "#f7c948" }}>"chapter_5.pdf"</span><span style={{ color: "var(--muted-foreground)" }}>,</span>
              </div>
              <div className="pl-4" style={{ color: "var(--foreground)" }}>
                <span style={{ color: "var(--muted-foreground)" }}>types=</span>
                <span style={{ color: "#f7c948" }}>["MCQ", "TF", "short"]</span><span style={{ color: "var(--muted-foreground)" }}>,</span>
              </div>
              <div className="pl-4" style={{ color: "var(--foreground)" }}>
                <span style={{ color: "var(--muted-foreground)" }}>count=</span>
                <span style={{ color: "#00e5c3" }}>20</span><span style={{ color: "var(--muted-foreground)" }}>,</span>
              </div>
              <div className="pl-4" style={{ color: "var(--foreground)" }}>
                <span style={{ color: "var(--muted-foreground)" }}>difficulty=</span>
                <span style={{ color: "#f7c948" }}>"adaptive"</span>
              </div>
              <div style={{ color: "var(--muted-foreground)" }}>)</div>
              <div style={{ color: "var(--muted-foreground)" }}>
                <br />
                quiz = engine.<span style={{ color: "var(--accent)" }}>generate</span>()
              </div>
              <div style={{ color: "var(--muted-foreground)" }}>
                quiz.<span style={{ color: "var(--accent)" }}>verify</span>()
                <span className="inline-block ml-2 text-xs px-2 py-0.5 rounded" style={{ background: "rgba(0,229,195,0.15)", color: "var(--accent)" }}>
                  ✓ 20/20 verified
                </span>
              </div>
            </div>

            {/* Generated question preview */}
            <div
              className="mt-5 p-4 rounded-xl"
              style={{ background: "rgba(108,71,255,0.08)", border: "1px solid rgba(108,71,255,0.2)" }}
            >
              <p className="text-xs mb-2" style={{ color: "var(--muted-foreground)", fontFamily: "JetBrains Mono, monospace" }}>
                Q#1 · MCQ · Medium
              </p>
              <p className="text-sm font-medium mb-3" style={{ color: "var(--foreground)" }}>
                Which organelle is responsible for ATP synthesis during aerobic respiration?
              </p>
              <div className="space-y-1.5">
                {["A. Ribosome", "B. Mitochondria ✓", "C. Nucleus", "D. Golgi apparatus"].map((opt, i) => (
                  <div
                    key={i}
                    className="text-xs px-2 py-1.5 rounded-lg"
                    style={{
                      background: opt.includes("✓") ? "rgba(0,229,195,0.12)" : "rgba(26,37,64,0.5)",
                      color: opt.includes("✓") ? "var(--accent)" : "var(--muted-foreground)",
                      border: opt.includes("✓") ? "1px solid rgba(0,229,195,0.3)" : "none",
                    }}
                  >
                    {opt}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Floating badge */}
          <div
            className="absolute -bottom-4 -left-4 px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2"
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
            }}
          >
            <span style={{ color: "var(--accent)" }}>🛡️</span>
            <span style={{ color: "var(--foreground)" }}>Safety check passed</span>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section id="stats" className="border-y py-12" style={{ borderColor: "var(--border)" }}>
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-4xl font-semibold gradient-text mb-1" style={{ fontFamily: "Fraunces, serif" }}>
                {s.value}
              </div>
              <div className="text-xs" style={{ color: "var(--muted-foreground)" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-7xl mx-auto px-8 py-24">
        <div className="mb-14 max-w-lg">
          <p className="text-xs mono mb-3" style={{ color: "var(--accent)", fontFamily: "JetBrains Mono, monospace" }}>
            // capabilities
          </p>
          <h2 className="text-4xl font-semibold" style={{ fontFamily: "Fraunces, serif" }}>
            Everything an educator needs
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {features.map((f) => (
            <div
              key={f.title}
              className="p-6 rounded-2xl transition-all hover:border-opacity-80 group"
              style={{
                background: "var(--card)",
                border: "1px solid var(--border)",
              }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-xl mb-4"
                style={{ background: "rgba(108,71,255,0.12)" }}
              >
                {f.icon}
              </div>
              <h3 className="text-base font-semibold mb-2" style={{ fontFamily: "Fraunces, serif" }}>
                {f.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="max-w-7xl mx-auto px-8 py-20">
        <div className="mb-14 max-w-lg">
          <p className="text-xs mono mb-3" style={{ color: "var(--accent)", fontFamily: "JetBrains Mono, monospace" }}>
            // workflow
          </p>
          <h2 className="text-4xl font-semibold" style={{ fontFamily: "Fraunces, serif" }}>
            From content to quiz in four steps
          </h2>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <div key={s.num} className="relative">
              {i < steps.length - 1 && (
                <div
                  className="hidden md:block absolute top-6 left-full w-full h-px -translate-x-1/2 z-0"
                  style={{ background: "var(--border)" }}
                />
              )}
              <div className="relative z-10">
                <div
                  className="text-xs mono font-semibold mb-4"
                  style={{ color: "var(--primary)", fontFamily: "JetBrains Mono, monospace" }}
                >
                  {s.num}
                </div>
                <h3 className="text-base font-semibold mb-2" style={{ fontFamily: "Fraunces, serif" }}>
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-8 pb-24">
        <div
          className="rounded-3xl p-12 text-center relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg, rgba(108,71,255,0.2) 0%, rgba(0,229,195,0.08) 100%)",
            border: "1px solid rgba(108,71,255,0.3)",
          }}
        >
          <h2 className="text-4xl font-semibold mb-4" style={{ fontFamily: "Fraunces, serif" }}>
            Ready to forge your first quiz?
          </h2>
          <p className="text-base mb-8" style={{ color: "var(--muted-foreground)" }}>
            Upload any educational material and generate a verified quiz in under 30 seconds.
          </p>
          <button
            onClick={() => setView("signup")}
            className="px-8 py-3.5 rounded-xl font-semibold text-base transition-all hover:opacity-90 glow-primary"
            style={{ background: "var(--primary)", color: "white" }}
          >
            Get Started Free →
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-4" style={{ borderColor: "var(--border)", maxWidth: "calc(100vw)", margin: "0 auto" }}>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold text-white" style={{ background: "var(--primary)" }}>Q</div>
          <span className="text-sm font-medium" style={{ fontFamily: "Fraunces, serif" }}>QForge AI</span>
        </div>
        <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>
          © 2026 QForge AI · Multimodal Assessment Intelligence
        </p>
      </footer>
    </div>
  );
}
