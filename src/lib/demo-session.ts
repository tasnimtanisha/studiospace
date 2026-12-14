"use client";

import { useSyncExternalStore } from "react";

export type DemoRole = "creator" | "studio-host";

export type DemoSession = {
  name: string;
  email: string;
  role: DemoRole;
  signedInAt: string;
};

const STORAGE_KEY = "studiospace:demo-session";
const CHANGE_EVENT = "studiospace:demo-session-change";

// Cache the parsed snapshot so useSyncExternalStore receives a stable reference
// until the underlying localStorage value actually changes.
let cachedRaw: string | null | undefined;
let cachedSession: DemoSession | null = null;

export function isDemoRole(value: unknown): value is DemoRole {
  return value === "creator" || value === "studio-host";
}

function parseSession(raw: string | null): DemoSession | null {
  if (!raw) return null;

  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) return null;

    const { name, email, role, signedInAt } = parsed as Record<string, unknown>;
    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      !isDemoRole(role)
    ) {
      return null;
    }

    return {
      name,
      email,
      role,
      signedInAt:
        typeof signedInAt === "string" ? signedInAt : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

function readRaw(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function notifyChange() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function getDemoSession(): DemoSession | null {
  const raw = readRaw();
  if (cachedRaw === raw) return cachedSession;

  cachedRaw = raw;
  cachedSession = parseSession(raw);
  return cachedSession;
}

export function saveDemoSession(input: {
  name: string;
  email: string;
  role: DemoRole;
}): DemoSession {
  const session: DemoSession = {
    ...input,
    signedInAt: new Date().toISOString(),
  };

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  } catch {
    // Storage may be unavailable (private mode, quota, etc.) — the UI still works.
  }

  cachedRaw = undefined;
  notifyChange();
  return session;
}

export function clearDemoSession() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors.
  }

  cachedRaw = undefined;
  notifyChange();
}

function subscribe(onStoreChange: () => void) {
  if (typeof window === "undefined") return () => {};

  const handleChange = () => onStoreChange();
  window.addEventListener(CHANGE_EVENT, handleChange);
  window.addEventListener("storage", handleChange);

  return () => {
    window.removeEventListener(CHANGE_EVENT, handleChange);
    window.removeEventListener("storage", handleChange);
  };
}

export function useDemoSession(): DemoSession | null {
  return useSyncExternalStore(subscribe, getDemoSession, () => null);
}

export function getRoleLabel(role: DemoRole): string {
  return role === "studio-host" ? "Studio Host" : "Creator";
}
