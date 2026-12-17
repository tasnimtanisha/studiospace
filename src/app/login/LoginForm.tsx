"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  AlertCircle,
  Aperture,
  ArrowRight,
  Loader2,
  Mail,
  ShieldCheck,
} from "lucide-react";

import AuthTextField from "@/components/auth/AuthTextField";
import GoogleSignInButton from "@/components/auth/GoogleSignInButton";
import PasswordField from "@/components/auth/PasswordField";
import { saveJwtToken, saveStoredUser } from "@/lib/auth-state";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;
const API_BASE_URL = "http://localhost:5000";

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

export default function LoginForm() {
  const router = useRouter();
  const [fields, setFields] = useState<LoginFields>(initialFields);
  const [errors, setErrors] = useState<LoginErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting">("idle");
  const [formError, setFormError] = useState<string | null>(null);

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

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: fields.email.trim(),
          password: fields.password,
        }),
      });

      let data: unknown = null;
      try {
        data = await response.json();
      } catch {
        // Non-JSON response; fall back to a status-based message below.
      }

      if (!response.ok) {
        const message =
          typeof data === "object" &&
          data !== null &&
          typeof (data as { message?: unknown }).message === "string" &&
          (data as { message: string }).message
            ? (data as { message: string }).message
            : `Request failed with status ${response.status}.`;
        throw new Error(message);
      }

      const payload = (data ?? {}) as Record<string, unknown>;
      const user = payload.user;
      if (typeof user !== "object" || user === null) {
        throw new Error("The server returned an unexpected response.");
      }

      const account = user as Record<string, unknown>;
      const id =
        typeof account.id === "string"
          ? account.id
          : typeof account._id === "string"
            ? account._id
            : "";
      const email = typeof account.email === "string" ? account.email : "";
      const name = typeof account.name === "string" ? account.name : "";
      if (!id || !email) {
        throw new Error("The server returned an unexpected response.");
      }

      saveStoredUser({
        id,
        email,
        name,
        role: account.role === "studio-host" ? "studio-host" : "creator",
      });
      if (typeof payload.token === "string" && payload.token) {
        saveJwtToken(payload.token);
      }
      router.push("/");
    } catch (error) {
      setFormError(
        error instanceof Error
          ? error.message
          : "Unable to sign in. Please try again.",
      );
      setStatus("idle");
    }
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

      <div className="mt-8">
        <GoogleSignInButton />
        <div className="my-6 flex items-center gap-3">
          <span className="h-px flex-1 bg-border" aria-hidden="true" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            or continue with email
          </span>
          <span className="h-px flex-1 bg-border" aria-hidden="true" />
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-0">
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
          <span className="font-semibold text-foreground">Secure sign-in:</span>{" "}
          use the email and password you registered with. Passwords are hashed
          before they are stored.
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
