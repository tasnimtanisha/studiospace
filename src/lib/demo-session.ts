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
// Stable server snapshot for useSyncExternalStore (must not be an inline literal).
const SERVER_SESSION_SNAPSHOT: DemoSession | null = null;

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
  // Return the cached object reference when the underlying raw string is unchanged.
  // This keeps useSyncExternalStore's getSnapshot stable and avoids infinite loops.
  if (cachedRaw === raw) return cachedSession;

  cachedRaw = raw;
  cachedSession = parseSession(raw);
  return cachedSession;
}

function getServerDemoSession(): DemoSession | null {
  return SERVER_SESSION_SNAPSHOT;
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
  const nextRaw = JSON.stringify(session);
  const prevRaw = readRaw();

  if (prevRaw === nextRaw) {
    cachedRaw = nextRaw;
    cachedSession = session;
    return session;
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, nextRaw);
  } catch {
    // Storage may be unavailable (private mode, quota, etc.) — the UI still works.
  }

  cachedRaw = nextRaw;
  cachedSession = session;
  notifyChange();
  return session;
}

export function clearDemoSession() {
  const prevRaw = readRaw();
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors.
  }

  // Keep the cached snapshot coherent with the cleared storage value.
  cachedRaw = null;
  cachedSession = null;
  if (prevRaw !== null) notifyChange();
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
  return useSyncExternalStore(subscribe, getDemoSession, getServerDemoSession);
}

export function getRoleLabel(role: DemoRole): string {
  return role === "studio-host" ? "Studio Host" : "Creator";
}
