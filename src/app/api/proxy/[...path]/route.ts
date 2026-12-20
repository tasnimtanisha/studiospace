import { createHmac, timingSafeEqual } from "node:crypto";
import { headers } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";

import { auth } from "@/lib/auth";

// Better Auth (and MongoDB) need the Node.js runtime.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const BACKEND_ORIGIN = (
  process.env.BACKEND_ORIGIN ||
  process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV === "development" ? "http://localhost:5000" : "")
).replace(/\/+$/, "");
const INTERNAL_API_SECRET =
  process.env.INTERNAL_API_SECRET || "studiospace-internal-secret";

const UNAUTHORIZED = { message: "Unauthorized. Please log in." };

type ProxyUser = { id: string; email: string; name: string };
type ProxyContext = { params: Promise<{ path: string[] }> };

function decodeBase64UrlJson(part: string): Record<string, unknown> | null {
  try {
    const parsed: unknown = JSON.parse(Buffer.from(part, "base64url").toString("utf8"));
    return typeof parsed === "object" && parsed !== null
      ? (parsed as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}

/**
 * Fallback authentication for clients that provide a signed Bearer JWT instead
 * of a Better Auth cookie. Uses the same shared secret as the Express API.
 */
function verifyBearerJwt(authHeader: string | null): ProxyUser | null {
  const match = typeof authHeader === "string" ? /^Bearer\s+(.+)$/i.exec(authHeader.trim()) : null;
  if (!match) return null;

  const parts = match[1].trim().split(".");
  if (parts.length !== 3) return null;

  const [headerB64, payloadB64, signatureB64] = parts;
  const header = decodeBase64UrlJson(headerB64);
  const payload = decodeBase64UrlJson(payloadB64);
  if (!header || !payload || header.alg !== "HS256") return null;
  if (typeof payload.exp === "number" && payload.exp <= Math.floor(Date.now() / 1000)) {
    return null;
  }

  let providedSignature: Buffer;
  try {
    providedSignature = Buffer.from(signatureB64, "base64url");
  } catch {
    return null;
  }
  const expectedSignature = createHmac("sha256", INTERNAL_API_SECRET)
    .update(`${headerB64}.${payloadB64}`)
    .digest();
  if (
    providedSignature.length !== expectedSignature.length ||
    !timingSafeEqual(providedSignature, expectedSignature)
  ) {
    return null;
  }

  const id =
    typeof payload.sub === "string"
      ? payload.sub.trim()
      : typeof payload.id === "string"
        ? payload.id.trim()
        : "";
  const email =
    typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";
  const name = typeof payload.name === "string" ? payload.name.trim() : "";

  if (!id && !email) return null;
  return { id, email, name };
}

async function resolveUser(requestHeaders: Headers): Promise<ProxyUser | null> {
  try {
    const session = await auth.api.getSession({ headers: requestHeaders });
    if (session?.user) {
      const id =
        typeof session.user.id === "string" ? session.user.id.trim() : "";
      const email =
        typeof session.user.email === "string"
          ? session.user.email.trim().toLowerCase()
          : "";
      const name =
        typeof session.user.name === "string" ? session.user.name.trim() : "";
      if (id || email) return { id, email, name };
    }
  } catch {
    // No (or an invalid) Better Auth session; try the Bearer JWT fallback.
  }

  return verifyBearerJwt(requestHeaders.get("authorization"));
}

async function handleProxy(
  request: NextRequest,
  context: ProxyContext,
): Promise<Response> {
  // Authenticate before touching the Express backend.
  const user = await resolveUser(await headers());
  if (!user) {
    return NextResponse.json(UNAUTHORIZED, { status: 401 });
  }

  const { path } = await context.params;
  const segments = Array.isArray(path) ? path : path ? [path] : [];
  if (
    segments.length === 0 ||
    segments.some(
      (segment) =>
        !segment ||
        segment === "." ||
        segment === ".." ||
        /[/\\?#]/.test(segment),
    )
  ) {
    return NextResponse.json({ message: "Invalid proxy path." }, { status: 400 });
  }

  // Only trusted, server-derived identity headers are forwarded. Client-supplied
  // x-user-* values are deliberately ignored.
  const forwardHeaders = new Headers({
    "x-internal-proxy-secret": INTERNAL_API_SECRET,
    "x-user-id": user.id,
    "x-user-email": user.email,
    "x-user-name": user.name,
    "content-type": "application/json",
    accept: "application/json",
  });

  const body =
    request.method === "GET" || request.method === "HEAD"
      ? undefined
      : await request.text();

  const upstreamUrl = new URL(
    `/api/${segments.map(encodeURIComponent).join("/")}${request.nextUrl.search}`,
    BACKEND_ORIGIN,
  );

  try {
    const upstream = await fetch(upstreamUrl, {
      method: request.method,
      headers: forwardHeaders,
      body: body || undefined,
      redirect: "error",
      cache: "no-store",
    });

    const responseHeaders = new Headers({
      "cache-control": "no-store",
    });
    const contentType = upstream.headers.get("content-type");
    if (contentType) responseHeaders.set("content-type", contentType);

    return new Response(upstream.body, {
      status: upstream.status,
      statusText: upstream.statusText,
      headers: responseHeaders,
    });
  } catch {
    return NextResponse.json(
      { message: "Unable to reach the booking service. Please try again." },
      { status: 502 },
    );
  }
}

export const GET = handleProxy;
export const POST = handleProxy;
export const PATCH = handleProxy;
export const DELETE = handleProxy;
