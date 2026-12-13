import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  CalendarClock,
  Users,
} from "lucide-react";

import Footer from "@/components/Footer";
import HostOnboardingForm from "./HostOnboardingForm";

export const metadata: Metadata = {
  title: "Become a Host | StudioSpace",
  description:
    "List your studio on StudioSpace. Reach verified creators across Dhaka, set your own BDT hourly rates, and earn from your space on your schedule.",
};

const benefits = [
  {
    icon: Banknote,
    title: "Earn Passive Income",
    description:
      "Turn quiet hours into real revenue. Set your own hourly rate in BDT and get paid for time your space would otherwise sit empty.",
    points: ["You control your price", "Earn from unused hours"],
  },
  {
    icon: Users,
    title: "Verified Creators",
    description:
      "Welcome trusted podcasters, photographers, musicians, and teams. Every booking comes with clear details so you know who’s using your space.",
    points: ["Real booking requests", "Clear guest details"],
  },
  {
    icon: CalendarClock,
    title: "Flexible Schedule & BDT Payouts",
    description:
      "Stay in control of your calendar, house rules, and availability. Host when it works for you and earn reliably in BDT.",
    points: ["Set your own availability", "Simple, reliable payouts"],
  },
];

const steps = [
  { number: "01", label: "Share your studio details" },
  { number: "02", label: "Set your rate & availability" },
  { number: "03", label: "Welcome your first creators" },
];

export default function BecomeAHostPage() {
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
              Become a host
            </p>
            <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Share your space.{" "}
              <span className="text-amber-400">Inspire creators.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-300 sm:text-lg">
              List your studio on StudioSpace and connect with Dhaka&apos;s
              growing community of podcasters, photographers, musicians, and
              filmmakers. You set the rules — we bring the bookings.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#list-your-studio"
                className="btn h-12 gap-2 rounded-full border-0 bg-amber-400 px-7 text-sm font-semibold text-neutral-950 shadow-none transition hover:bg-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a]"
              >
                List your studio
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/how-it-works"
                className="btn h-12 rounded-full border border-white/20 bg-transparent px-7 text-sm font-semibold text-white shadow-none transition hover:border-amber-400/60 hover:text-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                How it works
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
              {steps.map((step) => (
                <div key={step.number} className="flex items-center gap-3">
                  <span className="text-sm font-bold text-amber-400/70">
                    {step.number}
                  </span>
                  <span className="text-sm text-zinc-300">{step.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why host */}
        <section
          aria-labelledby="why-host-heading"
          className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-500 dark:text-amber-400">
              Why host on StudioSpace
            </p>
            <h2
              id="why-host-heading"
              className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl"
            >
              Your space has more to give
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">
              Whether it&apos;s a podcast room, a photo loft, or a full sound
              stage — StudioSpace helps you put it to work.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {benefits.map(({ icon: Icon, title, description, points }) => (
              <div
                key={title}
                className="group rounded-2xl border border-border bg-card p-6 transition duration-300 hover:border-amber-400/40 hover:shadow-lg hover:shadow-amber-400/5 sm:p-7"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-amber-400/10 text-amber-500 ring-1 ring-amber-400/20 dark:text-amber-400">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-semibold tracking-tight">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {description}
                </p>
                <ul className="mt-5 space-y-2.5">
                  {points.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-2.5 text-sm text-muted-foreground"
                    >
                      <BadgeCheck
                        className="h-4 w-4 shrink-0 text-amber-500 dark:text-amber-400"
                        aria-hidden="true"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Listing form */}
        <section
          id="list-your-studio"
          aria-labelledby="list-your-studio-heading"
          className="scroll-mt-24 border-y border-border/60 bg-muted/40"
        >
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-12">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-500 dark:text-amber-400">
                  List your studio
                </p>
                <h2
                  id="list-your-studio-heading"
                  className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl"
                >
                  Tell us about your space
                </h2>
                <p className="mt-4 text-sm leading-6 text-muted-foreground sm:text-base">
                  Share the basics and we&apos;ll help you get your studio in
                  front of creators looking for a place like yours.
                </p>

                <div className="mt-8 space-y-5">
                  <div className="flex gap-4">
                    <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-400/10 text-sm font-bold text-amber-600 ring-1 ring-amber-400/20 dark:text-amber-400">
                      1
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        Add your details
                      </p>
                      <p className="mt-1 text-sm leading-6 text-muted-foreground">
                        Name, category, location, and what makes your space
                        special.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-400/10 text-sm font-bold text-amber-600 ring-1 ring-amber-400/20 dark:text-amber-400">
                      2
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        Set your rate
                      </p>
                      <p className="mt-1 text-sm leading-6 text-muted-foreground">
                        Choose an hourly price in BDT that works for you.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-400/10 text-sm font-bold text-amber-600 ring-1 ring-amber-400/20 dark:text-amber-400">
                      3
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        Start hosting
                      </p>
                      <p className="mt-1 text-sm leading-6 text-muted-foreground">
                        Get discovered by creators across Dhaka and fill your
                        open hours.
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-8 text-sm text-muted-foreground">
                  Have questions?{" "}
                  <a
                    href="mailto:hello@studiospace.com.bd"
                    className="font-medium text-foreground underline decoration-amber-400/60 underline-offset-4 transition hover:text-amber-500 dark:hover:text-amber-400"
                  >
                    Talk to our team
                  </a>
                  .
                </p>
              </div>

              <HostOnboardingForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
