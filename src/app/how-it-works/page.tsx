import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Clapperboard,
  Clock,
  CreditCard,
  MapPin,
  MessageCircle,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";

import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "How It Works | StudioSpace",
  description:
    "See how StudioSpace helps creators discover and book production-ready studios by the hour, and helps hosts fill quiet hours with reliable bookings.",
};

type Step = {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
  details: string[];
};

const steps: Step[] = [
  {
    number: "01",
    title: "Discover Spaces",
    description:
      "Browse curated studios by category, location, and budget. Compare real photos, gear, capacity, and reviews before you commit.",
    icon: Search,
    details: [
      "Filter by podcast, photography, music, sound stage, and more.",
      "See transparent hourly rates, amenities, and house rules up front.",
      "Read verified reviews from other creators.",
    ],
  },
  {
    number: "02",
    title: "Book by the Hour",
    description:
      "Pick your date, choose your hours, and confirm your booking online. Clear pricing with no hidden fees and no back-and-forth calls.",
    icon: CalendarClock,
    details: [
      "Select the exact time block you need — pay only for the hours you use.",
      "Get instant confirmation and booking details in one place.",
      "Reschedule easily when plans change (see studio policy).",
    ],
  },
  {
    number: "03",
    title: "Show Up & Create",
    description:
      "Walk into a production-ready room with gear set up and a host on standby. Hit record, shoot the scene, or go live.",
    icon: Clapperboard,
    details: [
      "Arrive to a space that matches what you booked.",
      "Use the listed equipment and on-site amenities.",
      "Wrap up on time so the next creator can start smoothly.",
    ],
  },
];

const creatorTips = [
  {
    icon: Clock,
    title: "Book a buffer",
    text: "Add 15–30 minutes for setup and teardown so your shoot time stays stress-free.",
  },
  {
    icon: MapPin,
    title: "Check the location",
    text: "Review the address, parking, and load-in notes before you travel — especially for heavy gear.",
  },
  {
    icon: MessageCircle,
    title: "Message the host",
    text: "If you need a specific setup, confirm details with the host ahead of time.",
  },
  {
    icon: ShieldCheck,
    title: "Know the rules",
    text: "Every studio lists capacity, house rules, and what's included. A quick read avoids surprises.",
  },
];

const hostTips = [
  {
    icon: Sparkles,
    title: "Show it clearly",
    text: "Use bright, accurate photos and list your gear, capacity, and amenities honestly.",
  },
  {
    icon: CreditCard,
    title: "Price for value",
    text: "Set a competitive hourly rate and highlight what makes your space worth it.",
  },
  {
    icon: CalendarClock,
    title: "Keep availability updated",
    text: "An accurate calendar prevents double-bookings and builds trust with creators.",
  },
  {
    icon: Users,
    title: "Be a great host",
    text: "Fast replies and a ready-to-shoot space lead to better reviews and repeat bookings.",
  },
];



