import { useEffect, useState } from "react";

type TextStyle = "hipster" | "corporate";
type CountMode = "words" | "sentences" | "paragraphs";

const hipsterWords = [
  "artisan",
  "kombucha",
  "vinyl",
  "single-origin",
  "brunch",
  "skatepark",
  "cold-brew",
  "ironic",
  "thrifted",
  "typewriter",
  "fixie",
  "tattooed",
  "polaroid",
  "microbatch",
  "beard-oil",
  "lo-fi",
  "food-truck",
  "pour-over",
  "plant-based",
  "minimal",
  "raw-denim",
  "zine",
  "neon-sign",
  "sticker-pack",
  "mixtape",
  "night-market",
  "espresso",
  "co-working",
  "warehouse",
  "indie",
];

const corporateWords = [
  "synergy",
  "alignment",
  "bandwidth",
  "roadmap",
  "stakeholder",
  "optimization",
  "benchmark",
  "strategy",
  "scalable",
  "ecosystem",
  "touchpoint",
  "pipeline",
  "deliverable",
  "cadence",
  "framework",
  "initiative",
  "value-add",
  "OKR",
  "efficiency",
  "enablement",
  "deep-dive",
  "best-practice",
  "vertical",
  "leverage",
  "integration",
  "milestone",
  "forecast",
  "visibility",
  "governance",
  "iteration",
];

const punctuation = [".", ".", ".", "!", "?"];

const choose = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];

const titleCase = (word: string) => word.charAt(0).toUpperCase() + word.slice(1);

const createSentence = (pool: string[]) => {
  const totalWords = 7 + Math.floor(Math.random() * 8);
  const words = Array.from({ length: totalWords }, () => choose(pool));
  return `${titleCase(words.join(" "))}${choose(punctuation)}`;
};

const createParagraph = (pool: string[]) => {
  const totalSentences = 3 + Math.floor(Math.random() * 3);
  return Array.from({ length: totalSentences }, () => createSentence(pool)).join(" ");
};

const generateText = (style: TextStyle, mode: CountMode, count: number) => {
  const pool = style === "hipster" ? hipsterWords : corporateWords;

  if (mode === "words") {
    return Array.from({ length: count }, () => choose(pool)).join(" ");
  }

  if (mode === "sentences") {
    return Array.from({ length: count }, () => createSentence(pool)).join(" ");
  }

  return Array.from({ length: count }, () => createParagraph(pool)).join("\n\n");
};

export function App() {
  const [style, setStyle] = useState<TextStyle>("hipster");
  const [mode, setMode] = useState<CountMode>("paragraphs");
  const [count, setCount] = useState(3);
  const [result, setResult] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setResult(generateText(style, mode, count));
  }, []);

  useEffect(() => {
    setCopied(false);
  }, [result]);

  const copyText = async () => {
    if (!result) return;

    try {
      await navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10 sm:px-6">
      <div className="pointer-events-none absolute inset-0 opacity-70">
        <div className="absolute left-[-90px] top-[8%] h-44 w-44 rounded-full bg-[rgba(204,95,45,0.18)] blur-2xl" />
        <div className="absolute right-[-70px] top-[55%] h-56 w-56 rounded-full bg-[rgba(47,127,122,0.2)] blur-3xl" />
      </div>

      <section className="relative w-full max-w-5xl rounded-[2rem] border border-[rgba(24,33,38,0.15)] bg-[rgba(255,255,255,0.58)] p-4 shadow-[0_18px_80px_rgba(22,26,27,0.15)] backdrop-blur sm:p-7">
        <div className="grid gap-5 lg:grid-cols-[320px_1fr]">
          <aside className="space-y-6 rounded-3xl border border-[rgba(24,33,38,0.18)] bg-[linear-gradient(165deg,rgba(255,255,255,0.75),rgba(255,245,232,0.92))] p-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--teal)]">Copy Craft</p>
              <h1 className="mt-1 text-3xl font-black leading-[1.05] text-[var(--ink)]">Lorem Ipsum Generator</h1>
              <p className="mt-2 text-sm text-[rgba(24,33,38,0.76)]">
                Spin up punchy filler text in two flavors: streetwise hipster or boardroom corporate.
              </p>
            </div>

            <div className="space-y-4">
              <label className="block space-y-2">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[rgba(24,33,38,0.72)]">Style</span>
                <div className="grid grid-cols-2 gap-2 rounded-2xl bg-[rgba(24,33,38,0.08)] p-1">
                  {(["hipster", "corporate"] as TextStyle[]).map((value) => (
                    <button
                      key={value}
                      onClick={() => setStyle(value)}
                      className={`rounded-xl px-3 py-2 text-sm font-semibold capitalize transition ${
                        style === value
                          ? "bg-white text-[var(--ink)] shadow"
                          : "text-[rgba(24,33,38,0.6)] hover:text-[var(--ink)]"
                      }`}
                    >
                      {value}
                    </button>
                  ))}
                </div>
              </label>

              <label className="block space-y-2">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[rgba(24,33,38,0.72)]">Count Type</span>
                <select
                  value={mode}
                  onChange={(event) => setMode(event.target.value as CountMode)}
                  className="w-full rounded-xl border border-[rgba(24,33,38,0.2)] bg-white px-3 py-2 text-sm font-semibold text-[var(--ink)] outline-none ring-[var(--accent)] transition focus:ring-2"
                >
                  <option value="words">Words</option>
                  <option value="sentences">Sentences</option>
                  <option value="paragraphs">Paragraphs</option>
                </select>
              </label>

              <label className="block space-y-2">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.18em] text-[rgba(24,33,38,0.72)]">
                  <span>Count</span>
                  <span className="rounded-md bg-[rgba(47,127,122,0.12)] px-2 py-1 text-[var(--teal)]">{count}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={mode === "words" ? 80 : mode === "sentences" ? 12 : 8}
                  value={count}
                  onChange={(event) => setCount(Number(event.target.value))}
                  className="w-full accent-[var(--accent)]"
                />
              </label>
            </div>

            <button
              onClick={() => setResult(generateText(style, mode, count))}
              className="w-full rounded-2xl bg-[var(--accent)] px-4 py-3 text-sm font-bold uppercase tracking-[0.12em] text-white transition hover:translate-y-[-1px] hover:brightness-95 active:translate-y-0"
            >
              Generate
            </button>
          </aside>

          <div className="flex flex-col rounded-3xl border border-[rgba(24,33,38,0.16)] bg-[rgba(255,255,255,0.74)] p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h2 className="text-sm font-bold uppercase tracking-[0.22em] text-[rgba(24,33,38,0.7)]">Generated copy</h2>
              <button
                onClick={copyText}
                disabled={!result}
                className="rounded-xl border border-[rgba(24,33,38,0.2)] bg-white px-3 py-2 text-xs font-bold uppercase tracking-[0.15em] text-[var(--ink)] transition hover:border-[var(--teal)] hover:text-[var(--teal)] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {copied ? "Copied" : "Copy text"}
              </button>
            </div>

            <pre className="min-h-[280px] flex-1 overflow-auto whitespace-pre-wrap rounded-2xl border border-dashed border-[rgba(24,33,38,0.2)] bg-[rgba(255,250,243,0.85)] p-4 text-sm leading-7 text-[rgba(24,33,38,0.94)] sm:text-[0.96rem]">
              {result}
            </pre>

            <p className="mt-4 text-xs text-[rgba(24,33,38,0.6)]">
              Tip: adjust style, pick your count mode, and generate fresh text before copying.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
