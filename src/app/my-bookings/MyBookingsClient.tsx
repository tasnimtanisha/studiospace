"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  Clock,
  Hourglass,
  Loader2,
  MapPin,
  X,
} from "lucide-react";

type StoredUser = {
  id?: unknown;
  _id?: unknown;
  name?: unknown;
  email?: unknown;
};

type SessionUser = {
  id: string;
  name: string;
  email: string;
};

type Booking = {
  id: string;
  studioId: string;
  studioTitle: string;
  bookingDate: string;
  startTime: string;
  endTime: string;
  durationHours: number;
  status: string;
  createdAt?: string | null;
};

const API_BASE_URL = "http://localhost:5000";

function readStoredUser(): SessionUser | null {
  try {
    const raw = localStorage.getItem("studiospace_user");
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredUser;
    const id =
      typeof parsed.id === "string"
        ? parsed.id
        : typeof parsed._id === "string"
          ? parsed._id
          : "";
    const name = typeof parsed.name === "string" ? parsed.name.trim() : "";
    const email = typeof parsed.email === "string" ? parsed.email.trim() : "";
    if (!id || !email) return null;
    return { id, name: name || "Creator", email };
  } catch {
    return null;
  }
}

function formatDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return value || "Date TBD";
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function isValidTime(value: string) {
  return /^([01]\d|2[0-3]):([0-5]\d)$/.test(value);
}

function formatTime(value: string) {
  if (!isValidTime(value)) return "Time slot scheduled";
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(value);
  if (!match) return "Time slot scheduled";
  const hour = Number(match[1]);
  const minute = match[2];
  const suffix = hour >= 12 ? "PM" : "AM";
  const displayHour = hour % 12 === 0 ? 12 : hour % 12;
  return `${displayHour}:${minute} ${suffix}`;
}

function formatTimeRange(startTime: string, endTime: string) {
  if (!isValidTime(startTime) || !isValidTime(endTime)) {
    return "Time slot scheduled";
  }
  return `${formatTime(startTime)} - ${formatTime(endTime)}`;
}

function statusClasses(status: string) {
  const normalized = status.toLowerCase();
  if (normalized === "confirmed") {
    return "border-amber-400/30 bg-amber-400/10 text-amber-600 dark:text-amber-300";
  }
  if (normalized === "cancelled" || normalized === "canceled") {
    return "border-red-400/30 bg-red-400/10 text-red-600 dark:text-red-300";
  }
  if (normalized === "completed") {
    return "border-emerald-400/30 bg-emerald-400/10 text-emerald-600 dark:text-emerald-300";
  }
  return "border-border bg-muted text-muted-foreground";
}

function normalizeBooking(value: unknown): Booking | null {
  if (typeof value !== "object" || value === null) return null;
  const v = value as Record<string, unknown>;
  const id = typeof v.id === "string" ? v.id : "";
  const studioTitle =
    typeof v.studioTitle === "string" && v.studioTitle.trim()
      ? v.studioTitle
      : "Studio";
  const bookingDate = typeof v.bookingDate === "string" ? v.bookingDate : "";
  const startTime = typeof v.startTime === "string" ? v.startTime : "";
  const endTime = typeof v.endTime === "string" ? v.endTime : "";
  const durationHours =
    typeof v.durationHours === "number" && Number.isFinite(v.durationHours)
      ? v.durationHours
      : 0;
  const status =
    typeof v.status === "string" && v.status.trim() ? v.status : "confirmed";
  const studioId = typeof v.studioId === "string" ? v.studioId : "";
  const createdAt = typeof v.createdAt === "string" ? v.createdAt : null;

  if (!id && !bookingDate && !studioTitle) return null;

  return {
    id: id || `${studioId}-${bookingDate}-${startTime}`,
    studioId,
    studioTitle,
    bookingDate,
    startTime,
    endTime,
    durationHours,
    status,
    createdAt,
  };
}

