import { createFileRoute, Link } from "@tanstack/react-router";
import {
  BellRing,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Clock,
  FileText,
  Lock,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { Decorations } from "@/components/Decorations";
import { Mochi } from "@/components/Mochi";
import { grades, subjectTone } from "@/lib/mock-data";

export const Route = createFileRoute("/parents")({
  head: () => ({
    meta: [
      { title: "Parent Portal — StudySync" },
      { name: "description", content: "Parents securely connect to a student account to see homework completion, grades, upcoming tests, study time, and weekly reports." },
      { property: "og:title", content: "Parent Portal — StudySync" },
      { property: "og:description", content: "Progress visibility for families — private AI chats and notes stay private." },
    ],
  }),
  component: ParentsPage,
});

const VIEWS = [
  { Icon: CheckCircle2, label: "Homework completion", value: "86% this week" },
  { Icon: TrendingUp, label: "Current grades", value: "3.5 GPA · trending up" },
  { Icon: ClipboardList, label: "Upcoming homework", value: "6 assignments" },
  { Icon: CalendarDays, label: "Upcoming tests", value: "3 in the next 2 weeks" },
  { Icon: Clock, label: "Study time", value: "4h 20m this week" },
  { Icon: FileText, label: "Weekly reports", value: "Sent Sunday evenings" },
];

const ALERTS = [
  "Missing assignments",
  "Upcoming tests",
  "Overdue homework",
  "Grade improvements",
  "Any grade of B- or lower",
  "Completed study goals",
];

function ParentsPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-96 gradient-hero opacity-60" aria-hidden />
      <Decorations />

      <header className="relative z-10 mx-auto flex max-w-5xl items-center justify-between px-5 py-5 sm:px-8">
        <Link to="/" className="flex items-center gap-2">
          <span className="rounded-2xl gradient-primary p-2 text-primary-foreground">
            <Sparkles size={16} aria-hidden />
          </span>
          <span className="font-display text-base font-bold">StudySync</span>
        </Link>
        <Link to="/login" className="btn-glow rounded-2xl bg-card/70 px-4 py-2 text-sm font-bold backdrop-blur">
          Log In
        </Link>
      </header>

      <main className="relative z-10 mx-auto max-w-5xl px-5 pb-20 sm:px-8">
        <section className="flex flex-col items-center gap-6 py-8 text-center sm:py-12">
          <Mochi outfit="graduate" className="h-32 w-32 text-primary" floating />
          <h1 className="font-display text-3xl font-extrabold sm:text-5xl">Parent Portal</h1>
          <p className="max-w-2xl text-muted-foreground">
            Securely connect to your student&rsquo;s account to follow their progress — homework,
            grades, tests, and study time — with weekly summaries in your inbox.
          </p>
          <Link
            to="/login"
            className="btn-glow inline-flex items-center gap-2 rounded-2xl gradient-primary px-6 py-3.5 text-sm font-bold text-primary-foreground"
          >
            <ShieldCheck size={16} aria-hidden /> Connect to a student
          </Link>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {VIEWS.map(({ Icon, label, value }) => (
            <article key={label} className="card-lift rounded-3xl glass p-5">
              <span className="inline-flex rounded-2xl bg-primary-soft p-2.5 text-primary">
                <Icon size={18} aria-hidden />
              </span>
              <h2 className="mt-3 font-display text-sm font-bold">{label}</h2>
              <p className="mt-1 text-xs text-muted-foreground">{value}</p>
            </article>
          ))}
        </section>

        <section className="mt-6 grid gap-4 lg:grid-cols-2">
          <div className="rounded-3xl glass p-5">
            <div className="flex items-center gap-2">
              <span className="rounded-xl bg-warning p-2 text-warning-foreground">
                <BellRing size={16} aria-hidden />
              </span>
              <h2 className="font-display text-sm font-bold">Notification options</h2>
            </div>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {ALERTS.map((a) => (
                <li key={a} className="flex items-center gap-2 rounded-2xl bg-card/70 p-3 text-xs font-semibold">
                  <CheckCircle2 size={14} className="text-primary" aria-hidden /> {a}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl glass p-5">
            <div className="flex items-center gap-2">
              <span className="rounded-xl bg-primary-soft p-2 text-primary">
                <TrendingUp size={16} aria-hidden />
              </span>
              <h2 className="font-display text-sm font-bold">This week&rsquo;s grades</h2>
            </div>
            <ul className="mt-4 space-y-2">
              {grades.map((g) => (
                <li key={g.subject} className="flex items-center gap-2 rounded-2xl bg-card/70 p-3">
                  <span className={`rounded-lg px-2 py-0.5 text-[10px] font-bold ${subjectTone[g.subject]}`}>{g.subject}</span>
                  <span className="ml-auto text-sm font-bold">{g.letter}</span>
                  <span className="w-10 text-right text-xs text-muted-foreground">{g.percent}%</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mt-6 flex items-start gap-3 rounded-3xl bg-accent/60 p-5">
          <Lock size={20} className="mt-0.5 shrink-0 text-accent-foreground" aria-hidden />
          <p className="text-sm font-semibold text-accent-foreground">
            Privacy first: parents cannot view private AI conversations or personal notes unless the
            student chooses to share them.
          </p>
        </section>
      </main>
    </div>
  );
}
