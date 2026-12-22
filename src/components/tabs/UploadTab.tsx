import { useState } from "react";

interface UploadTabProps {
  setActiveTab: (t: string) => void;
}

const questionTypes = ["MCQ", "True/False", "Short Answer", "Fill in the Blank"];
const difficultyLevels = ["Easy", "Medium", "Hard", "Adaptive"];
const bloomsLevels = ["Remember", "Understand", "Apply", "Analyze", "Evaluate", "Create"];

export default function UploadTab({ setActiveTab }: UploadTabProps) {
  const [inputMode, setInputMode] = useState<"file" | "image" | "text">("file");
  const [textContent, setTextContent] = useState("");
  const [selectedTypes, setSelectedTypes] = useState<string[]>(["MCQ", "True/False"]);
  const [difficulty, setDifficulty] = useState("Medium");
  const [blooms, setBlooms] = useState("Understand");
  const [count, setCount] = useState(10);
  const [generating, setGenerating] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);

  function toggleType(t: string) {
    setSelectedTypes((prev) =>
      prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]
    );
  }

  function handleGenerate() {
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
      setActiveTab("questions");
    }, 2400);
  }

  return (
    <div className="grid md:grid-cols-5 gap-6 animate-float-up">
      {/* Left: Input panel */}
      <div className="md:col-span-3 space-y-5">
        <div>
          <h1 className="text-2xl font-semibold mb-1" style={{ fontFamily: "Fraunces, serif" }}>
            Upload Educational Content
          </h1>
          <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
            Provide your source material — QForge AI handles the rest.
          </p>
        </div>

        {/* Mode tabs */}
        <div
          className="flex gap-1 p-1 rounded-xl w-fit"
          style={{ background: "var(--secondary)" }}
        >
          {(["file", "image", "text"] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => setInputMode(mode)}
              className="px-4 py-2 rounded-lg text-xs font-medium capitalize transition-all"
              style={{
                background: inputMode === mode ? "var(--primary)" : "transparent",
                color: inputMode === mode ? "white" : "var(--muted-foreground)",
              }}
            >
              {mode === "file" ? "📄 Document" : mode === "image" ? "🖼️ Image / OCR" : "✏️ Paste Text"}
            </button>
          ))}
        </div>

        {/* Upload zone */}
        {inputMode === "file" && (
          <div
            className={`upload-zone rounded-2xl p-10 text-center cursor-pointer transition-all ${dragOver ? "opacity-80" : ""}`}
            style={{
              border: `2px dashed ${dragOver ? "var(--primary)" : "var(--border)"}`,
            }}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              const f = e.dataTransfer.files[0];
              if (f) setUploadedFile(f.name);
            }}
            onClick={() => {
              const mock = ["Chapter5_Biology.pdf", "Lecture_Notes_Physics.docx", "History_Module3.pdf"];
              setUploadedFile(mock[Math.floor(Math.random() * mock.length)]);
            }}
          >
            {uploadedFile ? (
              <div>
                <div className="text-3xl mb-2">📄</div>
                <p className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>{uploadedFile}</p>
                <p className="text-xs mt-1" style={{ color: "var(--accent)" }}>Ready to process</p>
                <button
                  className="mt-3 text-xs underline"
                  style={{ color: "var(--muted-foreground)" }}
                  onClick={(e) => { e.stopPropagation(); setUploadedFile(null); }}
                >
                  Remove
                </button>
              </div>
            ) : (
              <div>
                <div className="text-4xl mb-3">⬆️</div>
                <p className="text-sm font-semibold mb-1">Drop your file here</p>
                <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>
                  Supports PDF, DOCX, TXT · max 50 MB
                </p>
              </div>
            )}
          </div>
        )}

        {inputMode === "image" && (
          <div
            className="upload-zone rounded-2xl p-10 text-center cursor-pointer"
            style={{ border: "2px dashed var(--border)" }}
            onClick={() => setUploadedFile("lecture_slide_ocr.png")}
          >
            {uploadedFile ? (
              <div>
                <div className="text-3xl mb-2">🖼️</div>
                <p className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>{uploadedFile}</p>
                <p className="text-xs mt-1" style={{ color: "var(--accent)" }}>OCR extraction complete · 847 words detected</p>
              </div>
            ) : (
              <div>
                <div className="text-4xl mb-3">🖼️</div>
                <p className="text-sm font-semibold mb-1">Upload image for OCR</p>
                <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>
                  PNG, JPG, TIFF — scanned pages, whiteboards, slides
                </p>
              </div>
            )}
          </div>
        )}

        {inputMode === "text" && (
          <textarea
            className="w-full rounded-2xl p-5 text-sm resize-none leading-relaxed outline-none transition-all"
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              color: "var(--foreground)",
              height: "220px",
            }}
            placeholder="Paste your educational content here — lecture notes, textbook excerpts, study guides..."
            value={textContent}
            onChange={(e) => setTextContent(e.target.value)}
            onFocus={(e) => (e.target.style.borderColor = "var(--primary)")}
            onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
          />
        )}

        {/* Safety notice */}
        <div
          className="flex items-start gap-3 p-3 rounded-xl text-xs"
          style={{ background: "rgba(0,229,195,0.06)", border: "1px solid rgba(0,229,195,0.15)" }}
        >
          <span>🛡️</span>
          <p style={{ color: "var(--muted-foreground)" }}>
            All content is scanned for harmful or inappropriate material before question generation begins.
          </p>
        </div>
      </div>

      {/* Right: Config panel */}
      <div
        className="md:col-span-2 rounded-2xl p-5 space-y-5"
        style={{ background: "var(--card)", border: "1px solid var(--border)" }}
      >
        <h2 className="text-base font-semibold" style={{ fontFamily: "Fraunces, serif" }}>
          Generation Settings
        </h2>

        {/* Question types */}
        <div>
          <label className="text-xs font-medium mb-2 block" style={{ color: "var(--muted-foreground)" }}>
            Question Types
          </label>
          <div className="flex flex-wrap gap-2">
            {questionTypes.map((t) => (
              <button
                key={t}
                onClick={() => toggleType(t)}
                className="px-2.5 py-1 rounded-lg text-xs font-medium transition-all"
                style={{
                  background: selectedTypes.includes(t) ? "rgba(108,71,255,0.2)" : "var(--secondary)",
                  color: selectedTypes.includes(t) ? "var(--primary)" : "var(--muted-foreground)",
                  border: selectedTypes.includes(t) ? "1px solid rgba(108,71,255,0.4)" : "1px solid transparent",
                }}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Count */}
        <div>
          <label className="text-xs font-medium mb-2 flex justify-between" style={{ color: "var(--muted-foreground)" }}>
            <span>Number of Questions</span>
            <span style={{ color: "var(--accent)", fontFamily: "JetBrains Mono, monospace" }}>{count}</span>
          </label>
          <input
            type="range"
            min={5}
            max={50}
            step={5}
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            className="w-full accent-violet-500"
            style={{ accentColor: "var(--primary)" }}
          />
          <div className="flex justify-between text-xs mt-1" style={{ color: "var(--muted-foreground)" }}>
            <span>5</span><span>50</span>
          </div>
        </div>

        {/* Difficulty */}
        <div>
          <label className="text-xs font-medium mb-2 block" style={{ color: "var(--muted-foreground)" }}>
            Difficulty Level
          </label>
          <div className="grid grid-cols-2 gap-2">
            {difficultyLevels.map((d) => (
              <button
                key={d}
                onClick={() => setDifficulty(d)}
                className="py-1.5 rounded-lg text-xs font-medium transition-all"
                style={{
                  background: difficulty === d ? "var(--primary)" : "var(--secondary)",
                  color: difficulty === d ? "white" : "var(--muted-foreground)",
                }}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Bloom's */}
        <div>
          <label className="text-xs font-medium mb-2 block" style={{ color: "var(--muted-foreground)" }}>
            Bloom's Taxonomy Level
          </label>
          <select
            value={blooms}
            onChange={(e) => setBlooms(e.target.value)}
            className="w-full px-3 py-2 rounded-lg text-xs outline-none"
            style={{
              background: "var(--secondary)",
              color: "var(--foreground)",
              border: "1px solid var(--border)",
            }}
          >
            {bloomsLevels.map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
        </div>

        {/* Generate button */}
        <button
          onClick={handleGenerate}
          disabled={generating || (inputMode !== "text" && !uploadedFile && textContent.length < 20)}
          className="w-full py-3 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2 disabled:opacity-40"
          style={{
            background: generating ? "var(--secondary)" : "var(--primary)",
            color: generating ? "var(--muted-foreground)" : "white",
          }}
        >
          {generating ? (
            <>
              <span className="animate-spin">⟳</span>
              Generating {count} questions…
            </>
          ) : (
            <>
              ✦ Generate Quiz
            </>
          )}
        </button>

        {generating && (
          <div className="space-y-2 text-xs" style={{ color: "var(--muted-foreground)" }}>
            <div className="flex items-center gap-2">
              <span style={{ color: "var(--accent)" }}>✓</span> Safety scan passed
            </div>
            <div className="flex items-center gap-2">
              <span style={{ color: "var(--accent)" }}>✓</span> Content extracted
            </div>
            <div className="flex items-center gap-2">
              <span className="animate-pulse" style={{ color: "var(--primary)" }}>◎</span> Generating questions…
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
