import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  Clock,
  CreditCard,
  HandCoins,
  ShieldCheck,
  Sparkles,
  Timer,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Booking Guidelines | StudioSpace",
  description:
    "Clear booking guidelines for creators and studio hosts on StudioSpace — covering hourly minimums, payments, cancellations, studio care, and overtime.",
};

type Guideline = {
  icon: LucideIcon;
  title: string;
  description: string;
  creatorPoints: string[];
  hostPoints: string[];
};

const guidelines: Guideline[] = [
  {
    icon: Clock,
    title: "Booking & Hourly Minimums",
    description:
      "Bookings are made in hourly blocks so you only pay for the time you need.",
    creatorPoints: [
      "Check the studio’s minimum booking length (many spaces require 2 hours).",
      "Book a buffer for setup and teardown so your session isn’t rushed.",
      "Arrive on time — your booking starts and ends at the scheduled hours.",
    ],
    hostPoints: [
      "Set a clear minimum booking time and prep/turnaround buffer in your listing.",
      "Keep your calendar accurate to avoid double-bookings.",
      "Confirm any special access or setup instructions before the session.",
    ],
  },
  {
    icon: CreditCard,
    title: "Payment & Security Deposit",
    description:
      "Transparent pricing up front, with clear terms for deposits when required.",
    creatorPoints: [
      "Your total is calculated from the hourly rate and booked hours; any fees are shown before you confirm.",
      "Some studios require a refundable security deposit — the amount and terms are listed on the studio page.",
      "Keep your payment method and contact details up to date for a smooth check-in.",
    ],
    hostPoints: [
      "List your hourly rate, add-on fees, and deposit requirements clearly.",
      "Document the space condition before and after sessions when a deposit applies.",
      "Communicate any deposit deductions promptly and fairly, with evidence.",
    ],
  },
  {
    icon: CalendarClock,
    title: "Rescheduling & Cancellation Policy",
    description:
      "Plans change — policies are set per studio so expectations are clear.",
    creatorPoints: [
      "Review the studio’s reschedule/cancellation window before booking.",
      "If you need to change plans, notify the host as early as possible.",
      "Late cancellations or no-shows may be charged according to the studio policy.",
    ],
    hostPoints: [
      "Choose a fair cancellation policy and display it on your listing.",
      "Respond to reschedule requests quickly to help creators rebook.",
      "Apply your policy consistently to build trust and good reviews.",
    ],
  },
  {
    icon: Wrench,
    title: "Studio Care & Equipment Rules",
    description:
      "Treat every space like a shared creative home so it stays ready for the next shoot.",
    creatorPoints: [
      "Use equipment as instructed and report any issue to the host right away.",
      "Leave the space as you found it — reset furniture and remove your trash/props.",
      "Follow house rules on food, guests, noise, and restricted areas.",
    ],
    hostPoints: [
      "Provide clear house rules and basic operating instructions for gear.",
      "Inspect equipment regularly and note what’s included vs. add-on.",
      "Report damages or rule violations through the platform with photos and details.",
    ],
  },
  {
    icon: Timer,
    title: "Overtime Policy",
    description:
      "Respect scheduled end times so the next creator can start on time.",
    creatorPoints: [
      "Wrap up recording and teardown within your booked window.",
      "Need more time? Ask the host before your slot ends — extensions depend on availability.",
      "Unapproved overtime may be billed at the studio’s overtime rate.",
    ],
    hostPoints: [
      "State your overtime rate and grace period (if any) in your listing.",
      "Confirm extensions in advance so the calendar stays accurate.",
      "Be transparent about any overtime charges and when they apply.",
    ],
  },
];

const quickNotes = [
  {
    icon: ShieldCheck,
    label: "Respect the space",
    text: "Follow the host’s house rules and treat gear with care.",
  },
  {
    icon: HandCoins,
    label: "Transparent pricing",
    text: "Hourly rates and any fees are shown before you confirm.",
  },
  {
    icon: Sparkles,
    label: "Be on time",
    text: "Sessions start and end at the booked hours — include setup time.",
  },
];