export default function MyBookingsClient() {
  const router = useRouter();
  const [user, setUser] = useState<SessionUser | null | undefined>(undefined);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [pendingCancelId, setPendingCancelId] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    const stored = readStoredUser();
    setUser(stored);
    if (!stored) {
      router.replace("/login");
    }
  }, [router]);

  useEffect(() => {
    if (!user) return;

    const controller = new AbortController();

    async function loadBookings(currentUser: SessionUser) {
      setLoading(true);
      setError(null);
      try {
        const params = new URLSearchParams({
          userId: currentUser.id,
          userEmail: currentUser.email,
        });
        const response = await fetch(
          `${API_BASE_URL}/api/bookings?${params.toString()}`,
          { signal: controller.signal },
        );

        let payload: unknown = null;
        try {
          payload = await response.json();
        } catch {
          // fall back below
        }

        if (!response.ok) {
          const message =
            typeof payload === "object" &&
            payload !== null &&
            typeof (payload as { message?: unknown }).message === "string"
              ? (payload as { message: string }).message
              : `Failed to load bookings (status ${response.status}).`;
          throw new Error(message);
        }

        const rawBookings =
          typeof payload === "object" &&
          payload !== null &&
          Array.isArray((payload as { bookings?: unknown }).bookings)
            ? ((payload as { bookings: unknown[] }).bookings ?? [])
            : [];

        const normalized = rawBookings
          .map(normalizeBooking)
          .filter((b): b is Booking => b !== null);

        setBookings(normalized);
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
        const isNetworkError =
          err instanceof TypeError && /fetch/i.test(err.message);
        setError(
          isNetworkError
            ? "Could not reach the server. Make sure the API is running and try again."
            : err instanceof Error
              ? err.message
              : "Unable to load bookings. Please try again.",
        );
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void loadBookings(user);

    return () => controller.abort();
  }, [user]);

  const total = bookings.length;
  const headingNote = useMemo(() => {
    if (loading) return "Loading your bookings...";
    if (total === 0) return "No bookings yet.";
    return `${total} ${total === 1 ? "booking" : "bookings"} total`;
  }, [loading, total]);

  function openCancelDialog(bookingId: string) {
    if (cancellingId) return;
    const target = bookings.find((b) => b.id === bookingId);
    if (!target || target.status.toLowerCase() === "cancelled") return;
    setError(null);
    setPendingCancelId(bookingId);
  }

  async function confirmCancelBooking(bookingId: string) {
    if (!user || cancellingId) return;

    const target = bookings.find((b) => b.id === bookingId);
    if (!target || target.status.toLowerCase() === "cancelled") {
      setPendingCancelId(null);
      return;
    }

    const previousStatus = target.status;
    setError(null);
    setCancellingId(bookingId);
    // Update UI immediately so the status displays as cancelled.
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: "cancelled" } : b)),
    );

    try {
      const params = new URLSearchParams({
        userId: user.id,
        userEmail: user.email,
      });
      const response = await fetch(
        `${API_BASE_URL}/api/bookings/${encodeURIComponent(bookingId)}/cancel?${params.toString()}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId: user.id, userEmail: user.email }),
        },
      );

      let payload: unknown = null;
      try {
        payload = await response.json();
      } catch {
        // fall back below
      }

      if (!response.ok) {
        const message =
          typeof payload === "object" &&
          payload !== null &&
          typeof (payload as { message?: unknown }).message === "string"
            ? (payload as { message: string }).message
            : `Failed to cancel booking (status ${response.status}).`;

        // If it was already cancelled server-side, keep UI cancelled.
        if (response.status === 409 && /already cancelled/i.test(message)) {
          setPendingCancelId(null);
          setSuccessMessage("Booking cancelled");
          return;
        }
        throw new Error(message);
      }

      setPendingCancelId(null);
      setSuccessMessage("Booking cancelled");

      const updated =
        typeof payload === "object" && payload !== null
          ? (payload as { booking?: unknown }).booking
          : null;
      if (typeof updated === "object" && updated !== null) {
        const u = updated as Record<string, unknown>;
        const nextStatus =
          typeof u.status === "string" && u.status ? u.status : "cancelled";
        setBookings((prev) =>
          prev.map((b) =>
            b.id === bookingId ? { ...b, status: nextStatus } : b,
          ),
        );
      }
    } catch (err) {
      // Revert optimistic update on failure.
      setBookings((prev) =>
        prev.map((b) =>
          b.id === bookingId ? { ...b, status: previousStatus } : b,
        ),
      );
      const isNetworkError =
        err instanceof TypeError && /fetch/i.test(err.message);
      setError(
        isNetworkError
          ? "Could not reach the server. Make sure the API is running and try again."
          : err instanceof Error
            ? err.message
            : "Unable to cancel the booking. Please try again.",
      );
    } finally {
      setCancellingId(null);
    }
  }

  useEffect(() => {
    if (!successMessage) return;
    const timer = window.setTimeout(() => setSuccessMessage(null), 4500);
    return () => window.clearTimeout(timer);
  }, [successMessage]);

  const pendingBooking = pendingCancelId
    ? bookings.find((b) => b.id === pendingCancelId) ?? null
    : null;

  if (user === undefined) {
    return (
      <div className="flex min-h-[240px] items-center justify-center rounded-2xl border border-border bg-card">
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin text-amber-500" aria-hidden="true" />
          Checking your session...
        </div>
      </div>
    );
  }

  if (user === null) {
    return (
      <div className="flex min-h-[240px] items-center justify-center rounded-2xl border border-border bg-card">
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin text-amber-500" aria-hidden="true" />
          Redirecting to login...
        </div>
      </div>
    );
  }

  return (
    <>
      {successMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed inset-x-4 top-20 z-[60] mx-auto flex max-w-md items-center gap-3 rounded-2xl border border-amber-400/30 bg-[#0f0f0f]/95 px-4 py-3 text-sm text-amber-100 shadow-2xl shadow-black/40 backdrop-blur-xl sm:inset-x-auto sm:right-6"
        >
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-400/15 text-amber-400 ring-1 ring-amber-400/30">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="flex-1 font-medium">{successMessage}</span>
          <button
            type="button"
            onClick={() => setSuccessMessage(null)}
            aria-label="Dismiss notification"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full text-amber-100/60 transition hover:bg-white/5 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      <div className="space-y-6">
        <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Signed in as</p>
          <p className="mt-1 text-lg font-semibold text-foreground">
            {user.name}
            <span className="ml-2 text-sm font-normal text-muted-foreground">
              ({user.email})
            </span>
          </p>
          <p className="mt-2 text-sm text-muted-foreground">{headingNote}</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="rounded-xl border border-amber-400/20 bg-amber-400/10 px-4 py-3 text-center">
            <p className="text-xs font-semibold uppercase tracking-wide text-amber-600 dark:text-amber-300">
              Total bookings
            </p>
            <p className="mt-1 text-2xl font-bold text-foreground">{total}</p>
          </div>
          <Link
            href="/studios"
            className="inline-flex h-11 items-center justify-center rounded-full bg-amber-400 px-5 text-sm font-semibold text-neutral-950 transition hover:bg-amber-300"
          >
            Book a studio
          </Link>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm leading-6 text-red-600 dark:text-red-300"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {loading ? (
        <div className="grid gap-4 md:grid-cols-2">
          {[0, 1].map((item) => (
            <div
              key={item}
              className="animate-pulse rounded-2xl border border-border bg-card p-5"
            >
              <div className="h-5 w-2/3 rounded bg-muted" />
              <div className="mt-4 h-4 w-1/2 rounded bg-muted" />
              <div className="mt-2 h-4 w-1/3 rounded bg-muted" />
              <div className="mt-6 h-9 w-24 rounded-full bg-muted" />
            </div>
          ))}
        </div>
      ) : bookings.length === 0 && !error ? (
        <div className="rounded-2xl border border-dashed border-border bg-card px-6 py-12 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400/10 text-amber-500 ring-1 ring-amber-400/30">
            <CalendarDays className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-foreground">
            No bookings yet
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
            When you book a studio, your reservation details will show up here.
          </p>
          <Link
            href="/studios"
            className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-amber-400 px-5 text-sm font-semibold text-neutral-950 transition hover:bg-amber-300"
          >
            Explore studios
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {bookings.map((booking) => (
            <article
              key={booking.id}
              className="relative rounded-2xl border border-border bg-card p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
                    Studio booking
                  </p>
                  <h2 className="mt-2 truncate text-lg font-semibold text-foreground">
                    {booking.studioTitle}
                  </h2>
                </div>
                <span
                  className={[
                    "inline-flex shrink-0 items-center rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide",
                    statusClasses(booking.status),
                  ].join(" ")}
                >
                  {booking.status}
                </span>
              </div>

              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <CalendarDays
                    className="h-4 w-4 shrink-0 text-amber-500 dark:text-amber-400"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="sr-only">Date</dt>
                    <dd className="font-medium text-foreground">
                      {formatDate(booking.bookingDate)}
                    </dd>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-muted-foreground">
                  <Clock
                    className="h-4 w-4 shrink-0 text-amber-500 dark:text-amber-400"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="sr-only">Time</dt>
                    <dd className="text-foreground">
                      {formatTime(booking.startTime)} - {formatTime(booking.endTime)}
                    </dd>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-muted-foreground">
                  <Hourglass
                    className="h-4 w-4 shrink-0 text-amber-500 dark:text-amber-400"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="sr-only">Duration</dt>
                    <dd className="text-foreground">
                      {booking.durationHours}{" "}
                      {booking.durationHours === 1 ? "hour" : "hours"}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
                {booking.studioId ? (
                  <Link
                    href={`/studios/${encodeURIComponent(booking.studioId)}`}
                    className="text-sm font-medium text-amber-600 transition hover:text-amber-500 dark:text-amber-400"
                  >
                    View studio
                  </Link>
                ) : (
                  <span />
                )}

                {booking.status.toLowerCase() !== "cancelled" &&
                booking.status.toLowerCase() !== "canceled" ? (
                  <button
                    type="button"
                    onClick={() => openCancelDialog(booking.id)}
                    disabled={cancellingId === booking.id}
                    className="inline-flex h-9 items-center justify-center rounded-full border border-red-400/30 bg-red-400/10 px-4 text-xs font-semibold text-red-600 transition hover:bg-red-400/15 disabled:cursor-not-allowed disabled:opacity-70 dark:text-red-300"
                  >
                    {cancellingId === booking.id ? (
                      <>
                        <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                        Cancelling...
                      </>
                    ) : (
                      "Cancel Booking"
                    )}
                  </button>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      )}
      </div>

      {pendingBooking && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 backdrop-blur-md"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !cancellingId) {
              setPendingCancelId(null);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cancel-booking-title"
            aria-describedby="cancel-booking-description"
            className="w-full max-w-md rounded-2xl border border-amber-400/20 bg-[#0f0f0f]/95 p-6 text-white shadow-2xl shadow-black/60 ring-1 ring-white/5 backdrop-blur-xl"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-400/10 text-amber-400 ring-1 ring-amber-400/30">
                <AlertCircle className="h-5 w-5" aria-hidden="true" />
              </span>
              <button
                type="button"
                onClick={() => setPendingCancelId(null)}
                disabled={Boolean(cancellingId)}
                aria-label="Close dialog"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-zinc-400 transition hover:bg-white/5 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <h2
              id="cancel-booking-title"
              className="mt-5 text-xl font-bold tracking-tight"
            >
              Cancel this booking?
            </h2>
            <p
              id="cancel-booking-description"
              className="mt-2 text-sm leading-6 text-zinc-400"
            >
              This will cancel your reservation. You can review the studio again
              before confirming.
            </p>

            <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-amber-400/80">
                Booking summary
              </p>
              <p className="mt-2 truncate text-sm font-semibold text-white">
                {pendingBooking.studioTitle}
              </p>
              <p className="mt-1 text-sm text-zinc-400">
                {formatDate(pendingBooking.bookingDate)} · {formatTimeRange(pendingBooking.startTime, pendingBooking.endTime)}
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-2 sm:flex-row-reverse">
              <button
                type="button"
                onClick={() => void confirmCancelBooking(pendingBooking.id)}
                disabled={Boolean(cancellingId)}
                className="inline-flex h-11 flex-1 items-center justify-center rounded-full border border-amber-400/30 bg-amber-400 font-semibold text-neutral-950 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {cancellingId === pendingBooking.id ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                    Cancelling...
                  </>
                ) : (
                  "Yes, Cancel Booking"
                )}
              </button>
              <button
                type="button"
                onClick={() => setPendingCancelId(null)}
                disabled={Boolean(cancellingId)}
                className="inline-flex h-11 flex-1 items-center justify-center rounded-full border border-white/15 px-4 text-sm font-medium text-zinc-200 transition hover:border-amber-400/50 hover:text-amber-400 disabled:cursor-not-allowed disabled:opacity-70"
              >
                Keep Booking
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
