import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { FileText, ImagePlus, Lightbulb, Send, Sparkles, Type } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Mochi } from "@/components/Mochi";
import { tutors, student } from "@/lib/mock-data";

export const Route = createFileRoute("/tutor")({
  head: () => ({
    meta: [
      { title: "AI Tutor — StudySync" },
      { name: "description", content: "Upload photos, PDFs, or text and get step-by-step hints from an AI tutor that teaches instead of handing over answers." },
      { property: "og:title", content: "AI Tutor — StudySync" },
      { property: "og:description", content: "Hints, step-by-step teaching, and six tutor personalities." },
    ],
  }),
  component: TutorPage,
});

type Msg = { from: "mochi" | "me"; text: string };

const SEED: Msg[] = [
  { from: "mochi", text: "Hi there! Let's look at problem 4 together. What do you already know about slope?" },
  { from: "me", text: "It's rise over run I think?" },
  { from: "mochi", text: "Exactly right — nice work. So if the line goes up 3 and right 1, what would rise over run give you? Try it before I say anything." },
];

function TutorPage() {
  const [tutor, setTutor] = useState(student.tutor);
  const [messages, setMessages] = useState<Msg[]>(SEED);
  const [draft, setDraft] = useState("");

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setMessages((m) => [
      ...m,
      { from: "me", text },
      {
        from: "mochi",
        text: "Good question. Before I explain, what's your first instinct for the next step? I'll give you a hint if you get stuck.",
      },
    ]);
    setDraft("");
  };

  return (
    <AppShell title="AI Tutor" subtitle="Hints first, answers last — so the learning sticks">
      <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
        <section className="flex min-h-[520px] flex-col rounded-3xl glass p-5">
          <div className="flex items-center gap-3 border-b border-border/60 pb-4">
            <Mochi className="h-14 w-14 text-primary" />
            <div>
              <p className="font-display text-sm font-bold">Mochi · {tutor}</p>
              <p className="text-xs text-muted-foreground">Teaches step by step, never spoils the answer</p>
            </div>
          </div>

          <ul className="flex-1 space-y-3 overflow-y-auto py-4">
            {messages.map((m, i) => (
              <li key={i} className={m.from === "me" ? "flex justify-end" : "flex justify-start"}>
                <span
                  className={`max-w-[80%] rounded-3xl px-4 py-3 text-sm leading-relaxed ${
                    m.from === "me"
                      ? "gradient-primary text-primary-foreground"
                      : "bg-card/80 text-foreground"
                  }`}
                >
                  {m.text}
                </span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2 pb-3">
            {[
              { label: "Upload photo", Icon: ImagePlus },
              { label: "Upload PDF", Icon: FileText },
              { label: "Paste text", Icon: Type },
              { label: "Give me a hint", Icon: Lightbulb },
            ].map(({ label, Icon }) => (
              <button
                key={label}
                type="button"
                className="btn-glow inline-flex items-center gap-2 rounded-2xl bg-card/80 px-3 py-2 text-xs font-bold"
              >
                <Icon size={14} aria-hidden /> {label}
              </button>
            ))}
          </div>

          <form onSubmit={send} className="flex items-center gap-2">
            <label htmlFor="tutor-input" className="sr-only">
              Ask your tutor
            </label>
            <input
              id="tutor-input"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              maxLength={500}
              placeholder="Ask about a problem, concept, or assignment…"
              className="flex-1 rounded-2xl border border-border/70 bg-card/80 px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <button
              type="submit"
              className="btn-glow inline-flex items-center gap-2 rounded-2xl gradient-primary px-4 py-3 text-xs font-bold text-primary-foreground"
            >
              <Send size={14} aria-hidden /> Send
            </button>
          </form>
        </section>

        <aside className="space-y-4">
          <section className="rounded-3xl glass p-5">
            <div className="flex items-center gap-2">
              <span className="rounded-xl bg-primary-soft p-2 text-primary">
                <Sparkles size={16} aria-hidden />
              </span>
              <h2 className="font-display text-sm font-bold">Choose your tutor</h2>
            </div>
            <ul className="mt-4 space-y-2">
              {tutors.map((t) => (
                <li key={t.id}>
                  <button
                    onClick={() => setTutor(t.name)}
                    className={`w-full rounded-2xl p-3 text-left transition-colors ${
                      tutor === t.name ? "bg-primary-soft/70" : "bg-card/70 hover:bg-primary-soft/40"
                    }`}
                  >
                    <span className="block text-sm font-bold">{t.name}</span>
                    <span className="text-[11px] text-muted-foreground">{t.blurb}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-3xl bg-accent/60 p-5">
            <h3 className="font-display text-sm font-bold text-accent-foreground">How Mochi teaches</h3>
            <ul className="mt-3 space-y-2 text-xs font-semibold text-accent-foreground/85">
              <li>Explains the concept before the steps</li>
              <li>Gives hints and asks guiding questions</li>
              <li>Waits for your attempt before revealing answers</li>
              <li>Ends with a quick check-for-understanding</li>
            </ul>
          </section>
        </aside>
      </div>
    </AppShell>
  );
}
