"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut, Mail, Shield, User } from "lucide-react";

import { clearDemoSession, getRoleLabel, type DemoRole } from "@/lib/demo-session";

type StoredUser = {
  name?: string;
  email?: string;
  role?: DemoRole | string;
};

function readStoredUser(): StoredUser | null {
  try {
    const raw = localStorage.getItem("studiospace_user");
    if (!raw) return null;
    const parsed = JSON.parse(raw) as unknown;
    if (typeof parsed !== "object" || parsed === null) return null;
    return parsed as StoredUser;
  } catch {
    return null;
  }
}

function formatRole(role: unknown): string {
  if (role === "creator" || role === "studio-host") return getRoleLabel(role);
  if (typeof role === "string" && role.trim()) {
    return role
      .replace(/[-_]+/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());
  }
  return "Member";
}

function initialsFor(name: string, email: string) {
  const source = name.trim() || email.trim();
  const parts = source.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function ProfilePage() {
  const router = useRouter();
  const [user] = useState<StoredUser | null | undefined>(() => {
    if (typeof window === "undefined") return undefined;
    return readStoredUser();
  });

  useEffect(() => {
    if (user === null) {
      router.replace("/login");
    }
  }, [user, router]);

  const handleLogout = () => {
    try {
      localStorage.removeItem("studiospace_user");
    } catch {
      // ignore storage errors
    }
    clearDemoSession();
    router.push("/login");
  };

  if (!user) {
    return (
      <main className="flex flex-1 items-center justify-center bg-background px-4 py-16">
        <p className="text-sm text-muted-foreground">Loading profile...</p>
      </main>
    );
  }

  const name = (user.name || "").trim() || "StudioSpace User";
  const email = (user.email || "").trim() || "No email on file";
  const role = formatRole(user.role);

  return (
    <main className="relative flex-1 overflow-hidden bg-background">
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(251,191,36,0.12),transparent_70%)]"
        aria-hidden="true"
      />

      <div className="mx-auto flex w-full max-w-3xl flex-col px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-500 dark:text-amber-400">
            Your account
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Profile
          </h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Manage your StudioSpace account details.
          </p>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-xl shadow-black/5 sm:p-8">
          <div
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-amber-400/0 via-amber-400 to-amber-400/0"
            aria-hidden="true"
          />

          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <span className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-amber-400 text-lg font-bold text-neutral-950 ring-4 ring-amber-400/15">
                {initialsFor(name, email)}
              </span>
              <div className="min-w-0">
                <p className="truncate text-xl font-semibold text-foreground">
                  {name}
                </p>
                <p className="mt-1 inline-flex items-center rounded-full bg-amber-400/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-amber-600 ring-1 ring-amber-400/25 dark:text-amber-400">
                  {role}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex h-11 items-center justify-center gap-2 self-start rounded-full border border-border bg-background px-5 text-sm font-semibold text-foreground transition hover:border-amber-400/60 hover:text-amber-500 dark:hover:text-amber-400 sm:self-auto"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              Logout
            </button>
          </div>

          <div className="mt-8 grid gap-4 border-t border-border pt-6">
            <div className="flex items-start gap-4 rounded-xl border border-border bg-muted/30 px-4 py-4">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-400/10 text-amber-500 ring-1 ring-amber-400/20 dark:text-amber-400">
                <User className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Full name
                </p>
                <p className="mt-1 truncate text-sm font-medium text-foreground sm:text-base">
                  {name}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-xl border border-border bg-muted/30 px-4 py-4">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-400/10 text-amber-500 ring-1 ring-amber-400/20 dark:text-amber-400">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Email address
                </p>
                <p className="mt-1 truncate text-sm font-medium text-foreground sm:text-base">
                  {email}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-xl border border-border bg-muted/30 px-4 py-4">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-400/10 text-amber-500 ring-1 ring-amber-400/20 dark:text-amber-400">
                <Shield className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Role
                </p>
                <p className="mt-1 truncate text-sm font-medium text-foreground sm:text-base">
                  {role}
                </p>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          Signed in as <span className="font-medium text-foreground">{email}</span>
        </p>
      </div>
    </main>
  );
}
