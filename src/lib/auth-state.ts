"use client";

import { useSyncExternalStore } from "react";

import { authClient } from "@/lib/auth-client";
import { clearDemoSession } from "@/lib/demo-session";

export const USER_STORAGE_KEY = "studiospace_user";
export const JWT_STORAGE_KEY = "studiospace_jwt_token";
const AUTH_CHANGE_EVENT = "studiospace:auth-change";
const USER_CHANGE_EVENT = "studiospace_user:change";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: "creator" | "studio-host";
};

function notifyAuthChange() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
  window.dispatchEvent(new Event(USER_CHANGE_EVENT));
}

// Cache the parsed snapshot so useSyncExternalStore receives a stable reference
// until the underlying localStorage value actually changes.
let cachedUserRaw: string | null | undefined;
let cachedUser: AuthUser | null = null;
// Stable server snapshot for useSyncExternalStore (must not be an inline literal).
const SERVER_USER_SNAPSHOT: AuthUser | null = null;

function readStoredUserRaw(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(USER_STORAGE_KEY);
  } catch {
    return null;
  }
}

function parseStoredUser(raw: string | null): AuthUser | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const id =
      typeof parsed.id === "string"
        ? parsed.id
        : typeof parsed._id === "string"
          ? parsed._id
          : "";
    const email = typeof parsed.email === "string" ? parsed.email.trim() : "";
    const name = typeof parsed.name === "string" ? parsed.name.trim() : "";
    if (!id || !email) return null;
    return {
      id,
      name: name || email.split("@")[0] || "Account",
      email,
      role: parsed.role === "studio-host" ? "studio-host" : "creator",
    };
  } catch {
    return null;
  }
}

export function readStoredUser(): AuthUser | null {
  const raw = readStoredUserRaw();
  // Return the cached object reference when the underlying raw string is unchanged.
  // This keeps useSyncExternalStore's getSnapshot stable and avoids infinite loops.
  if (cachedUserRaw === raw) return cachedUser;

  cachedUserRaw = raw;
  cachedUser = parseStoredUser(raw);
  return cachedUser;
}

export function saveStoredUser(user: AuthUser) {
  if (typeof window === "undefined") return;
  const nextRaw = JSON.stringify(user);
  const prevRaw = readStoredUserRaw();

  if (prevRaw === nextRaw) {
    // Value unchanged: warm the cache if needed, but don't notify subscribers.
    // This prevents redundant re-renders/loops when sync code re-saves the same user.
    if (cachedUserRaw !== nextRaw) {
      cachedUserRaw = nextRaw;
      cachedUser = parseStoredUser(nextRaw);
    }
    return;
  }

  try {
    window.localStorage.setItem(USER_STORAGE_KEY, nextRaw);
  } catch {
    // Storage may be unavailable; keep in-memory state in sync anyway.
  }
  // Update cache directly so subscribers see a stable reference for this value.
  cachedUserRaw = nextRaw;
  cachedUser = parseStoredUser(nextRaw);
  notifyAuthChange();
}

export function saveJwtToken(token: string) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(JWT_STORAGE_KEY, token);
  } catch {
    // Ignore storage errors.
  }
}

export function getJwtToken(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const token = window.localStorage.getItem(JWT_STORAGE_KEY);
    return token && token.trim() ? token.trim() : null;
  } catch {
    return null;
  }
}

/** Authorization header for the Next.js proxy (local email/password users). */
export function getAuthHeaders(): Record<string, string> {
  const token = getJwtToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export function clearAuthState() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(USER_STORAGE_KEY);
    window.localStorage.removeItem(JWT_STORAGE_KEY);
  } catch {
    // Ignore storage errors.
  }
  // Keep the cached snapshot coherent with the cleared storage value.
  cachedUserRaw = null;
  cachedUser = null;
  clearDemoSession();
  notifyAuthChange();
}

function subscribeAuthChange(onStoreChange: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(AUTH_CHANGE_EVENT, onStoreChange);
  window.addEventListener(USER_CHANGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(AUTH_CHANGE_EVENT, onStoreChange);
    window.removeEventListener(USER_CHANGE_EVENT, onStoreChange);
  };
}

function betterAuthUser(user: {
  id: string;
  name?: string | null;
  email?: string | null;
}): AuthUser | null {
  const email = typeof user.email === "string" ? user.email.trim() : "";
  if (!user.id || !email) return null;
  return {
    id: user.id,
    name:
      (typeof user.name === "string" && user.name.trim()) ||
      email.split("@")[0] ||
      "Account",
    email,
    role: "creator",
  };
}

/**
 * Single source of truth for the current user. A Better Auth (Google) session
 * wins over the localStorage user created by the Express JWT login.
 */
function getServerStoredUser(): AuthUser | null {
  return SERVER_USER_SNAPSHOT;
}

export function useAuthUser(): { user: AuthUser | null; isPending: boolean } {
  const storedUser = useSyncExternalStore(
    subscribeAuthChange,
    readStoredUser,
    getServerStoredUser,
  );
  const { data: session, isPending } = authClient.useSession();
  const sessionUser =
    isPending || !session?.user ? null : betterAuthUser(session.user);

  return {
    user: sessionUser ?? storedUser,
    isPending: isPending && !storedUser,
  };
}
