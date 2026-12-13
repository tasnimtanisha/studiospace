"use client";

import Link from "next/link";
import { useState } from "react";
import {
  AlertCircle,
  Aperture,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Mail,
  ShieldCheck,
} from "lucide-react";

import AuthTextField from "@/components/auth/AuthTextField";
import PasswordField from "@/components/auth/PasswordField";
import { clearDemoSession, getRoleLabel, saveDemoSession } from "@/lib/demo-session";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;

type LoginFields = {
  email: string;
  password: string;
};

type LoginErrors = Partial<Record<keyof LoginFields, string>>;

const initialFields: LoginFields = { email: "", password: "" };

function validate(fields: LoginFields): LoginErrors {
  const errors: LoginErrors = {};
  const email = fields.email.trim();

  if (!email) {
    errors.email = "Email is required.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!fields.password) {
    errors.password = "Password is required.";
  } else if (fields.password.length < MIN_PASSWORD_LENGTH) {
    errors.password = `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`;
  }

  return errors;
}

function displayNameFromEmail(email: string): string {
  const local = email.split("@")[0] ?? "";
  const words = local.split(/[._-]+/).filter(Boolean);
  if (words.length === 0) return "Creator";

  return words
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default function LoginForm() {
  const [fields, setFields] = useState<LoginFields>(initialFields);
  const [errors, setErrors] = useState<LoginErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting">("idle");
  const [formError, setFormError] = useState<string | null>(null);
  const [session, setSession] = useState<{ name: string; email: string } | null>(
    null,
  );

  function updateField(field: keyof LoginFields, value: string) {
    setFields((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
    setFormError(null);
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const nextErrors = validate(fields);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setFormError("Please fix the highlighted fields and try again.");
      return;
    }

    setErrors({});
    setFormError(null);
    setStatus("submitting");

    // Demo only: simulate an auth round-trip, then persist a local session.
    await new Promise((resolve) => setTimeout(resolve, 800));

    const email = fields.email.trim();
    const name = displayNameFromEmail(email);
    saveDemoSession({ name, email, role: "creator" });
    setSession({ name, email });
    setStatus("idle");
  }

  function handleUseAnotherAccount() {
    clearDemoSession();
    setSession(null);
    setFields(initialFields);
    setErrors({});
    setFormError(null);
  }

  if (session) {
    const firstName = session.name.trim().split(/\s+/)[0] || "there";

    return (
      <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 text-center shadow-xl shadow-black/5 sm:p-8">
        <div
          className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-400/0 via-emerald-400 to-emerald-400/0"
          aria-hidden="true"
        />
        <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 ring-1 ring-emerald-500/20 dark:text-emerald-400">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </span>
        <h1 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
          You&apos;re signed in
        </h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Welcome back,{" "}
          <span className="font-semibold text-foreground">{firstName}</span>.
          Your demo session is saved on this device.
        </p>

        <dl className="mt-6 grid gap-4 rounded-xl border border-border bg-muted/40 p-4 text-left">
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Email
            </dt>
            <dd className="mt-0.5 truncate text-sm font-semibold text-foreground">
              {session.email}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Account type
            </dt>
            <dd className="mt-1">
              <span className="inline-flex items-center rounded-full border border-amber-400/20 bg-amber-400/10 px-2.5 py-0.5 text-xs font-semibold text-amber-700 dark:text-amber-300">
                {getRoleLabel("creator")}
              </span>
            </dd>
          </div>
        </dl>

        <div className="mt-6 space-y-3">
          <Link
            href="/studios"
            className="btn h-11 w-full gap-2 rounded-full border-0 bg-amber-400 px-6 text-sm font-semibold text-neutral-950 shadow-none transition hover:bg-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Continue to Studios
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={handleUseAnotherAccount}
            className="btn h-11 w-full gap-2 rounded-full border border-border bg-background px-6 text-sm font-semibold text-foreground shadow-none transition hover:border-amber-400/60 hover:text-amber-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 dark:hover:text-amber-400"
          >
            Use a different account
          </button>
        </div>

        <p className="mt-4 text-xs leading-5 text-muted-foreground">
          This is a front-end demo — no real authentication has happened yet.
        </p>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-xl shadow-black/5 sm:p-8">
      <div
        className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-amber-400/0 via-amber-400 to-amber-400/0"
        aria-hidden="true"
      />

      <div className="text-center">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400/10 text-amber-500 ring-1 ring-amber-400/30 dark:text-amber-400">
          <Aperture className="h-6 w-6" aria-hidden="true" />
        </span>
        <h1 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
          Welcome back
        </h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Sign in to book studios, manage sessions, and keep creating.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-8">
        <div className="space-y-5">
          <AuthTextField
            id="email"
            label="Email"
            type="email"
            value={fields.email}
            onChange={(value) => updateField("email", value)}
            icon={Mail}
            placeholder="you@example.com"
            autoComplete="email"
            error={errors.email}
          />
          <PasswordField
            id="password"
            label="Password"
            value={fields.password}
            onChange={(value) => updateField("password", value)}
            placeholder="Your password"
            autoComplete="current-password"
            hint={`At least ${MIN_PASSWORD_LENGTH} characters.`}
            error={errors.password}
          />
        </div>

        {formError && (
          <div
            role="alert"
            className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-3 text-sm text-red-600 dark:text-red-400"
          >
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0"
              aria-hidden="true"
            />
            <p>{formError}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn mt-6 h-11 w-full gap-2 rounded-full border-0 bg-amber-400 px-6 text-sm font-semibold text-neutral-950 shadow-none transition hover:bg-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Signing in&hellip;
            </>
          ) : (
            <>
              Sign in
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </form>

      <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-dashed border-border bg-muted/40 px-3.5 py-3 text-xs leading-5 text-muted-foreground">
        <ShieldCheck
          className="mt-0.5 h-4 w-4 shrink-0 text-amber-500 dark:text-amber-400"
          aria-hidden="true"
        />
        <p>
          <span className="font-semibold text-foreground">Demo mode:</span> use
          any email and a password of 8+ characters. Your session is stored in
          this browser only.
        </p>
      </div>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Don&apos;t have an account?{" "}
        <Link
          href="/register"
          className="font-semibold text-foreground underline decoration-amber-400/60 underline-offset-4 transition hover:text-amber-500 dark:hover:text-amber-400"
        >
          Register
        </Link>
      </p>
    </div>
  );
}
