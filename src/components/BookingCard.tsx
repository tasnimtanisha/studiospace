"use client";

import { useState, type FormEvent } from "react";
import { CalendarDays, CheckCircle2, Clock, Sparkles } from "lucide-react";

import { formatBdt } from "@/lib/format";

type Feedback = {
  type: "success" | "error";
  message: string;
};

const START_HOURS = Array.from({ length: 12 }, (_, index) => index + 9);
const DURATIONS = [1, 2, 3, 4, 5, 6, 8];

function formatHour(hour: number) {
  const suffix = hour >= 12 ? "PM" : "AM";
  const display = hour % 12 === 0 ? 12 : hour % 12;
  return `${display}:00 ${suffix}`;
}

export default function BookingCard({
  studioTitle,
  hourlyRate,
}: {
  studioTitle: string;
  hourlyRate: number;
}) {
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("10:00");
  const [duration, setDuration] = useState(2);
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  const total = hourlyRate * duration;
  const startLabel = formatHour(Number(startTime.split(":")[0]));

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!date) {
      setFeedback({
        type: "error",
        message: "Please choose a date before booking.",
      });
      return;
    }

    const formattedDate = new Date(`${date}T00:00:00`).toLocaleDateString(
      "en-US",
      { weekday: "short", month: "short", day: "numeric", year: "numeric" },
    );

    setFeedback({
      type: "success",
      message: `Booking requested for ${studioTitle} on ${formattedDate} at ${startLabel} for ${duration} ${duration === 1 ? "hour" : "hours"} — total ${formatBdt(total)}. We'll email you to confirm.`,
    });
  }

  return (
    <aside className="lg:sticky lg:top-24" aria-labelledby="booking-heading">
      <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="booking-heading" className="text-lg font-semibold">
              Book this studio
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Reserve your session in a few clicks.
            </p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-amber-600 dark:text-amber-300">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            Instant
          </span>
        </div>

        <p className="mt-5 flex items-baseline gap-1.5">
          <span className="text-3xl font-bold tracking-tight">
            {formatBdt(hourlyRate)}
          </span>
          <span className="text-sm text-muted-foreground">/ hour</span>
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="booking-date"
              className="flex items-center gap-1.5 text-sm font-medium"
            >
              <CalendarDays
                className="h-4 w-4 text-amber-500 dark:text-amber-400"
                aria-hidden="true"
              />
              Date
            </label>
            <input
              id="booking-date"
              type="date"
              value={date}
              onChange={(event) => {
                setDate(event.target.value);
                setFeedback(null);
              }}
              className="mt-2 h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-400/30 dark:[color-scheme:dark]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="booking-time"
                className="flex items-center gap-1.5 text-sm font-medium"
              >
                <Clock
                  className="h-4 w-4 text-amber-500 dark:text-amber-400"
                  aria-hidden="true"
                />
                Start time
              </label>
              <select
                id="booking-time"
                value={startTime}
                onChange={(event) => {
                  setStartTime(event.target.value);
                  setFeedback(null);
                }}
                className="mt-2 h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-400/30"
              >
                {START_HOURS.map((hour) => {
                  const value = `${String(hour).padStart(2, "0")}:00`;
                  return (
                    <option key={value} value={value}>
                      {formatHour(hour)}
                    </option>
                  );
                })}
              </select>
            </div>

            <div>
              <label
                htmlFor="booking-duration"
                className="text-sm font-medium"
              >
                Duration
              </label>
              <select
                id="booking-duration"
                value={duration}
                onChange={(event) => {
                  setDuration(Number(event.target.value));
                  setFeedback(null);
                }}
                className="mt-2 h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-400/30"
              >
                {DURATIONS.map((hours) => (
                  <option key={hours} value={hours}>
                    {hours} {hours === 1 ? "hour" : "hours"}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 rounded-xl border border-amber-400/20 bg-amber-400/5 px-4 py-3">
            <div>
              <p className="text-sm font-semibold">Estimated total</p>
              <p className="text-xs text-muted-foreground">
                {duration} {duration === 1 ? "hour" : "hours"} ×{" "}
                {formatBdt(hourlyRate)}
              </p>
            </div>
            <p className="text-xl font-bold text-amber-600 dark:text-amber-400">
              {formatBdt(total)}
            </p>
          </div>

          <button
            type="submit"
            className="btn h-12 w-full gap-2 rounded-full border-0 bg-amber-400 text-sm font-semibold text-neutral-950 shadow-none transition hover:bg-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Book Studio
          </button>
        </form>

        {feedback && (
          <div
            role="status"
            aria-live="polite"
            className={[
              "mt-4 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm leading-6",
              feedback.type === "success"
                ? "border-amber-400/30 bg-amber-400/10 text-amber-700 dark:text-amber-300"
                : "border-red-400/30 bg-red-400/10 text-red-600 dark:text-red-300",
            ].join(" ")}
          >
            {feedback.type === "success" ? (
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0"
                aria-hidden="true"
              />
            ) : (
              <Clock
                className="mt-0.5 h-4 w-4 shrink-0"
                aria-hidden="true"
              />
            )}
            <span>{feedback.message}</span>
          </div>
        )}

        <p className="mt-5 text-xs leading-5 text-muted-foreground">
          No payment is taken now. Free cancellation up to 24 hours before your
          session.
        </p>
      </div>
    </aside>
  );
}
