import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  CalendarDays,
  Home,
  Sparkles,
  User,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { Decorations } from "@/components/Decorations";
import { Mochi } from "@/components/Mochi";

const NAV: { to: string; label: string; Icon: LucideIcon }[] = [
  { to: "/dashboard", label: "Home", Icon: Home },
  { to: "/calendar", label: "Calendar", Icon: CalendarDays },
  { to: "/learn", label: "Learn", Icon: BookOpen },
  { to: "/tutor", label: "AI Tutor", Icon: Sparkles },
  { to: "/profile", label: "Profile", Icon: User },
];

export function AppShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <div className="relative min-h-screen bg-background">
      <Decorations className="opacity-40" />

      {/* Desktop sidebar */}
      <aside className="fixed left-0 top-0 z-20 hidden h-screen w-64 flex-col border-r border-border/60 bg-sidebar/80 backdrop-blur-xl px-4 py-6 lg:flex">
        <Link to="/" className="flex items-center gap-2 px-2">
          <span className="rounded-2xl gradient-primary p-2 text-primary-foreground">
            <Sparkles size={18} />
          </span>
          <span className="font-display text-lg font-bold">StudySync</span>
        </Link>

        <nav className="mt-8 flex flex-col gap-1">
          {NAV.map(({ to, label, Icon }) => (
            <Link
              key={to}
              to={to}
              className="flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold text-sidebar-foreground/75 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              activeProps={{
                className:
                  "flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold bg-sidebar-accent text-sidebar-accent-foreground",
              }}
            >
              <Icon size={18} aria-hidden />
              {label}
            </Link>
          ))}
        </nav>

        <div className="mt-auto rounded-3xl bg-primary-soft/60 p-4 text-center">
          <Mochi className="mx-auto h-24 w-24 text-primary" floating />
          <p className="mt-1 text-xs font-semibold text-primary">
            &ldquo;You&rsquo;re 42 minutes from today&rsquo;s goal!&rdquo;
          </p>
        </div>
      </aside>

      <main className="relative pb-28 lg:pb-12 lg:pl-64">
        <header className="sticky top-0 z-10 border-b border-border/50 bg-background/70 px-5 py-4 backdrop-blur-xl sm:px-8">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h1 className="font-display text-xl font-bold sm:text-2xl">{title}</h1>
              {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
            </div>
            <Link to="/" className="lg:hidden">
              <span className="sr-only">StudySync home</span>
              <span className="inline-flex rounded-2xl gradient-primary p-2 text-primary-foreground">
                <Sparkles size={18} aria-hidden />
              </span>
            </Link>
          </div>
        </header>

        <div className="animate-rise px-5 py-6 sm:px-8">{children}</div>
      </main>

      {/* Mobile bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-30 border-t border-border/60 bg-card/85 backdrop-blur-xl lg:hidden">
        <ul className="mx-auto flex max-w-md items-stretch justify-between px-3 py-2">
          {NAV.map(({ to, label, Icon }) => (
            <li key={to} className="flex-1">
              <Link
                to={to}
                className="flex flex-col items-center gap-1 rounded-2xl py-2 text-[11px] font-semibold text-muted-foreground transition-colors"
                activeProps={{
                  className:
                    "flex flex-col items-center gap-1 rounded-2xl py-2 text-[11px] font-semibold text-primary bg-primary-soft/50",
                }}
              >
                <Icon size={20} aria-hidden />
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
