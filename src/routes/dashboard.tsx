import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Brain,
  CalendarDays,
  CheckCircle2,
  Circle,
  Clock,
  Flame,
  GraduationCap,
  LineChart,
  Target,
  Trophy,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Confetti } from "@/components/Confetti";
import { Mochi } from "@/components/Mochi";
import {
  assignments,
  grades,
  seasonalChallenge,
  student as mockStudent,
  subjectTone,
  todayClasses,
  upcomingTests,
} from "@/lib/mock-data";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — StudySync" },
      { name: "description", content: "Today's classes, homework, tests, grades, and study streak in one calm dashboard." },
      { property: "og:title", content: "Dashboard — StudySync" },
      { property: "og:description", content: "Your homework, tests, grades, and streak at a glance." },
    ],
  }),
  component: Dashboard,
});

function Card({ title, Icon, children, className = "" }: { title: string; Icon: typeof Flame; children: React.ReactNode; className?: string }) {
  return (
    <section className={`card-lift rounded-3xl glass p-5 ${className}`}>
      <div className="mb-4 flex items-center gap-2">
        <span className="rounded-xl bg-primary-soft p-2 text-primary">
          <Icon size={16} aria-hidden />
        </span>
        <h2 className="font-display text-sm font-bold">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function Dashboard() {
  const [confetti, setConfetti] = useState(0);
  const [done, setDone] = useState<string[]>(assignments.filter((a) => a.done).map((a) => a.id));
  const [student, setStudent] = useState(() => mockStudent);

  const toggle = (id: string) => {
    setDone((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      if (!prev.includes(id)) setConfetti((c) => c + 1);
      return next;
    });
  };

  const dueToday = assignments.filter((a) => a.dayOffset === 0);
  const upcoming = assignments.filter((a) => a.dayOffset > 0).slice(0, 4);
  const average = Math.round(grades.reduce((s, g) => s + g.percent, 0) / grades.length);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const { data } = await supabase.auth.getUser();
        const user = data?.user;
        if (!mounted || !user) return;
        const metadata = (user.user_metadata ?? {}) as Record<string, unknown>;
        const rawName =
          (typeof metadata.display_name === "string" && metadata.display_name.trim()) ||
          (typeof metadata.full_name === "string" && metadata.full_name.trim()) ||
          (typeof metadata.name === "string" && metadata.name.trim()) ||
          (typeof user.email === "string" && user.email.split("@")[0]);
        const name = rawName?.trim() || "Student";
        setStudent((s) => ({ ...s, name }));
      } catch {
        // Ignore and keep mock student data
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <AppShell title={`Good morning, ${student.name}`} subtitle={`${student.gradeLevel} · ${student.curriculum}`}>
      <Confetti trigger={confetti} />

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="card-lift flex items-center gap-4 rounded-3xl bg-primary-soft/70 p-5 lg:col-span-2">
          <Mochi className="h-24 w-24 shrink-0 text-primary" floating />
          <div>
            <p className="font-display text-lg font-bold">You&rsquo;re on a {student.streak}-day streak!</p>
            <p className="mt-1 text-sm text-foreground/70">
              Two assignments left today. Finish them and Mochi earns a sparkle sticker.
            </p>
            <Link to="/tutor" className="btn-glow mt-3 inline-flex items-center gap-2 rounded-2xl gradient-primary px-4 py-2.5 text-xs font-bold text-primary-foreground">
              Continue Learning <ArrowRight size={14} aria-hidden />
            </Link>
          </div>
        </div>

        <Card title="Daily goals" Icon={Target}>
          <p className="font-display text-2xl font-bold">
            {student.studyMinutesToday}
            <span className="text-sm font-semibold text-muted-foreground"> / {student.dailyGoalMinutes} min</span>
          </p>
          <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full gradient-primary transition-[width] duration-1000"
              style={{ width: `${(student.studyMinutesToday / student.dailyGoalMinutes) * 100}%` }}
            />
          </div>
          <ul className="mt-4 space-y-2 text-xs text-muted-foreground">
            <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-primary" aria-hidden /> Review 10 flashcards</li>
            <li className="flex items-center gap-2"><Circle size={14} aria-hidden /> One quiz in Science</li>
          </ul>
        </Card>

        <Card title="Today's classes" Icon={Clock}>
          <ul className="space-y-2.5">
            {todayClasses.map((c) => (
              <li key={c.time} className="flex items-center gap-3">
                <span className="w-16 shrink-0 text-xs font-bold text-muted-foreground">{c.time}</span>
                <span className={`rounded-xl px-2.5 py-1 text-xs font-bold ${subjectTone[c.subject]}`}>{c.subject}</span>
                <span className="truncate text-xs text-muted-foreground">{c.room}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="Homework due today" Icon={BookOpen}>
          <ul className="space-y-2">
            {dueToday.map((a) => (
              <li key={a.id}>
                <button
                  onClick={() => toggle(a.id)}
                  className="flex w-full items-center gap-3 rounded-2xl bg-card/70 p-3 text-left transition-colors hover:bg-primary-soft/50"
                >
                  {done.includes(a.id) ? (
                    <CheckCircle2 size={18} className="text-primary" aria-hidden />
                  ) : (
                    <Circle size={18} className="text-muted-foreground" aria-hidden />
                  )}
                  <span className="flex-1">
                    <span className={`block text-sm font-semibold ${done.includes(a.id) ? "text-muted-foreground line-through" : ""}`}>
                      {a.title}
                    </span>
                    <span className="text-xs text-muted-foreground">{a.subject} · {a.due}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="Upcoming homework" Icon={CalendarDays}>
          <ul className="space-y-2">
            {upcoming.map((a) => (
              <li key={a.id} className="flex items-center justify-between gap-2 rounded-2xl bg-card/70 p-3">
                <span>
                  <span className="block text-sm font-semibold">{a.title}</span>
                  <span className="text-xs text-muted-foreground">{a.subject}</span>
                </span>
                <span className="shrink-0 rounded-xl bg-muted px-2 py-1 text-[11px] font-bold text-muted-foreground">{a.due}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="Upcoming tests" Icon={GraduationCap}>
          <ul className="space-y-3">
            {upcomingTests.map((t) => (
              <li key={t.id} className="rounded-2xl bg-card/70 p-3">
                <div className="flex items-center justify-between">
                  <span className={`rounded-xl px-2.5 py-1 text-xs font-bold ${subjectTone[t.subject]}`}>{t.subject}</span>
                  <span className="text-xs font-semibold text-muted-foreground">{t.date}</span>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">{t.topics.join(" · ")}</p>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
                  <div className="h-full rounded-full bg-primary transition-[width] duration-1000" style={{ width: `${t.readiness}%` }} />
                </div>
                <p className="mt-1 text-[11px] text-muted-foreground">{t.readiness}% ready</p>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="Grade summary" Icon={LineChart}>
          <p className="font-display text-3xl font-bold">{average}%</p>
          <p className="text-xs text-muted-foreground">Overall average across 6 classes</p>
          <ul className="mt-3 space-y-2">
            {grades.slice(0, 4).map((g) => (
              <li key={g.subject} className="flex items-center justify-between text-xs font-semibold">
                <span className="truncate text-muted-foreground">{g.subject}</span>
                <span className="flex items-center gap-2">
                  {g.letter}
                  <span className={g.trend >= 0 ? "text-primary" : "text-destructive"}>
                    {g.trend >= 0 ? "+" : ""}{g.trend}
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <Link to="/profile" className="mt-3 inline-flex text-xs font-bold text-primary">View grade tracker</Link>
        </Card>

        <Card title="AI Tutor" Icon={Brain}>
          <p className="text-sm text-muted-foreground">
            Your tutor is <span className="font-bold text-foreground">{student.tutor}</span>. Ask about
            tonight&rsquo;s worksheet or upload a photo of a problem.
          </p>
          <Link to="/tutor" className="btn-glow mt-4 inline-flex items-center gap-2 rounded-2xl gradient-primary px-4 py-2.5 text-xs font-bold text-primary-foreground">
            Open AI Tutor <ArrowRight size={14} aria-hidden />
          </Link>
        </Card>

        <section className="card-lift rounded-3xl bg-warning/50 p-5 lg:col-span-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="rounded-xl bg-background/70 p-2 text-warning-foreground">
                <Trophy size={16} aria-hidden />
              </span>
              <h2 className="font-display text-sm font-bold text-warning-foreground">
                {seasonalChallenge.season}: {seasonalChallenge.title}
              </h2>
            </div>
            <span className="text-xs font-bold text-warning-foreground/80">{seasonalChallenge.endsIn}</span>
          </div>
          <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-background/60">
            <div className="h-full rounded-full gradient-primary transition-[width] duration-1000" style={{ width: `${seasonalChallenge.progress}%` }} />
          </div>
          <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {seasonalChallenge.tasks.slice(0, 3).map((t) => (
              <div key={t.label} className="rounded-2xl bg-background/70 p-3">
                <p className="text-xs font-bold">{t.label}</p>
                <p className="mt-1 text-[11px] text-muted-foreground">{t.current} / {t.target}</p>
              </div>
            ))}
          </div>
          <Link to="/profile" className="mt-4 inline-flex text-xs font-bold text-warning-foreground">
            View challenge & rewards
          </Link>
        </section>
      </div>
    </AppShell>
  );
}
