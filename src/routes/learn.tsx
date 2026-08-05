import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Atom,
  BookMarked,
  Brain,
  Calculator,
  Code2,
  Drama,
  Globe2,
  Layers,
  ListChecks,
  Mic,
  Palette,
  type LucideIcon,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { learnSubjects, type Subject } from "@/lib/mock-data";

export const Route = createFileRoute("/learn")({
  head: () => ({
    meta: [
      { title: "Learn — StudySync" },
      { name: "description", content: "Lessons, practice questions, flashcards, and quizzes for math, science, Spanish, CS, ELA, history, art, speaking, and drama." },
      { property: "og:title", content: "Learn — StudySync" },
      { property: "og:description", content: "Subject hubs with lessons, flashcards, quizzes, and an AI tutor." },
    ],
  }),
  component: LearnPage,
});

const ICONS: Record<Subject, LucideIcon> = {
  Math: Calculator,
  Science: Atom,
  Spanish: Globe2,
  "Computer Science": Code2,
  "English Language Arts": BookMarked,
  History: Globe2,
  Art: Palette,
  "Public Speaking": Mic,
  Drama: Drama,
};

function LearnPage() {
  const [selected, setSelected] = useState<Subject>("Math");
  const active = learnSubjects.find((s) => s.subject === selected)!;
  const Icon = ICONS[selected];

  return (
    <AppShell title="Learn" subtitle="Pick a subject to open lessons, flashcards, and quizzes">
      <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {learnSubjects.map((s) => {
            const SIcon = ICONS[s.subject];
            const isActive = s.subject === selected;
            return (
              <button
                key={s.subject}
                onClick={() => setSelected(s.subject)}
                className={`card-lift rounded-3xl p-5 text-left ${isActive ? "bg-primary-soft/70 shadow-lift" : "glass"}`}
              >
                <span className="inline-flex rounded-2xl bg-card/80 p-3 text-primary">
                  <SIcon size={20} aria-hidden />
                </span>
                <h2 className="mt-3 font-display text-base font-bold">{s.subject}</h2>
                <p className="mt-1 text-xs text-muted-foreground">{s.blurb}</p>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
                  <div className="h-full rounded-full gradient-primary transition-[width] duration-1000" style={{ width: `${s.mastery}%` }} />
                </div>
                <p className="mt-1.5 text-[11px] font-semibold text-muted-foreground">
                  {s.lessons} lessons · {s.mastery}% mastery
                </p>
              </button>
            );
          })}
        </div>

        <aside className="space-y-4">
          <section className="rounded-3xl glass p-5">
            <div className="flex items-center gap-2">
              <span className="rounded-xl bg-primary-soft p-2 text-primary">
                <Icon size={16} aria-hidden />
              </span>
              <h2 className="font-display text-base font-bold">{active.subject}</h2>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">{active.blurb}</p>

            <ul className="mt-4 space-y-2">
              {[
                { label: "Lessons", detail: `${active.lessons} guided lessons`, Icon: BookMarked },
                { label: "Practice questions", detail: "Adaptive difficulty", Icon: ListChecks },
                { label: "Concept explanations", detail: "Plain-language breakdowns", Icon: Brain },
                { label: "Flashcards", detail: "AI-generated from your notes", Icon: Layers },
                { label: "Quizzes", detail: "MC, T/F, fill-in, short answer", Icon: ListChecks },
              ].map(({ label, detail, Icon: RowIcon }) => (
                <li key={label} className="flex items-center gap-3 rounded-2xl bg-card/70 p-3">
                  <span className="rounded-xl bg-accent/70 p-2 text-accent-foreground">
                    <RowIcon size={15} aria-hidden />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">{label}</span>
                    <span className="text-[11px] text-muted-foreground">{detail}</span>
                  </span>
                </li>
              ))}
            </ul>

            <Link to="/tutor" className="btn-glow mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl gradient-primary px-4 py-3 text-xs font-bold text-primary-foreground">
              <Brain size={14} aria-hidden /> Study {active.subject} with your tutor
            </Link>
          </section>

          <section className="rounded-3xl bg-success/50 p-5">
            <h3 className="font-display text-sm font-bold text-success-foreground">Sample flashcard</h3>
            <p className="mt-2 rounded-2xl bg-background/70 p-4 text-sm font-semibold">
              What does the slope of a line describe?
            </p>
            <p className="mt-2 text-[11px] font-semibold text-success-foreground/80">Tap in a set to flip · 42 cards ready</p>
          </section>
        </aside>
      </div>
    </AppShell>
  );
}
