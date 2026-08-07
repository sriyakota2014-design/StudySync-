import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { FormEvent, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  BookOpen,
  Brain,
  CalendarClock,
  Check,
  GraduationCap,
  Moon,
  Palette,
  Settings,
  Sun,
  Upload,
} from "lucide-react";
import { Decorations } from "@/components/Decorations";
import { Mochi } from "@/components/Mochi";
import { themePacks, tutors } from "@/lib/mock-data";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/onboarding")({
  head: () => ({
    meta: [
      { title: "Set up your StudySync account" },
      { name: "description", content: "Pick your appearance, theme color, notifications, class schedule, grade level, curriculum, and AI tutor in a few gentle steps." },
      { property: "og:title", content: "Set up your StudySync account" },
      { property: "og:description", content: "A guided first-time setup for new StudySync students." },
    ],
  }),
  component: Onboarding,
});

const STEPS = [
  "Welcome",
  "Appearance",
  "Theme color",
  "Notifications",
  "Class schedule",
  "Grade level",
  "Curriculum",
  "AI tutor",
  "Account",
] as const;

const GRADES = ["6th", "7th", "8th", "9th", "10th", "11th", "12th"];
const GENERAL_CURRICULA = ["Common Core", "State Standards", "IB", "AP", "Honors", "Other"];
const MATH_CURRICULA = ["Saxon Math", "enVision Mathematics", "Other"];

