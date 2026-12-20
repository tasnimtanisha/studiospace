import type { DemoRole } from "@/lib/demo-session";

// Client-side env vars must be prefixed with NEXT_PUBLIC_ in Next.js.
// In production, default to same-origin (empty base) so we never leak localhost.
// For local dev against the standalone Express server, set NEXT_PUBLIC_API_URL
// (e.g. http://localhost:5000) or rely on the development default below.
export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL ??
  (process.env.NODE_ENV === "development" ? "http://localhost:5000" : "")
).replace(/\/$/, "");

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: DemoRole;
  createdAt?: string;
};

function isDemoRole(value: unknown): value is DemoRole {
  return value === "creator" || value === "studio-host";
}

function isAuthUser(value: unknown): value is AuthUser {
  if (typeof value !== "object" || value === null) return false;

  const { id, name, email, role } = value as Record<string, unknown>;
  return (
    typeof id === "string" &&
    typeof name === "string" &&
    typeof email === "string" &&
    isDemoRole(role)
  );
}

function errorMessage(payload: unknown, fallback: string): string {
  if (typeof payload !== "object" || payload === null) return fallback;

  const { message } = payload as Record<string, unknown>;
  return typeof message === "string" && message ? message : fallback;
}

/**
 * POSTs JSON to the Express auth API and returns the authenticated user.
 * Throws an Error with a user-safe message on network or API failures.
 */
export async function postAuth(
  path: string,
  body: Record<string, unknown>,
): Promise<AuthUser> {
  let response: Response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error(
      "Could not reach the server. Make sure the API is running and try again.",
    );
  }

  let payload: unknown = null;
  try {
    payload = await response.json();
  } catch {
    // Non-JSON responses fall back to the status-based message below.
  }

  if (!response.ok) {
    throw new Error(
      errorMessage(payload, `Request failed with status ${response.status}.`),
    );
  }

  const { user } = (payload ?? {}) as Record<string, unknown>;
  if (!isAuthUser(user)) {
    throw new Error("The server returned an unexpected response.");
  }

  return user;
}
