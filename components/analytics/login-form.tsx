"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle, Lock } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { pageCopy } from "@/lib/page-copy";

export function LoginForm() {
  const { locale } = useLocale();
  const t = pageCopy[locale].admin;
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [checking, setChecking] = useState(false);
  // Lasts until the dashboard has replaced this form, so it never empties or unlocks in between.
  const [entering, startEntering] = useTransition();
  const busy = checking || entering;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy || !password) return;
    setChecking(true);
    setError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        startEntering(() => router.refresh());
        return;
      }
      const { error: code } = (await res.json().catch(() => ({}))) as {
        error?: string;
      };
      // Only a 401 means the password was wrong. Anything else (a 500 from an
      // outage, a 403) must not send the owner off to reset a correct password.
      setError(
        res.status === 401
          ? t.wrongPassword
          : code === "rate_limited"
            ? t.rate
            : code === "not_configured"
              ? t.missingPassword
              : t.serverError,
      );
    } catch {
      setError(t.network);
    } finally {
      setChecking(false);
    }
  }

  return (
    <form
      onSubmit={submit}
      className="glass mx-auto mt-24 max-w-sm rounded-[var(--radius-card)] p-6"
    >
      <div className="bg-accent/15 text-accent mb-4 grid h-10 w-10 place-items-center rounded-full">
        <Lock className="h-5 w-5" />
      </div>
      <h1 className="text-lg font-semibold tracking-tight">{t.loginTitle}</h1>
      <p className="text-muted mt-1 text-sm">{t.loginIntro}</p>

      {/* A username the browser can pair with the password, so password managers
          offer to save and fill it (there is only one account). */}
      <input type="text" name="username" autoComplete="username" value="admin" readOnly hidden />
      <input
        type="password"
        name="password"
        autoComplete="current-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        autoFocus
        readOnly={busy}
        aria-label={t.password}
        className="text-text border-border focus:border-accent/60 mt-5 w-full rounded-xl border bg-transparent px-3 py-2.5 text-sm outline-none"
      />
      {error && (
        <p role="alert" className="text-danger mt-2 text-sm">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={busy || !password}
        className="bg-accent text-accent-contrast mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-medium transition-opacity disabled:opacity-40 aria-busy:opacity-80"
        aria-busy={busy}
      >
        {busy && <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden />}
        {busy ? t.checking : t.signIn}
      </button>
    </form>
  );
}
