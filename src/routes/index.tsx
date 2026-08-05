import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Brain,
  CalendarDays,
  Flame,
  GraduationCap,
  LineChart,
  Layers,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import { Decorations } from "@/components/Decorations";
import { Mochi } from "@/components/Mochi";
import { PhoneMockup } from "@/components/PhoneMockup";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "StudySync — Learn Smarter. Stress Less." },
      {
        name: "description",
        content:
          "Organize homework, prepare for tests, chat with AI tutors, track grades, and build better study habits — all in one beautiful app for students.",
      },
      { property: "og:title", content: "StudySync — Learn Smarter. Stress Less." },
      {
        property: "og:description",
        content:
          "Homework, tests, AI tutors, grades, and study streaks in one cozy, student-friendly study app.",
      },
    ],
  }),
  component: Landing,
});

const FEATURES = [
  { Icon: CalendarDays, title: "Homework Calendar", body: "Weekly and monthly views with color-coded subjects, priorities, and reminders." },
  { Icon: Brain, title: "AI Homework Helper", body: "Upload a photo, PDF, or text and get hints and step-by-step teaching — never just answers." },
  { Icon: BookOpen, title: "Learn Every Subject", body: "Math, science, Spanish, CS, ELA, history, art, speaking, and drama lesson hubs." },
  { Icon: Layers, title: "AI Flashcards & Quizzes", body: "Turn notes, PDFs, and slides into flashcards and quizzes with explanations." },
  { Icon: LineChart, title: "Grades & Progress", body: "Track assignments, tests, trends, study time, and grade goals at a glance." },
  { Icon: Trophy, title: "Seasonal Challenges", body: "Limited-time themed events with badges, Mochi outfits, and sticker packs." },
];

function Landing() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[620px] gradient-hero opacity-70" aria-hidden />
      <Decorations dense />

      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <Link to="/" className="flex items-center gap-2">
          <span className="rounded-2xl gradient-primary p-2 text-primary-foreground">
            <Sparkles size={18} aria-hidden />
          </span>
          <span className="font-display text-lg font-bold">StudySync</span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-semibold text-foreground/75 md:flex">
          <a href="#features" className="transition-colors hover:text-primary">Features</a>
          <Link to="/parents" className="transition-colors hover:text-primary">Parents</Link>
          <a href="#about" className="transition-colors hover:text-primary">About</a>
        </nav>

        <Link
          to="/login"
          className="btn-glow rounded-2xl border border-border/70 bg-card/70 px-4 py-2 text-sm font-bold text-foreground backdrop-blur"
        >
          Log In
        </Link>
      </header>

      <section className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-5 pt-8 pb-20 sm:px-8 lg:grid-cols-2 lg:pt-16">
        <div className="animate-rise">
          <span className="inline-flex items-center gap-2 rounded-full bg-card/70 px-3 py-1.5 text-xs font-bold text-primary backdrop-blur">
            <Flame size={14} aria-hidden /> Built for middle & high school
          </span>
          <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.08] sm:text-5xl lg:text-6xl">
            Learn Smarter. <span className="text-gradient">Stress Less.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Organize homework, prepare for tests, chat with AI tutors, track grades, and build
            better study habits—all in one beautiful app.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/onboarding"
              className="btn-glow inline-flex items-center gap-2 rounded-2xl gradient-primary px-6 py-3.5 text-sm font-bold text-primary-foreground shadow-soft"
            >
              Create Account <ArrowRight size={16} aria-hidden />
            </Link>
            <Link
              to="/dashboard"
              className="btn-glow inline-flex items-center gap-2 rounded-2xl border border-border/70 bg-card/70 px-6 py-3.5 text-sm font-bold backdrop-blur"
            >
              Explore <GraduationCap size={16} aria-hidden />
            </Link>
          </div>

          <div className="mt-10 flex items-center gap-4 rounded-3xl glass p-4">
            <Mochi className="h-20 w-20 shrink-0 text-primary" floating />
            <p className="text-sm font-semibold text-foreground/80">
              &ldquo;Hi, I&rsquo;m Mochi! I&rsquo;ll keep you company, cheer you on, and remind you
              about tests before they sneak up.&rdquo;
            </p>
          </div>
        </div>

        <div className="relative">
          <PhoneMockup />
        </div>
      </section>

      <section id="features" className="relative z-10 mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <h2 className="font-display text-3xl font-bold sm:text-4xl">Everything in one cozy place</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          A calm, organized study space that grows with you — from tonight&rsquo;s homework to next
          month&rsquo;s finals.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ Icon, title, body }) => (
            <article key={title} className="card-lift rounded-3xl glass p-6">
              <span className="inline-flex rounded-2xl bg-primary-soft p-3 text-primary">
                <Icon size={20} aria-hidden />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="relative z-10 mx-auto max-w-6xl px-5 pb-24 sm:px-8">
        <div className="grid gap-6 rounded-4xl glass p-8 lg:grid-cols-2 lg:p-12">
          <div>
            <h2 className="font-display text-3xl font-bold">Made for students, trusted by families</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              StudySync teaches instead of answering. Tutors give hints, ask questions, and walk
              through the reasoning so students actually understand the material. Parents get
              progress, not private conversations.
            </p>
            <Link
              to="/parents"
              className="btn-glow mt-6 inline-flex items-center gap-2 rounded-2xl bg-card px-5 py-3 text-sm font-bold"
            >
              <Users size={16} aria-hidden /> See the Parent Portal
            </Link>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {[
              { Icon: ShieldCheck, label: "Private AI chats stay private" },
              { Icon: Brain, label: "Hints before answers, always" },
              { Icon: Trophy, label: "Streaks and seasonal rewards" },
              { Icon: LineChart, label: "Weekly parent reports" },
            ].map(({ Icon, label }) => (
              <li key={label} className="flex items-start gap-3 rounded-3xl bg-card/70 p-4">
                <span className="rounded-xl bg-success p-2 text-success-foreground">
                  <Icon size={16} aria-hidden />
                </span>
                <span className="text-sm font-semibold">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="relative z-10 border-t border-border/60 px-5 py-8 text-center text-xs text-muted-foreground sm:px-8">
        StudySync · Learn Smarter. Stress Less.
      </footer>
    </div>
  );
}
