"use client";

import { useState } from "react";
import { AlertCircle, Loader2 } from "lucide-react";

import { authClient } from "@/lib/auth-client";

function GoogleIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 shrink-0"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="#4285F4"
        d="M23.52 12.27c0-.82-.07-1.6-.2-2.36H12v4.47h6.46a5.53 5.53 0 0 1-2.4 3.62v3.01h3.88c2.27-2.09 3.58-5.17 3.58-8.74Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.96-1.07 7.94-2.9l-3.88-3.01c-1.08.72-2.46 1.15-4.06 1.15-3.12 0-5.76-2.11-6.7-4.94H1.31v3.1A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6v-3.1H1.31a12 12 0 0 0 0 10.8l3.99-3.1Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.76c1.76 0 3.34.6 4.58 1.8l3.43-3.43C17.96 1.32 15.24 0 12 0A12 12 0 0 0 1.31 6.6l3.99 3.1C6.24 6.87 8.88 4.76 12 4.76Z"
      />
    </svg>
  );
}

export default function GoogleSignInButton() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSignIn() {
    if (isLoading) return;
    setIsLoading(true);
    setError(null);

    try {
      const result = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/",
      });

      if (result && "error" in result && result.error) {
        const message =
          typeof result.error.message === "string" && result.error.message
            ? result.error.message
            : "Google sign-in is not available right now. Please try again.";
        throw new Error(message);
      }
      // Better Auth redirects to Google on success; the session sync writes the
      // signed-in user into `studiospace_user` once the callback returns.
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to continue with Google. Please try again.",
      );
      setIsLoading(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={() => void handleSignIn()}
        disabled={isLoading}
        className="inline-flex h-11 w-full items-center justify-center gap-3 rounded-full border border-white/15 bg-[#111111] px-6 text-sm font-medium text-zinc-100 shadow-sm transition hover:border-amber-400/50 hover:bg-amber-400/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isLoading ? (
          <Loader2 className="h-5 w-5 animate-spin text-amber-400" aria-hidden="true" />
        ) : (
          <GoogleIcon />
        )}
        {isLoading ? "Connecting to Google..." : "Continue with Google"}
      </button>

      {error && (
        <div
          role="alert"
          aria-live="polite"
          className="mt-3 flex items-start gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs leading-5 text-red-500 dark:text-red-300"
        >
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
