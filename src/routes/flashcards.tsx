import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Check, Coins, Layers, RotateCcw, Sparkles, X } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Confetti } from "@/components/Confetti";
import { Mochi } from "@/components/Mochi";
import { subjectTone } from "@/lib/mock-data";
import {
  dueFlashcards,
  removeFlashcard,
  reviewFlashcard,
  useStudent,
} from "@/lib/student-store";

export const Route = createFileRoute("/flashcards")({
  head: () => ({
    meta: [
      { title: "Flashcards — StudySync" },
      { name: "description", content: "Review your flashcards with spaced repetition: cards you miss come back sooner, cards you know come back later." },
      { property: "og:title", content: "Flashcards — StudySync" },
      { property: "og:description", content: "Spaced-repetition flashcard review with Mochi." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FlashcardsPage,
});

function FlashcardsPage() {
  const { flashcards, equipped } = useStudent();
  const [flipped, setFlipped] = useState(false);
  const [index, setIndex] = useState(0);
  const [reviewed, setReviewed] = useState(0);
  const [confetti, setConfetti] = useState(0);

  const due = useMemo(() => dueFlashcards(flashcards), [flashcards]);
  const card = due[Math.min(index, Math.max(due.length - 1, 0))];
  const mastered = flashcards.filter((c) => c.box >= 5).length;

  const answer = (remembered: boolean) => {
    if (!card) return;
    reviewFlashcard(card.id, remembered);
    if (remembered) setConfetti((c) => c + 1);
    setReviewed((r) => r + 1);
    setFlipped(false);
    setIndex(0);
  };

  return (
    <AppShell title="Flashcards" subtitle="Spaced repetition — missed cards return sooner">
      <Confetti trigger={confetti} />

      <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
        <section className="rounded-4xl glass p-6">
          {flashcards.length === 0 ? (
            <div className="py-10 text-center">
              <Mochi className="mx-auto h-32 w-32 text-primary" items={equipped} floating />
              <h2 className="mt-3 font-display text-lg font-bold">No cards yet</h2>
              <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
                Finish a lesson in Learn and I&rsquo;ll turn the key ideas into flashcards for you
                automatically.
              </p>
              <Link
                to="/learn"
                className="btn-glow mt-4 inline-flex items-center gap-2 rounded-2xl gradient-primary px-5 py-3 text-xs font-bold text-primary-foreground"
              >
                <Sparkles size={14} aria-hidden /> Open Learn
              </Link>
            </div>
          ) : !card ? (
            <div className="py-10 text-center">
              <Mochi className="mx-auto h-32 w-32 text-primary" items={equipped} floating />
              <h2 className="mt-3 font-display text-lg font-bold">All caught up!</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                You reviewed everything due today. Come back tomorrow for the next batch.
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <span className={`rounded-xl px-2.5 py-1 text-xs font-bold ${subjectTone[card.subject]}`}>
                  {card.subject}
                </span>
                <span className="text-xs font-bold text-muted-foreground">
                  {due.length} due · box {card.box}/5
                </span>
              </div>

              <button
                onClick={() => setFlipped((f) => !f)}
                className="card-lift mt-4 flex min-h-52 w-full flex-col items-center justify-center rounded-4xl bg-card/80 p-8 text-center"
              >
                <span className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                  {flipped ? "Answer" : "Question"}
                </span>
                <span className="mt-3 font-display text-xl font-bold">
                  {flipped ? card.back : card.front}
                </span>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold text-primary">
                  <RotateCcw size={12} aria-hidden /> Tap to flip
                </span>
              </button>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <button
                  onClick={() => answer(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-card/80 px-4 py-3 text-sm font-bold text-destructive"
                >
                  <X size={15} aria-hidden /> Still learning
                </button>
                <button
                  onClick={() => answer(true)}
                  className="btn-glow inline-flex items-center justify-center gap-2 rounded-2xl gradient-primary px-4 py-3 text-sm font-bold text-primary-foreground"
                >
                  <Check size={15} aria-hidden /> I knew it
                </button>
              </div>
              <p className="mt-3 text-center text-[11px] text-muted-foreground">
                Reviewed this session: {reviewed}
              </p>
            </>
          )}
        </section>

        <aside className="space-y-4">
          <section className="rounded-3xl bg-success/50 p-5">
            <h2 className="font-display text-sm font-bold text-success-foreground">Your deck</h2>
            <p className="mt-2 font-display text-3xl font-bold text-success-foreground">
              {flashcards.length}
            </p>
            <p className="text-xs font-semibold text-success-foreground/80">
              {mastered} mastered · {due.length} due today
            </p>
            <p className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold text-success-foreground/80">
              <Coins size={12} aria-hidden /> +1 coin per card you remember
            </p>
          </section>

          {flashcards.length > 0 && (
            <section className="rounded-3xl glass p-5">
              <div className="flex items-center gap-2">
                <span className="rounded-xl bg-primary-soft p-2 text-primary">
                  <Layers size={15} aria-hidden />
                </span>
                <h2 className="font-display text-sm font-bold">All cards</h2>
              </div>
              <ul className="mt-3 max-h-80 space-y-2 overflow-y-auto pr-1">
                {flashcards.map((c) => (
                  <li key={c.id} className="flex items-start gap-2 rounded-2xl bg-card/70 p-3">
                    <span className="flex-1">
                      <span className="block text-xs font-semibold">{c.front}</span>
                      <span className="text-[11px] text-muted-foreground">
                        {c.subject} · box {c.box}
                      </span>
                    </span>
                    <button
                      onClick={() => removeFlashcard(c.id)}
                      className="rounded-xl bg-background/70 p-1.5 text-muted-foreground"
                    >
                      <span className="sr-only">Delete card</span>
                      <X size={13} aria-hidden />
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </aside>
      </div>
    </AppShell>
  );
}
