import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AlertCircle, Bell, CheckCircle2, Circle, Flag } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { assignments, subjectTone } from "@/lib/mock-data";

export const Route = createFileRoute("/calendar")({
  head: () => ({
    meta: [
      { title: "Homework Calendar — StudySync" },
      { name: "description", content: "Weekly and monthly homework views with color-coded subjects, priorities, due dates, and reminders." },
      { property: "og:title", content: "Homework Calendar — StudySync" },
      { property: "og:description", content: "See every assignment by week or month, color-coded by subject." },
    ],
  }),
  component: CalendarPage,
});

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const priorityTone = {
  High: "bg-destructive/15 text-destructive",
  Medium: "bg-warning text-warning-foreground",
  Low: "bg-success text-success-foreground",
} as const;

function CalendarPage() {
  const [view, setView] = useState<"week" | "month">("week");
  const [done, setDone] = useState<string[]>(assignments.filter((a) => a.done).map((a) => a.id));

  const toggle = (id: string) =>
    setDone((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  return (
    <AppShell title="Homework Calendar" subtitle="Color-coded by subject, sorted by what matters first">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div className="inline-flex rounded-2xl bg-muted p-1">
          {(["week", "month"] as const).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`rounded-xl px-4 py-2 text-xs font-bold capitalize transition-colors ${
                view === v ? "bg-card text-primary shadow-soft" : "text-muted-foreground"
              }`}
            >
              {v} view
            </button>
          ))}
        </div>
        <span className="inline-flex items-center gap-2 rounded-2xl bg-accent/60 px-3 py-2 text-xs font-bold text-accent-foreground">
          <Bell size={14} aria-hidden /> Reminders on
        </span>
      </div>

      {view === "week" ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {DAYS.map((day, i) => {
            const items = assignments.filter((a) => a.dayOffset === i);
            return (
              <section key={day} className="card-lift rounded-3xl glass p-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-sm font-bold">{day}</h2>
                  {i === 0 && <span className="rounded-lg bg-primary-soft px-2 py-0.5 text-[10px] font-bold text-primary">Today</span>}
                </div>
                <ul className="mt-3 space-y-2">
                  {items.length === 0 && <li className="text-xs text-muted-foreground">Nothing due</li>}
                  {items.map((a) => (
                    <li key={a.id}>
                      <button
                        onClick={() => toggle(a.id)}
                        className="w-full rounded-2xl bg-card/70 p-3 text-left transition-colors hover:bg-primary-soft/40"
                      >
                        <span className="flex items-center gap-2">
                          {done.includes(a.id) ? (
                            <CheckCircle2 size={15} className="text-primary" aria-hidden />
                          ) : (
                            <Circle size={15} className="text-muted-foreground" aria-hidden />
                          )}
                          <span className={`text-xs font-semibold ${done.includes(a.id) ? "line-through text-muted-foreground" : ""}`}>
                            {a.title}
                          </span>
                        </span>
                        <span className="mt-2 flex flex-wrap items-center gap-1.5">
                          <span className={`rounded-lg px-2 py-0.5 text-[10px] font-bold ${subjectTone[a.subject]}`}>{a.subject}</span>
                          <span className={`inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[10px] font-bold ${priorityTone[a.priority]}`}>
                            <Flag size={10} aria-hidden /> {a.priority}
                          </span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      ) : (
        <section className="rounded-3xl glass p-4 sm:p-6">
          <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-bold text-muted-foreground">
            {DAYS.map((d) => (
              <span key={d}>{d}</span>
            ))}
          </div>
          <div className="mt-2 grid grid-cols-7 gap-1.5">
            {Array.from({ length: 35 }, (_, i) => {
              const day = i - 2;
              const items = assignments.filter((a) => a.dayOffset === day);
              return (
                <div
                  key={i}
                  className={`min-h-20 rounded-2xl p-1.5 text-left ${
                    day === 0 ? "bg-primary-soft/60" : "bg-card/60"
                  } ${day < 1 && day !== 0 ? "opacity-45" : ""}`}
                >
                  <span className="text-[10px] font-bold text-muted-foreground">{day > 0 ? day + 2 : ""}</span>
                  <div className="mt-1 space-y-1">
                    {items.map((a) => (
                      <span
                        key={a.id}
                        className={`block truncate rounded-lg px-1.5 py-0.5 text-[9px] font-bold ${subjectTone[a.subject]}`}
                      >
                        {a.subject}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      <div className="mt-6 flex items-start gap-3 rounded-3xl bg-warning/45 p-4">
        <AlertCircle size={18} className="mt-0.5 shrink-0 text-warning-foreground" aria-hidden />
        <p className="text-xs font-semibold text-warning-foreground">
          Two high-priority assignments are due within 24 hours. Mochi will nudge you at 6 PM.
        </p>
      </div>
    </AppShell>
  );
}
