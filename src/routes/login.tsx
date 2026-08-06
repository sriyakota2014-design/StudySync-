import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { FormEvent, useState } from "react";
import { ArrowRight, KeyRound, Lock, Mail, Sparkles } from "lucide-react";
import { Decorations } from "@/components/Decorations";
import { Mochi } from "@/components/Mochi";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Log in to StudySync" },
      { name: "description", content: "Sign in to StudySync to see today's homework, upcoming tests, grades, and your study streak." },
      { property: "og:title", content: "Log in to StudySync" },
      { property: "og:description", content: "Secure student sign-in for StudySync." },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "reset">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setMessage(null);
    setLoading(true);

    if (mode === "login") {
      const { error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      setLoading(false);
      if (authError) {
        setError(authError.message);
        return;
      }
      router.navigate({ to: "/dashboard" });
    } else {
      const { error: authError } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/login`,
      });
      setLoading(false);
      if (authError) {
        setError(authError.message);
        return;
      }
      setMessage("Password reset link sent. Check your email.");
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-5 py-12">
      <div className="pointer-events-none absolute inset-0 gradient-hero opacity-60" aria-hidden />
      <Decorations dense />

      <div className="relative z-10 w-full max-w-md animate-rise rounded-4xl glass p-7 sm:p-9">
        <Link to="/" className="flex items-center justify-center gap-2">
          <span className="rounded-2xl gradient-primary p-2 text-primary-foreground">
            <Sparkles size={16} aria-hidden />
          </span>
          <span className="font-display text-base font-bold">StudySync</span>
        </Link>

        <Mochi className="mx-auto mt-4 h-28 w-28 text-primary" floating />

        <h1 className="mt-3 text-center font-display text-2xl font-bold">
          {mode === "login" ? "Welcome back" : "Reset your password"}
        </h1>
        <p className="mt-2 text-center text-sm text-muted-foreground">
          {mode === "login"
            ? "Your homework, tests, and streak are waiting."
            : "We'll email you a secure link to choose a new password."}
        </p>

        <form className="mt-6 space-y-3" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="email" className="mb-1.5 block text-xs font-bold">Email</label>
            <div className="flex items-center gap-2 rounded-2xl border border-border/70 bg-card/80 px-3">
              <Mail size={15} className="text-muted-foreground" aria-hidden />
              <input
                id="email"
                type="email"
                required
                maxLength={255}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@school.edu"
                className="w-full bg-transparent py-3 text-sm outline-none"
              />
            </div>
          </div>

          {mode === "login" && (
            <div>
              <label htmlFor="password" className="mb-1.5 block text-xs font-bold">Password</label>
              <div className="flex items-center gap-2 rounded-2xl border border-border/70 bg-card/80 px-3">
                <Lock size={15} className="text-muted-foreground" aria-hidden />
                <input
                  id="password"
                  type="password"
                  required
                  maxLength={72}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-transparent py-3 text-sm outline-none"
                />
              </div>
            </div>
          )}

          {error ? (
            <p className="text-sm font-semibold text-destructive">{error}</p>
          ) : null}
          {message ? (
            <p className="text-sm font-semibold text-success-foreground">{message}</p>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="btn-glow mt-2 inline-flex w-full items-center justify-center gap-2 rounded-2xl gradient-primary px-5 py-3.5 text-sm font-bold text-primary-foreground disabled:opacity-50"
          >
            {mode === "login" ? (loading ? "Signing in…" : "Log In") : loading ? "Sending…" : "Send reset link"} <ArrowRight size={15} aria-hidden />
          </button>
        </form>

        <button
          onClick={() => setMode(mode === "login" ? "reset" : "login")}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 text-xs font-bold text-primary"
        >
          <KeyRound size={13} aria-hidden />
          {mode === "login" ? "Forgot your password?" : "Back to log in"}
        </button>

        <p className="mt-5 text-center text-xs text-muted-foreground">
          New here?{" "}
          <Link to="/onboarding" className="font-bold text-primary">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
