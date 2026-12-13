"use client";

import Link from "next/link";
import { useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  Building2,
  CheckCircle2,
  Clapperboard,
  Loader2,
  Mail,
  ShieldCheck,
  User,
  UserPlus,
  type LucideIcon,
} from "lucide-react";

import AuthTextField from "@/components/auth/AuthTextField";
import PasswordField from "@/components/auth/PasswordField";
import {
  clearDemoSession,
  getRoleLabel,
  saveDemoSession,
  type DemoRole,
} from "@/lib/demo-session";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;

type RegisterFields = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: DemoRole;
};

type RegisterErrors = Partial<Record<keyof RegisterFields, string>>;

type RoleOption = {
  value: DemoRole;
  label: string;
  description: string;
  icon: LucideIcon;
};

const ROLE_OPTIONS: RoleOption[] = [
  {
    value: "creator",
    label: "Creator",
    description: "Book studios by the hour",
    icon: Clapperboard,
  },
  {
    value: "studio-host",
    label: "Studio Host",
    description: "List and manage your space",
    icon: Building2,
  },
];

const initialFields: RegisterFields = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  role: "creator",
};

function validate(fields: RegisterFields): RegisterErrors {
  const errors: RegisterErrors = {};
  const name = fields.name.trim();
  const email = fields.email.trim();

  if (!name) {
    errors.name = "Full name is required.";
  } else if (name.length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }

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

  if (!fields.confirmPassword) {
    errors.confirmPassword = "Please confirm your password.";
  } else if (fields.confirmPassword !== fields.password) {
    errors.confirmPassword = "Passwords do not match.";
  }

  return errors;
}

export default function RegisterForm() {
  const [fields, setFields] = useState<RegisterFields>(initialFields);
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting">("idle");
  const [formError, setFormError] = useState<string | null>(null);
  const [session, setSession] = useState<{ name: string; email: string; role: DemoRole } | null>(
    null,
  );

  function clearFieldError(field: keyof RegisterFields) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
    setFormError(null);
  }

  function updateField(
    field: "name" | "email" | "password" | "confirmPassword",
    value: string,
  ) {
    setFields((prev) => ({ ...prev, [field]: value }));
    clearFieldError(field);
  }

  function updateRole(role: DemoRole) {
    setFields((prev) => ({ ...prev, role }));
    clearFieldError("role");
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

    // Demo only: simulate an account-creation round-trip, then persist a local session.
    await new Promise((resolve) => setTimeout(resolve, 900));

    const name = fields.name.trim();
    const email = fields.email.trim();
    const role = fields.role;
    saveDemoSession({ name, email, role });
    setSession({ name, email, role });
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
    const isHost = session.role === "studio-host";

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
          Account created
        </h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Welcome to StudioSpace,{" "}
          <span className="font-semibold text-foreground">{firstName}</span>.
          Your demo account is ready to use on this device.
        </p>

        <dl className="mt-6 grid gap-4 rounded-xl border border-border bg-muted/40 p-4 text-left">
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Name
            </dt>
            <dd className="mt-0.5 text-sm font-semibold text-foreground">
              {session.name}
            </dd>
          </div>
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
                {getRoleLabel(session.role)}
              </span>
            </dd>
          </div>
        </dl>

        <div className="mt-6 space-y-3">
          <Link
            href={isHost ? "/become-a-host" : "/studios"}
            className="btn h-11 w-full gap-2 rounded-full border-0 bg-amber-400 px-6 text-sm font-semibold text-neutral-950 shadow-none transition hover:bg-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {isHost ? "List your studio" : "Explore studios"}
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
          This is a front-end demo — no account data leaves this browser yet.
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
          <UserPlus className="h-6 w-6" aria-hidden="true" />
        </span>
        <h1 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
          Create your account
        </h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Join StudioSpace to book spaces — or to list your own.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-8">
        <div className="space-y-5">
          <AuthTextField
            id="name"
            label="Full name"
            value={fields.name}
            onChange={(value) => updateField("name", value)}
            icon={User}
            placeholder="e.g. Ayesha Rahman"
            autoComplete="name"
            error={errors.name}
          />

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
            placeholder="Create a password"
            autoComplete="new-password"
            hint={`Use at least ${MIN_PASSWORD_LENGTH} characters.`}
            error={errors.password}
          />

          <PasswordField
            id="confirmPassword"
            label="Confirm password"
            value={fields.confirmPassword}
            onChange={(value) => updateField("confirmPassword", value)}
            placeholder="Re-enter your password"
            autoComplete="new-password"
            hint="Re-enter the same password to confirm."
            error={errors.confirmPassword}
          />

          <fieldset>
            <legend className="block text-sm font-medium text-foreground">
              I&apos;m joining as{" "}
              <span
                className="text-amber-500 dark:text-amber-400"
                aria-hidden="true"
              >
                *
              </span>
            </legend>
            <div className="mt-2 grid gap-3 sm:grid-cols-2">
              {ROLE_OPTIONS.map(({ value, label, description, icon: Icon }) => (
                <label key={value} className="relative cursor-pointer">
                  <input
                    type="radio"
                    name="role"
                    value={value}
                    checked={fields.role === value}
                    onChange={() => updateRole(value)}
                    className="peer sr-only"
                  />
                  <span className="flex h-full items-start gap-3 rounded-xl border border-border bg-background p-3.5 transition hover:border-amber-400/50 peer-checked:border-amber-400 peer-checked:bg-amber-400/5 peer-focus-visible:ring-2 peer-focus-visible:ring-amber-400/40">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-400/10 text-amber-500 ring-1 ring-amber-400/20 dark:text-amber-400">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                        {label}
                        {fields.role === value && (
                          <CheckCircle2
                            className="h-4 w-4 text-amber-500 dark:text-amber-400"
                            aria-hidden="true"
                          />
                        )}
                      </span>
                      <span className="mt-0.5 block text-xs leading-5 text-muted-foreground">
                        {description}
                      </span>
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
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
              Creating account&hellip;
            </>
          ) : (
            <>
              Create account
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
          <span className="font-semibold text-foreground">Demo mode:</span> your
          session is stored in this browser only, so you can test the flow
          before real authentication is connected.
        </p>
      </div>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-foreground underline decoration-amber-400/60 underline-offset-4 transition hover:text-amber-500 dark:hover:text-amber-400"
        >
          Login
        </Link>
      </p>
    </div>
  );
}
