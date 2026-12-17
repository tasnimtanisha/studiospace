"use client";

import { useEffect } from "react";

import { authClient } from "@/lib/auth-client";
import { saveStoredUser } from "@/lib/auth-state";

/** Mirrors an active Better Auth (Google) session into `studiospace_user`. */
export default function BetterAuthSessionSync() {
  const { data: session, isPending } = authClient.useSession();

  useEffect(() => {
    if (isPending || !session?.user) return;
    const email = typeof session.user.email === "string" ? session.user.email : "";
    if (!email) return;

    saveStoredUser({
      id: session.user.id,
      name:
        (typeof session.user.name === "string" && session.user.name.trim()) ||
        (typeof session.user.email === "string" && session.user.email.split("@")[0]) ||
        "Account",
      email,
      role: "creator",
    });
  }, [session, isPending]);

  return null;
}