export default function BookingGuidelinesPage() {
  return (
    <>
      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-border/60 bg-[#0a0a0a] text-white">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(251,191,36,0.18),_transparent_60%)]"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-20">
            <Link
              href="/how-it-works"
              className="inline-flex items-center gap-2 text-sm font-medium text-zinc-300 transition hover:text-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a] rounded-sm"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to How It Works
            </Link>

            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-amber-400">
              Booking guidelines
            </p>
            <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Clear rules for{" "}
              <span className="text-amber-400">smooth sessions.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-300 sm:text-lg">
              A few simple guidelines help creators and hosts have a great
              experience. Review the studio’s own listing for any space-specific
              policies before you book.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {quickNotes.map(({ icon: Icon, label, text }) => (
                <div
                  key={label}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-200"
                >
                  <Icon className="h-4 w-4 text-amber-400" aria-hidden="true" />
                  <span className="font-medium text-white">{label}</span>
                  <span className="hidden text-zinc-400 sm:inline">· {text}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Guidelines */}
        <section
          aria-labelledby="guidelines-heading"
          className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-500 dark:text-amber-400">
              For creators &amp; studio hosts
            </p>
            <h2
              id="guidelines-heading"
              className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl"
            >
              The essentials, at a glance
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">
              These platform-wide guidelines set a shared baseline. Individual
              studios may add their own rules — always check the listing.
            </p>
          </div>

          <div className="mt-12 space-y-6">
            {guidelines.map(
              ({ icon: Icon, title, description, creatorPoints, hostPoints }) => (
                <article
                  key={title}
                  className="rounded-2xl border border-border bg-card p-6 sm:p-8"
                >
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-400/10 text-amber-500 ring-1 ring-amber-400/20 dark:text-amber-400">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-xl font-semibold tracking-tight">
                        {title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-muted-foreground sm:text-base">
                        {description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-6 lg:grid-cols-2">
                    <div className="rounded-xl bg-muted/50 p-5">
                      <p className="text-xs font-semibold uppercase tracking-wide text-foreground">
                        For creators
                      </p>
                      <ul className="mt-4 space-y-3">
                        {creatorPoints.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-sm leading-6 text-muted-foreground"
                          >
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500 dark:bg-amber-400"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl bg-muted/50 p-5">
                      <p className="text-xs font-semibold uppercase tracking-wide text-foreground">
                        For studio hosts
                      </p>
                      <ul className="mt-4 space-y-3">
                        {hostPoints.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-sm leading-6 text-muted-foreground"
                          >
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500 dark:bg-amber-400"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              ),
            )}
          </div>

          <p className="mt-8 text-center text-sm text-muted-foreground">
            <span className="font-medium text-foreground">Note:</span> These
            guidelines are general. The studio’s listing and host confirmation
            provide the final, space-specific terms for your booking.
          </p>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-400 via-amber-300 to-amber-400 px-6 py-10 sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:py-12">
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/25 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-neutral-900/70">
                Ready to book?
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
                Find a studio that fits your next session.
              </h2>
              <p className="mt-3 text-sm leading-6 text-neutral-900/75 sm:text-base">
                Browse verified spaces across Dhaka, check the house rules, and
                book the hours you need with confidence.
              </p>
            </div>
            <div className="relative mt-6 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
              <Link
                href="/studios"
                className="btn h-11 gap-2 rounded-full border-0 bg-neutral-950 px-6 text-sm font-semibold text-white shadow-none transition hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 focus-visible:ring-offset-amber-300"
              >
                Browse Studios
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/how-it-works"
                className="btn h-11 rounded-full border border-neutral-950/20 bg-transparent px-6 text-sm font-semibold text-neutral-950 shadow-none transition hover:bg-neutral-950/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
              >
                How it works
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
