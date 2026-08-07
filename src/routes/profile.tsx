import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Award,
  Flame,
  Gift,
  LineChart,
  Moon,
  Palette,
  Settings,
  Shield,
  Sparkles,
  Sun,
  Timer,
  Trophy,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Confetti } from "@/components/Confetti";
import { Mochi, type MochiOutfit } from "@/components/Mochi";
import {
  achievements,
  grades,
  seasonalChallenge,
  student as mockStudent,
  subjectTone,
  themePacks,
} from "@/lib/mock-data";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Profile & Progress — StudySync" },
      { name: "description", content: "Grades, study time, streaks, achievements, theme packs, Mochi outfits, and the seasonal challenge." },
      { property: "og:title", content: "Profile & Progress — StudySync" },
      { property: "og:description", content: "Track grades, progress, achievements, and seasonal rewards." },
    ],
  }),
  component: ProfilePage,
});

const OUTFITS: { id: MochiOutfit; label: string }[] = [
  { id: "default", label: "Classic" },
  { id: "scientist", label: "Scientist" },
  { id: "artist", label: "Artist" },
  { id: "programmer", label: "Programmer" },
  { id: "graduate", label: "Graduation" },
  { id: "winter", label: "Winter" },
  { id: "spring", label: "Spring" },
];

function ProfilePage() {
  const [outfit, setOutfit] = useState<MochiOutfit>("default");
  const [theme, setTheme] = useState("pastel");
  const [mode, setMode] = useState<"light" | "dark" | "system">("system");
  const [confetti, setConfetti] = useState(0);

  const [student, setStudent] = useState(() => mockStudent);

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
      } catch (e) {
        // ignore — fallback to mock data
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <AppShell title={`${student.name}'s Profile`} subtitle={`${student.gradeLevel} · ${student.xp.toLocaleString()} XP`}>
      <Confetti trigger={confetti} />

      <div className="grid gap-5 lg:grid-cols-3">
        <section className="card-lift rounded-3xl bg-primary-soft/70 p-5 text-center">
          <Mochi outfit={outfit} className="mx-auto h-36 w-36 text-primary" floating />
          <h2 className="mt-2 font-display text-base font-bold">Mochi</h2>
          <p className="text-xs text-foreground/70">Your study buddy</p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {OUTFITS.map((o) => (
              <button
                key={o.id}
                onClick={() => setOutfit(o.id)}
                className={`rounded-2xl px-3 py-1.5 text-[11px] font-bold transition-colors ${
                  outfit === o.id ? "bg-card text-primary shadow-soft" : "bg-background/60 text-muted-foreground"
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>
        </section>

        <section className="card-lift rounded-3xl glass p-5">
          <div className="mb-4 flex items-center gap-2">
            <span className="rounded-xl bg-primary-soft p-2 text-primary"><LineChart size={16} aria-hidden /></span>
            <h2 className="font-display text-sm font-bold">Grade tracker</h2>
          </div>
          <ul className="space-y-2">
            {grades.map((g) => (
              <li key={g.subject} className="flex items-center gap-2 rounded-2xl bg-card/70 p-3">
                <span className={`rounded-lg px-2 py-0.5 text-[10px] font-bold ${subjectTone[g.subject]}`}>{g.subject}</span>
                <span className="ml-auto text-sm font-bold">{g.letter}</span>
                <span className="w-10 text-right text-xs text-muted-foreground">{g.percent}%</span>
                <span className={`w-8 text-right text-xs font-bold ${g.trend >= 0 ? "text-primary" : "text-destructive"}`}>
                  {g.trend >= 0 ? "+" : ""}{g.trend}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[11px] text-muted-foreground">Goal: keep every class at B+ or better.</p>
        </section>

        <section className="card-lift space-y-3 rounded-3xl glass p-5">
          <div className="mb-1 flex items-center gap-2">
            <span className="rounded-xl bg-primary-soft p-2 text-primary"><Timer size={16} aria-hidden /></span>
            <h2 className="font-display text-sm font-bold">Progress</h2>
          </div>
          {[
            { label: "Homework completion", value: 86 },
            { label: "Study time goal", value: 70 },
            { label: "Quiz performance", value: 78 },
            { label: "Flashcard mastery", value: 64 },
          ].map((p) => (
            <div key={p.label}>
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-muted-foreground">{p.label}</span>
                <span>{p.value}%</span>
              </div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted">
                <div className="h-full rounded-full gradient-primary transition-[width] duration-1000" style={{ width: `${p.value}%` }} />
              </div>
            </div>
          ))}
          <div className="mt-2 flex items-center gap-2 rounded-2xl bg-success/60 p-3">
            <Flame size={16} className="text-success-foreground" aria-hidden />
            <span className="text-xs font-bold text-success-foreground">{student.streak}-day study streak</span>
          </div>
        </section>

        <section className="card-lift rounded-3xl bg-warning/45 p-5 lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="rounded-xl bg-background/70 p-2 text-warning-foreground"><Trophy size={16} aria-hidden /></span>
              <h2 className="font-display text-sm font-bold text-warning-foreground">
                {seasonalChallenge.season}: {seasonalChallenge.title}
              </h2>
            </div>
            <span className="text-xs font-bold text-warning-foreground/80">{seasonalChallenge.endsIn}</span>
          </div>
          <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-background/60">
            <div className="h-full rounded-full gradient-primary transition-[width] duration-1000" style={{ width: `${seasonalChallenge.progress}%` }} />
          </div>

          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {seasonalChallenge.tasks.map((t) => (
              <li key={t.label} className="rounded-2xl bg-background/70 p-3">
                <p className="text-xs font-bold">{t.label}</p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                  <div className="h-full rounded-full bg-primary" style={{ width: `${(t.current / t.target) * 100}%` }} />
                </div>
                <p className="mt-1 text-[11px] text-muted-foreground">{t.current} / {t.target}</p>
              </li>
            ))}
          </ul>

          <h3 className="mt-5 flex items-center gap-2 font-display text-xs font-bold text-warning-foreground">
            <Gift size={14} aria-hidden /> Season rewards
          </h3>
          <ul className="mt-2 grid gap-2 sm:grid-cols-2">
            {seasonalChallenge.rewards.map((r) => (
              <li key={r.name} className="rounded-2xl bg-background/70 p-3">
                <p className="text-xs font-bold">{r.name}</p>
                <p className="text-[11px] text-muted-foreground">{r.detail}</p>
              </li>
            ))}
          </ul>

          <button
            onClick={() => setConfetti((c) => c + 1)}
            className="btn-glow mt-5 inline-flex items-center gap-2 rounded-2xl gradient-primary px-4 py-3 text-xs font-bold text-primary-foreground"
          >
            <Sparkles size={14} aria-hidden /> Claim today&rsquo;s task reward
          </button>
        </section>

        <section className="card-lift rounded-3xl glass p-5">
          <div className="mb-4 flex items-center gap-2">
            <span className="rounded-xl bg-primary-soft p-2 text-primary"><Award size={16} aria-hidden /></span>
            <h2 className="font-display text-sm font-bold">Achievements</h2>
          </div>
          <ul className="grid grid-cols-2 gap-2">
            {achievements.map((a) => (
              <li key={a.name} className="rounded-2xl bg-card/70 p-3 text-center">
                <span className="inline-flex rounded-2xl bg-secondary p-2 text-secondary-foreground">
                  <Award size={16} aria-hidden />
                </span>
                <p className="mt-2 text-xs font-bold">{a.name}</p>
                <p className="text-[10px] text-muted-foreground">{a.detail}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="card-lift rounded-3xl glass p-5 lg:col-span-2">
          <div className="mb-4 flex items-center gap-2">
            <span className="rounded-xl bg-primary-soft p-2 text-primary"><Palette size={16} aria-hidden /></span>
            <h2 className="font-display text-sm font-bold">Theme packs</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {themePacks.map((t) => (
              <button
                key={t.id}
                onClick={() => setTheme(t.id)}
                className={`rounded-3xl p-4 text-left transition-colors ${
                  theme === t.id ? "bg-primary-soft/70 shadow-soft" : "bg-card/70"
                }`}
              >
                <span className="flex gap-1.5">
                  {t.swatches.map((s, i) => (
                    <span key={i} className={`h-6 w-6 rounded-full ${s}`} />
                  ))}
                </span>
                <span className="mt-3 block text-sm font-bold">{t.name}</span>
                <span className="text-[11px] text-muted-foreground">Accents, background, illustrations, stickers</span>
              </button>
            ))}
          </div>
        </section>

        <section className="card-lift space-y-4 rounded-3xl glass p-5">
          <div className="flex items-center gap-2">
            <span className="rounded-xl bg-primary-soft p-2 text-primary"><Settings size={16} aria-hidden /></span>
            <h2 className="font-display text-sm font-bold">Preferences</h2>
          </div>
          <div className="inline-flex rounded-2xl bg-muted p-1">
            {([
              { id: "light", Icon: Sun },
              { id: "dark", Icon: Moon },
              { id: "system", Icon: Settings },
            ] as const).map(({ id, Icon }) => (
              <button
                key={id}
                onClick={() => setMode(id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-[11px] font-bold capitalize ${
                  mode === id ? "bg-card text-primary shadow-soft" : "text-muted-foreground"
                }`}
              >
                <Icon size={13} aria-hidden /> {id}
              </button>
            ))}
          </div>
          <div className="rounded-2xl bg-card/70 p-3">
            <p className="text-xs font-bold">Curriculum</p>
            <p className="text-[11px] text-muted-foreground">{student.curriculum}</p>
          </div>
          <div className="flex items-start gap-2 rounded-2xl bg-accent/60 p-3">
            <Shield size={15} className="mt-0.5 shrink-0 text-accent-foreground" aria-hidden />
            <p className="text-[11px] font-semibold text-accent-foreground">
              Your AI conversations and personal notes stay private unless you share them.
            </p>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