export default function HowItWorksPage() {
  return (
    <>
      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-border/60 bg-[#0a0a0a] text-white">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(251,191,36,0.18),_transparent_60%)]"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-400">
              How it works
            </p>
            <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              From idea to shoot day,{" "}
              <span className="text-amber-400">without the hassle.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-300 sm:text-lg">
              StudioSpace connects creators with production-ready spaces across
              Dhaka. Find the right room, book it by the hour, and focus on
              making something great.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/studios"
                className="btn h-12 gap-2 rounded-full border-0 bg-amber-400 px-7 text-sm font-semibold text-neutral-950 shadow-none transition hover:bg-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a]"
              >
                Explore Studios
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/booking-guidelines"
                className="btn h-12 rounded-full border border-white/20 bg-transparent px-7 text-sm font-semibold text-white shadow-none transition hover:border-amber-400/60 hover:text-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                Booking guidelines
              </Link>
            </div>
          </div>
        </section>

        {/* Steps */}
        <section
          aria-labelledby="steps-heading"
          className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-500 dark:text-amber-400">
              Three simple steps
            </p>
            <h2
              id="steps-heading"
              className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl"
            >
              Book a studio in minutes
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">
              No site visits, no negotiation, no surprises. Just the space you
              need, when you need it.
            </p>
          </div>

          <ol className="mt-12 space-y-6">
            {steps.map(({ number, title, description, icon: Icon, details }) => (
              <li
                key={number}
                className="group relative grid gap-6 rounded-2xl border border-border bg-card p-6 transition duration-300 hover:border-amber-400/40 hover:shadow-lg hover:shadow-amber-400/5 sm:p-8 lg:grid-cols-[auto_1fr] lg:gap-8"
              >
                <div className="flex items-start gap-4 lg:flex-col lg:items-center lg:gap-3 lg:pt-1">
                  <span
                    className="text-4xl font-bold tracking-tight text-amber-400/30 transition group-hover:text-amber-400/50 sm:text-5xl"
                    aria-hidden="true"
                  >
                    {number}
                  </span>
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-400/10 text-amber-500 ring-1 ring-amber-400/20 dark:text-amber-400">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                    <span className="sr-only">Step {number}: </span>
                    {title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
                    {description}
                  </p>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-3">
                    {details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-2.5 text-sm text-muted-foreground"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-amber-500 dark:text-amber-400"
                          aria-hidden="true"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Tips for creators & hosts */}
        <section
          aria-labelledby="tips-heading"
          className="border-y border-border/60 bg-muted/40"
        >
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-500 dark:text-amber-400">
                Helpful tips
              </p>
              <h2
                id="tips-heading"
                className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl"
              >
                Make every booking a great one
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">
                A little prep goes a long way — whether you&apos;re booking a
                space or hosting one.
              </p>
            </div>

            <div className="mt-10 grid gap-8 lg:grid-cols-2">
              <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/10 text-amber-500 ring-1 ring-amber-400/20 dark:text-amber-400">
                    <Clapperboard className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-semibold tracking-tight">
                    Tips for creators
                  </h3>
                </div>
                <ul className="mt-6 space-y-5">
                  {creatorTips.map(({ icon: Icon, title, text }) => (
                    <li key={title} className="flex gap-4">
                      <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          {title}
                        </p>
                        <p className="mt-1 text-sm leading-6 text-muted-foreground">
                          {text}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/10 text-amber-500 ring-1 ring-amber-400/20 dark:text-amber-400">
                    <Users className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-semibold tracking-tight">
                    Tips for studio hosts
                  </h3>
                </div>
                <ul className="mt-6 space-y-5">
                  {hostTips.map(({ icon: Icon, title, text }) => (
                    <li key={title} className="flex gap-4">
                      <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          {title}
                        </p>
                        <p className="mt-1 text-sm leading-6 text-muted-foreground">
                          {text}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Booking guidelines teaser */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-500 dark:text-amber-400">
                Booking guidelines
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                Know the rules before you book
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">
                Review the essentials on hourly minimums, payments, cancellations,
                studio care, and overtime — for both creators and hosts.
              </p>
            </div>
            <div className="shrink-0">
              <Link
                href="/booking-guidelines"
                className="btn h-11 gap-2 rounded-full border border-border bg-background px-6 text-sm font-semibold text-foreground shadow-none transition hover:border-amber-400/60 hover:text-amber-500 dark:hover:text-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                Read booking guidelines
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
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
                Ready when you are
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
                Find the perfect space for your next project.
              </h2>
              <p className="mt-3 text-sm leading-6 text-neutral-900/75 sm:text-base">
                Browse verified studios across Dhaka, compare real photos and
                gear, and book the time you need — all in one place.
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
                href="/become-a-host"
                className="btn h-11 rounded-full border border-neutral-950/20 bg-transparent px-6 text-sm font-semibold text-neutral-950 shadow-none transition hover:bg-neutral-950/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
              >
                Become a Host
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
