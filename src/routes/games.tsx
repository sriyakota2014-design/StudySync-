import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Brain, Calculator, Coins, Gamepad2, RotateCcw, Timer } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Confetti } from "@/components/Confetti";
import { Mochi } from "@/components/Mochi";
import { earn, useStudent } from "@/lib/student-store";

export const Route = createFileRoute("/games")({
  head: () => ({
    meta: [
      { title: "Mini Games — StudySync" },
      { name: "description", content: "Play Memory Match and Math Sprint to earn coins for the Mochi Shop while sharpening recall and mental math." },
      { property: "og:title", content: "Mini Games — StudySync" },
      { property: "og:description", content: "Memory Match and Math Sprint — study breaks that earn coins." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GamesPage,
});

const EMOJI = ["🐰", "📚", "✏️", "🎧", "🌸", "⭐", "🧪", "🎨"];

function shuffle<T>(items: T[]) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j]!, copy[i]!];
  }
  return copy;
}

function GamesPage() {
  const { equipped } = useStudent();
  const [game, setGame] = useState<"memory" | "sprint">("memory");
  const [confetti, setConfetti] = useState(0);

  return (
    <AppShell title="Mini Games" subtitle="Quick brain breaks that earn Mochi coins">
      <Confetti trigger={confetti} />

      <div className="flex flex-wrap gap-2">
        {([
          { id: "memory", label: "Memory Match", Icon: Brain },
          { id: "sprint", label: "Math Sprint", Icon: Calculator },
        ] as const).map(({ id, label, Icon }) => (
          <button
            key={id}
            onClick={() => setGame(id)}
            className={`inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold ${
              game === id ? "gradient-primary text-primary-foreground" : "bg-card/70"
            }`}
          >
            <Icon size={15} aria-hidden /> {label}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_300px]">
        {game === "memory" ? (
          <MemoryMatch onWin={() => setConfetti((c) => c + 1)} />
        ) : (
          <MathSprint onWin={() => setConfetti((c) => c + 1)} />
        )}

        <aside className="space-y-4">
          <section className="rounded-3xl bg-primary-soft/70 p-5 text-center">
            <Mochi className="mx-auto h-28 w-28 text-primary" items={equipped} floating />
            <p className="mt-2 text-xs font-semibold text-primary">
              &ldquo;Games count as study breaks — three rounds, then back to homework!&rdquo;
            </p>
          </section>
          <section className="rounded-3xl bg-warning/60 p-5">
            <h2 className="inline-flex items-center gap-2 font-display text-sm font-bold text-warning-foreground">
              <Coins size={15} aria-hidden /> Earning coins
            </h2>
            <ul className="mt-2 space-y-1 text-xs font-semibold text-warning-foreground/85">
              <li>Memory Match win: 15 coins</li>
              <li>Math Sprint: 2 coins per correct answer</li>
              <li>Spend them in the Mochi Shop</li>
            </ul>
          </section>
        </aside>
      </div>
    </AppShell>
  );
}

/* ------------------------- Memory Match ------------------------- */

type Tile = { id: number; face: string; flipped: boolean; matched: boolean };

function buildDeck(): Tile[] {
  return shuffle([...EMOJI, ...EMOJI]).map((face, id) => ({
    id,
    face,
    flipped: false,
    matched: false,
  }));
}

function MemoryMatch({ onWin }: { onWin: () => void }) {
  const [tiles, setTiles] = useState<Tile[]>([]);
  const [picks, setPicks] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);

  useEffect(() => {
    setTiles(buildDeck());
  }, []);

  const reset = () => {
    setTiles(buildDeck());
    setPicks([]);
    setMoves(0);
    setWon(false);
  };

  const flip = (id: number) => {
    if (picks.length === 2 || won) return;
    const tile = tiles.find((t) => t.id === id);
    if (!tile || tile.matched || tile.flipped) return;

    const nextTiles = tiles.map((t) => (t.id === id ? { ...t, flipped: true } : t));
    const nextPicks = [...picks, id];
    setTiles(nextTiles);
    setPicks(nextPicks);

    if (nextPicks.length !== 2) return;
    setMoves((m) => m + 1);
    const [a, b] = nextPicks;
    const first = nextTiles.find((t) => t.id === a)!;
    const second = nextTiles.find((t) => t.id === b)!;
    const isMatch = first.face === second.face;

    window.setTimeout(() => {
      setTiles((current) => {
        const settled = current.map((t) =>
          t.id === a || t.id === b
            ? { ...t, matched: isMatch, flipped: isMatch }
            : t,
        );
        if (settled.every((t) => t.matched)) {
          setWon(true);
          earn(15, 60);
          onWin();
        }
        return settled;
      });
      setPicks([]);
    }, 650);
  };

  return (
    <section className="rounded-4xl glass p-6">
      <div className="flex items-center justify-between">
        <h2 className="inline-flex items-center gap-2 font-display text-base font-bold">
          <Gamepad2 size={16} className="text-primary" aria-hidden /> Memory Match
        </h2>
        <span className="text-xs font-bold text-muted-foreground">{moves} moves</span>
      </div>

      <div className="mt-4 grid grid-cols-4 gap-2.5 sm:gap-3">
        {tiles.map((t) => (
          <button
            key={t.id}
            onClick={() => flip(t.id)}
            aria-label={t.flipped || t.matched ? `Card ${t.face}` : "Hidden card"}
            className={`aspect-square rounded-3xl text-2xl font-bold transition-colors ${
              t.matched
                ? "bg-success/70"
                : t.flipped
                  ? "bg-primary-soft/80"
                  : "bg-card/80 hover:bg-primary-soft/50"
            }`}
          >
            {t.flipped || t.matched ? t.face : ""}
          </button>
        ))}
      </div>

      {won && (
        <p className="mt-4 rounded-3xl bg-success/60 p-4 text-sm font-bold text-success-foreground">
          Matched them all in {moves} moves — 15 coins earned!
        </p>
      )}

      <button
        onClick={reset}
        className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-card/80 px-4 py-2.5 text-xs font-bold"
      >
        <RotateCcw size={13} aria-hidden /> New board
      </button>
    </section>
  );
}

/* ------------------------- Math Sprint ------------------------- */

type Problem = { text: string; answer: number };

function makeProblem(): Problem {
  const ops = ["+", "−", "×"] as const;
  const op = ops[Math.floor(Math.random() * ops.length)]!;
  const a = Math.floor(Math.random() * (op === "×" ? 9 : 30)) + 2;
  const b = Math.floor(Math.random() * (op === "×" ? 9 : 30)) + 2;
  if (op === "+") return { text: `${a} + ${b}`, answer: a + b };
  if (op === "−") return { text: `${Math.max(a, b)} − ${Math.min(a, b)}`, answer: Math.abs(a - b) };
  return { text: `${a} × ${b}`, answer: a * b };
}

function MathSprint({ onWin }: { onWin: () => void }) {
  const [running, setRunning] = useState(false);
  const [seconds, setSeconds] = useState(45);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [value, setValue] = useState("");
  const [score, setScore] = useState(0);
  const [misses, setMisses] = useState(0);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          setRunning(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  useEffect(() => {
    if (running || seconds !== 0 || score === 0) return;
    // ended with no coins to award
  }, [running, seconds, score]);

  const start = () => {
    setScore(0);
    setMisses(0);
    setSeconds(45);
    setValue("");
    setProblem(makeProblem());
    setRunning(true);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!running || !problem) return;
    if (Number(value) === problem.answer) {
      setScore((s) => s + 1);
      earn(2, 8);
      onWin();
    } else {
      setMisses((m) => m + 1);
    }
    setValue("");
    setProblem(makeProblem());
  };

  const finished = useMemo(() => !running && seconds === 0, [running, seconds]);

  return (
    <section className="rounded-4xl glass p-6">
      <div className="flex items-center justify-between">
        <h2 className="inline-flex items-center gap-2 font-display text-base font-bold">
          <Calculator size={16} className="text-primary" aria-hidden /> Math Sprint
        </h2>
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-muted-foreground">
          <Timer size={13} aria-hidden /> {seconds}s
        </span>
      </div>

      {!running && !finished && (
        <div className="py-10 text-center">
          <p className="text-sm text-muted-foreground">
            Answer as many problems as you can in 45 seconds. Each correct answer is 2 coins.
          </p>
          <button
            onClick={start}
            className="btn-glow mt-4 inline-flex items-center gap-2 rounded-2xl gradient-primary px-5 py-3 text-sm font-bold text-primary-foreground"
          >
            Start sprint
          </button>
        </div>
      )}

      {running && problem && (
        <form onSubmit={submit} className="py-8 text-center">
          <p className="font-display text-4xl font-bold">{problem.text}</p>
          <label className="sr-only" htmlFor="sprint-answer">
            Your answer
          </label>
          <input
            id="sprint-answer"
            autoFocus
            inputMode="numeric"
            value={value}
            onChange={(e) => setValue(e.target.value.replace(/[^\d-]/g, ""))}
            className="mx-auto mt-5 block w-40 rounded-3xl border border-border/70 bg-card/80 px-4 py-3 text-center text-lg font-bold outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          <button
            type="submit"
            className="btn-glow mt-4 inline-flex items-center gap-2 rounded-2xl gradient-primary px-5 py-3 text-sm font-bold text-primary-foreground"
          >
            Submit
          </button>
          <p className="mt-4 text-xs font-bold text-muted-foreground">
            {score} correct · {misses} missed
          </p>
        </form>
      )}

      {finished && (
        <div className="py-8 text-center">
          <p className="font-display text-2xl font-bold">{score} correct!</p>
          <p className="mt-1 text-sm text-muted-foreground">
            You earned {score * 2} coins. {misses > 0 ? `${misses} to review next time.` : "Flawless run!"}
          </p>
          <button
            onClick={start}
            className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-card/80 px-4 py-2.5 text-xs font-bold"
          >
            <RotateCcw size={13} aria-hidden /> Play again
          </button>
        </div>
      )}
    </section>
  );
}
