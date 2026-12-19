"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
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
import GoogleSignInButton from "@/components/auth/GoogleSignInButton";
import PasswordField from "@/components/auth/PasswordField";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;
const API_BASE_URL = "http://localhost:5000";

type DemoRole = "creator" | "studio-host";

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
  const router = useRouter();
  const [fields, setFields] = useState<RegisterFields>(initialFields);
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting">("idle");
  const [formError, setFormError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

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
    setSuccessMessage(null);
    setStatus("submitting");

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fields.name.trim(),
          email: fields.email.trim(),
          password: fields.password,
          role: fields.role,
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

      setSuccessMessage("Account created successfully. Redirecting to login...");
      router.push("/login");
    } catch (error) {
      setFormError(
        error instanceof Error
          ? error.message
          : "Unable to create the account. Please try again.",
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
          <UserPlus className="h-6 w-6" aria-hidden="true" />
        </span>
        <h1 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
          Create your account
        </h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Join StudioSpace to book spaces — or to list your own.
        </p>
      </div>

      <div className="mt-8">
        <GoogleSignInButton />
        <div className="my-6 flex items-center gap-3">
          <span className="h-px flex-1 bg-border" aria-hidden="true" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            or register with email
          </span>
          <span className="h-px flex-1 bg-border" aria-hidden="true" />
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-0">
        <div className="space-y-5">
          <AuthTextField
            id="name"
            label="Full name"
            value={fields.name}
            onChange={(value) => updateField("name", value)}
            icon={User}
            placeholder="Enter your name"
            autoComplete="name"
            error={errors.name}
            requiredIndicator={false}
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
            requiredIndicator={false}
          />

          <PasswordField
            id="password"
            label="Password"
            value={fields.password}
            onChange={(value) => updateField("password", value)}
            placeholder="Create password"
            autoComplete="new-password"
            hint={`Use at least ${MIN_PASSWORD_LENGTH} characters.`}
            error={errors.password}
            requiredIndicator={false}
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
            requiredIndicator={false}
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

        {successMessage && (
          <div
            role="status"
            className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-3 text-sm text-emerald-700 dark:text-emerald-400"
          >
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0"
              aria-hidden="true"
            />
            <p>{successMessage}</p>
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
          <span className="font-semibold text-foreground">Stored securely:</span>{" "}
          your details are sent to the StudioSpace API and saved in MongoDB.
          Passwords are hashed before storage.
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
