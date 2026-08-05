import { useEffect, useState } from "react";

const COLORS = [
  "bg-primary",
  "bg-secondary",
  "bg-accent",
  "bg-success",
  "bg-warning",
];

/** Lightweight confetti burst for goals & achievements. */
export function Confetti({ trigger }: { trigger: number }) {
  const [pieces, setPieces] = useState<number[]>([]);

  useEffect(() => {
    if (!trigger) return;
    setPieces(Array.from({ length: 40 }, (_, i) => i));
    const t = setTimeout(() => setPieces([]), 2600);
    return () => clearTimeout(t);
  }, [trigger]);

  if (!pieces.length) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {pieces.map((i) => (
        <span
          key={i}
          className={`absolute top-0 h-2.5 w-2.5 rounded-sm animate-confetti ${COLORS[i % COLORS.length]}`}
          style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 10) * 0.12}s` }}
        />
      ))}
    </div>
  );
}
