import { BookOpen, CalendarDays, Flame, Home, Sparkles, User } from "lucide-react";

/** Premium phone mockup showing a peek at the StudySync dashboard. */
export function PhoneMockup() {
  return (
    <div className="relative mx-auto w-[290px] animate-float-slower sm:w-[320px]">
      <div className="absolute -inset-6 rounded-4xl bg-primary/20 blur-3xl" aria-hidden />
      <div className="relative rounded-4xl border border-border/60 bg-foreground/90 p-3 shadow-lift">
        <div className="relative overflow-hidden rounded-3xl bg-background">
          <div className="flex items-center justify-center pt-3" aria-hidden>
            <div className="h-5 w-24 rounded-full bg-foreground/85" />
          </div>

          <div className="space-y-3 px-4 pt-4 pb-3">
            <div>
              <p className="text-xs text-muted-foreground">Good morning</p>
              <p className="font-display text-lg font-semibold">Hi there</p>
            </div>

            <div className="glass rounded-2xl p-3">
              <div className="flex items-center gap-2">
                <span className="rounded-xl bg-primary-soft p-1.5 text-primary">
                  <BookOpen size={15} />
                </span>
                <p className="text-xs font-semibold">Homework due today</p>
              </div>
              <p className="mt-2 text-[11px] text-muted-foreground">Linear equations worksheet</p>
              <div className="mt-2 h-1.5 rounded-full bg-muted">
                <div className="h-full w-2/3 rounded-full gradient-primary" />
              </div>
            </div>

            <div className="rounded-2xl bg-accent/70 p-3">
              <div className="flex items-center gap-2">
                <span className="rounded-xl bg-background/70 p-1.5 text-accent-foreground">
                  <CalendarDays size={15} />
                </span>
                <p className="text-xs font-semibold text-accent-foreground">Upcoming test</p>
              </div>
              <p className="mt-2 text-[11px] text-accent-foreground/80">Math · Thursday · Slope</p>
            </div>

            <div className="rounded-2xl bg-success/70 p-3">
              <div className="flex items-center gap-2">
                <span className="rounded-xl bg-background/70 p-1.5 text-success-foreground">
                  <Flame size={15} />
                </span>
                <p className="text-xs font-semibold text-success-foreground">Study streak</p>
              </div>
              <p className="mt-1 font-display text-xl font-bold text-success-foreground">12 days</p>
            </div>
          </div>

          <div className="flex items-center justify-around border-t border-border/70 bg-card/80 px-3 py-3">
            {[Home, CalendarDays, BookOpen, Sparkles, User].map((Icon, i) => (
              <Icon
                key={i}
                size={18}
                className={i === 0 ? "text-primary" : "text-muted-foreground"}
                aria-hidden
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