function Onboarding() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [mode, setMode] = useState<"light" | "dark" | "system">("system");
  const [theme, setTheme] = useState("pastel");
  const [notify, setNotify] = useState(true);
  const [grade, setGrade] = useState("8th");
  const [general, setGeneral] = useState("Common Core");
  const [math, setMath] = useState("enVision Mathematics");
  const [tutor, setTutor] = useState("coach");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const last = step === STEPS.length - 1;

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <div className="pointer-events-none absolute inset-0 gradient-hero opacity-60" aria-hidden />
      <Decorations dense />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-2xl flex-col px-5 py-8 sm:px-8">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-xs font-bold text-muted-foreground">
            StudySync
          </Link>
          <span className="text-xs font-bold text-muted-foreground">
            Step {step + 1} of {STEPS.length}
          </span>
        </div>

        <div className="mt-3 h-2 overflow-hidden rounded-full bg-card/70">
          <div
            className="h-full rounded-full gradient-primary transition-[width] duration-500"
            style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
          />
        </div>

        <section key={step} className="animate-rise mt-8 flex-1 rounded-4xl glass p-6 sm:p-8">
          <h1 className="font-display text-2xl font-bold sm:text-3xl">{STEPS[step]}</h1>

          {step === 0 && (
            <div className="mt-5 text-center">
              <Mochi className="mx-auto h-40 w-40 text-primary" floating />
              <p className="mt-3 text-sm text-muted-foreground">
                Hi! I&rsquo;m Mochi. Let&rsquo;s set up your study space together — it only takes a
                minute, and you can change anything later.
              </p>
            </div>
          )}

          {step === 1 && (
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {([
                { id: "light", label: "Light", Icon: Sun },
                { id: "dark", label: "Dark", Icon: Moon },
                { id: "system", label: "System", Icon: Settings },
              ] as const).map(({ id, label, Icon }) => (
                <button
                  key={id}
                  onClick={() => setMode(id)}
                  className={`card-lift rounded-3xl p-5 text-left ${mode === id ? "bg-primary-soft/70" : "bg-card/70"}`}
                >
                  <Icon size={20} className="text-primary" aria-hidden />
                  <span className="mt-2 block text-sm font-bold">{label}</span>
                </button>
              ))}
            </div>
          )}

          {step === 2 && (
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {themePacks.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTheme(t.id)}
                  className={`card-lift rounded-3xl p-4 text-left ${theme === t.id ? "bg-primary-soft/70" : "bg-card/70"}`}
                >
                  <span className="flex gap-1.5">
                    {t.swatches.map((s, i) => (
                      <span key={i} className={`h-6 w-6 rounded-full ${s}`} />
                    ))}
                  </span>
                  <span className="mt-3 flex items-center gap-1.5 text-sm font-bold">
                    <Palette size={14} className="text-primary" aria-hidden /> {t.name}
                  </span>
                </button>
              ))}
            </div>
          )}

          {step === 3 && (
            <div className="mt-5 space-y-3">
              <button
                onClick={() => setNotify(!notify)}
                className={`flex w-full items-center gap-3 rounded-3xl p-5 text-left ${notify ? "bg-success/60" : "bg-card/70"}`}
              >
                <Bell size={20} className="text-primary" aria-hidden />
                <span className="flex-1">
                  <span className="block text-sm font-bold">Study & homework reminders</span>
                  <span className="text-xs text-muted-foreground">
                    Gentle nudges before due dates and tests
                  </span>
                </span>
                {notify && <Check size={18} className="text-success-foreground" aria-hidden />}
              </button>
              <p className="text-xs text-muted-foreground">
                You can fine-tune notification types anytime in Preferences.
              </p>
            </div>
          )}

          {step === 4 && (
            <div className="mt-5 space-y-3">
              {["Period 1", "Period 2", "Period 3", "Period 4"].map((p) => (
                <div key={p} className="flex flex-wrap items-center gap-2 rounded-3xl bg-card/70 p-4">
                  <CalendarClock size={16} className="text-primary" aria-hidden />
                  <span className="w-20 text-xs font-bold">{p}</span>
                  <label className="sr-only" htmlFor={`${p}-class`}>{p} class name</label>
                  <input
                    id={`${p}-class`}
                    placeholder="Class name"
                    maxLength={60}
                    className="flex-1 rounded-2xl border border-border/70 bg-background/70 px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                  <label className="sr-only" htmlFor={`${p}-time`}>{p} start time</label>
                  <input
                    id={`${p}-time`}
                    placeholder="8:15 AM"
                    maxLength={10}
                    className="w-28 rounded-2xl border border-border/70 bg-background/70 px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                </div>
              ))}
            </div>
          )}

          {step === 5 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {GRADES.map((g) => (
                <button
                  key={g}
                  onClick={() => setGrade(g)}
                  className={`inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold ${
                    grade === g ? "gradient-primary text-primary-foreground" : "bg-card/70"
                  }`}
                >
                  <GraduationCap size={15} aria-hidden /> {g}
                </button>
              ))}
            </div>
          )}

          {step === 6 && (
            <div className="mt-5 space-y-5">
              <div>
                <h2 className="text-xs font-bold text-muted-foreground">General</h2>
                <div className="mt-2 flex flex-wrap gap-2">
                  {GENERAL_CURRICULA.map((c) => (
                    <button
                      key={c}
                      onClick={() => setGeneral(c)}
                      className={`rounded-2xl px-4 py-2.5 text-sm font-bold ${general === c ? "gradient-primary text-primary-foreground" : "bg-card/70"}`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <h2 className="text-xs font-bold text-muted-foreground">Math</h2>
                <div className="mt-2 flex flex-wrap gap-2">
                  {MATH_CURRICULA.map((c) => (
                    <button
                      key={c}
                      onClick={() => setMath(c)}
                      className={`rounded-2xl px-4 py-2.5 text-sm font-bold ${math === c ? "gradient-primary text-primary-foreground" : "bg-card/70"}`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-3xl bg-accent/60 p-4">
                <Upload size={18} className="text-accent-foreground" aria-hidden />
                <span className="flex-1 text-xs font-semibold text-accent-foreground">
                  Custom school curriculum? Upload a syllabus (PDF or photo).
                </span>
                <span className="rounded-2xl bg-background/70 px-3 py-2 text-xs font-bold">Upload</span>
              </div>
            </div>
          )}

          {step === 7 && (
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {tutors.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTutor(t.id)}
                  className={`card-lift rounded-3xl p-4 text-left ${tutor === t.id ? "bg-primary-soft/70" : "bg-card/70"}`}
                >
                  <span className="inline-flex rounded-2xl bg-card/80 p-2 text-primary">
                    <Brain size={16} aria-hidden />
                  </span>
                  <span className="mt-2 block text-sm font-bold">{t.name}</span>
                  <span className="text-[11px] text-muted-foreground">{t.blurb}</span>
                </button>
              ))}
            </div>
          )}

          {step === 8 && (
            <div className="mt-5 space-y-4">
              <div>
                <label htmlFor="signup-name" className="mb-1.5 block text-xs font-bold">Full name</label>
                <input
                  id="signup-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Doe"
                  className="w-full rounded-2xl border border-border/70 bg-background/70 px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
              <div>
                <label htmlFor="signup-email" className="mb-1.5 block text-xs font-bold">Email</label>
                <input
                  id="signup-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@school.edu"
                  className="w-full rounded-2xl border border-border/70 bg-background/70 px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
              <div>
                <label htmlFor="signup-password" className="mb-1.5 block text-xs font-bold">Password</label>
                <input
                  id="signup-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a password"
                  className="w-full rounded-2xl border border-border/70 bg-background/70 px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
              <div>
                <label htmlFor="signup-confirm-password" className="mb-1.5 block text-xs font-bold">Confirm password</label>
                <input
                  id="signup-confirm-password"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm password"
                  className="w-full rounded-2xl border border-border/70 bg-background/70 px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
              {error ? <p className="text-sm font-semibold text-destructive">{error}</p> : null}
            </div>
          )}
        </section>

        <div className="mt-6 flex items-center justify-between gap-3">
          <button
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0 || loading}
            className="inline-flex items-center gap-2 rounded-2xl bg-card/70 px-5 py-3 text-sm font-bold disabled:opacity-40"
          >
            <ArrowLeft size={15} aria-hidden /> Back
          </button>

          {last ? (
            <button
              onClick={async () => {
                setError(null);
                if (!name) {
                  setError("Please enter your full name.");
                  return;
                }
                if (!email || !password || !confirmPassword) {
                  setError("Please provide email and matching passwords.");
                  return;
                }
                if (password !== confirmPassword) {
                  setError("Passwords do not match.");
                  return;
                }
                setLoading(true);
                try {
                  const result = await supabase.auth.signUp({
                    email,
                    password,
                    options: {
                      data: {
                        full_name: name,
                        display_name: name,
                        name,
                      },
                    },
                  });
                  setLoading(false);
                  if (result.error) {
                    setError(result.error.message || "Signup failed");
                    return;
                  }
                  // If signup returned a user or session, navigate; otherwise inform user
                  if (result.data?.user || result.data?.session) {
                    router.navigate({ to: "/dashboard" });
                    return;
                  }
                  setError(
                    "Signup initiated. Check your email to complete verification, or check server logs if this keeps failing."
                  );
                } catch (err: any) {
                  setLoading(false);
                  // If Supabase client couldn't be created (missing env), surface a clear message
                  const msg = err?.message || String(err);
                  setError(
                    `Could not contact auth service: ${msg}. Ensure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are set.`
                  );
                }
              }}
              disabled={loading}
              className="btn-glow inline-flex items-center gap-2 rounded-2xl gradient-primary px-6 py-3 text-sm font-bold text-primary-foreground disabled:opacity-50"
            >
              {loading ? "Creating account…" : "Start studying"} <ArrowRight size={15} aria-hidden />
            </button>
          ) : (
            <button
              onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
              disabled={loading}
              className="btn-glow inline-flex items-center gap-2 rounded-2xl gradient-primary px-6 py-3 text-sm font-bold text-primary-foreground"
            >
              Continue <ArrowRight size={15} aria-hidden />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
