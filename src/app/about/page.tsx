import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  Building2,
  CalendarCheck,
  Headphones,
  HeartHandshake,
  MapPin,
  Sparkles,
  Star,
  type LucideIcon,
} from "lucide-react";

import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About Us | StudioSpace",
  description:
    "Learn about StudioSpace — our mission to connect creators across Dhaka with verified, production-ready creative spaces you can book by the hour.",
};

type Stat = {
  icon: LucideIcon;
  value: string;
  label: string;
  note: string;
};

const stats: Stat[] = [
  {
    icon: Building2,
    value: "15+",
    label: "Verified Studios",
    note: "Hand-checked spaces across Dhaka",
  },
  {
    icon: Sparkles,
    value: "5",
    label: "Creative Categories",
    note: "Podcast, photo, music, stage & more",
  },
  {
    icon: CalendarCheck,
    value: "500+",
    label: "Bookings",
    note: "Sessions hosted through StudioSpace",
  },
  {
    icon: Star,
    value: "4.9/5",
    label: "Average Rating",
    note: "From creators who booked with us",
  },
];

type Value = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const values: Value[] = [
  {
    icon: Banknote,
    title: "Transparent BDT Hourly Rates",
    description:
      "What you see is what you pay. Every studio lists clear hourly pricing in BDT, so you can plan your budget with confidence — no hidden fees, no surprises at checkout.",
  },
  {
    icon: CalendarCheck,
    title: "Instant Booking",
    description:
      "Skip the back-and-forth calls. Pick your slot, confirm your booking, and get ready to create. It’s the fastest way to lock in a professional space in Dhaka.",
  },
  {
    icon: Headphones,
    title: "Pro Equipment & Acoustics",
    description:
      "From treated podcast rooms to fully lit photo sets, our studios are built for real production. Walk in to gear that works and spaces that sound and look the part.",
  },
];

const commitments = [
  "Verified, production-ready spaces you can trust",
  "Clear pricing and policies before you book",
  "A growing community of creators and hosts across Dhaka",
  "Support that helps every session run smoothly",
];

export default function AboutPage() {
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
              About StudioSpace
            </p>
            <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Built to help Dhaka&apos;s creators{" "}
              <span className="text-amber-400">make more.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-300 sm:text-lg">
              StudioSpace connects creators across Dhaka with verified creative
              spaces — from podcast suites and photo studios to music rooms and
              sound stages. Our mission is simple: make it easy to find,
              book, and create in a space that&apos;s ready when you are.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-zinc-300">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-amber-400" aria-hidden="true" />
                Based in Dhaka, Bangladesh
              </span>
              <span className="inline-flex items-center gap-2">
                <BadgeCheck className="h-4 w-4 text-amber-400" aria-hidden="true" />
                Verified spaces, real reviews
              </span>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section
          aria-labelledby="stats-heading"
          className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-500 dark:text-amber-400">
              At a glance
            </p>
            <h2
              id="stats-heading"
              className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl"
            >
              A growing home for creative work
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">
              We&apos;re building the easiest way to book creative spaces in Dhaka —
              one session at a time.
            </p>
          </div>

          <dl className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map(({ icon: Icon, value, label, note }) => (
              <div
                key={label}
                className="rounded-2xl border border-border bg-card p-6 text-center"
              >
                <span className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400/10 text-amber-500 ring-1 ring-amber-400/20 dark:text-amber-400">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <dt className="mt-4 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  {label}
                </dt>
                <dd className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  <span className="text-amber-500 dark:text-amber-400">{value}</span>
                </dd>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{note}</p>
              </div>
            ))}
          </dl>
        </section>

        {/* Mission + commitments */}
        <section
          aria-labelledby="mission-heading"
          className="border-y border-border/60 bg-muted/40"
        >
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-500 dark:text-amber-400">
                Our mission
              </p>
              <h2
                id="mission-heading"
                className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl"
              >
                Creative spaces should be easy to access
              </h2>
              <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
                Too many great ideas get delayed by the hassle of finding a place
                to create. StudioSpace removes the friction — no endless calls, no
                unclear pricing, no guesswork. We bring trusted studios and
                talented creators together on one platform, so you can spend less
                time searching and more time producing.
              </p>
              <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
                For studio owners, we turn empty hours into opportunity. List your
                space, set your own rates, and welcome the next wave of Dhaka&apos;s
                creators through your door.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/10 text-amber-500 ring-1 ring-amber-400/20 dark:text-amber-400">
                  <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-semibold tracking-tight">
                  What we stand for
                </h3>
              </div>
              <ul className="mt-6 space-y-4">
                {commitments.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <BadgeCheck
                      className="mt-0.5 h-5 w-5 shrink-0 text-amber-500 dark:text-amber-400"
                      aria-hidden="true"
                    />
                    <span className="text-sm leading-6 text-muted-foreground">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Core values / Why choose */}
        <section
          aria-labelledby="values-heading"
          className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-500 dark:text-amber-400">
              Why choose StudioSpace
            </p>
            <h2
              id="values-heading"
              className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl"
            >
              Made for the way creators work
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">
              The details matter when you&apos;re on the clock. We built StudioSpace
              around the things creators and hosts care about most.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {values.map(({ icon: Icon, title, description }) => (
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
              </div>
            ))}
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
                Ready to create?
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
                Your next great session starts with the right space.
              </h2>
              <p className="mt-3 text-sm leading-6 text-neutral-900/75 sm:text-base">
                Explore verified studios across Dhaka or see how booking works in
                just a few simple steps.
              </p>
            </div>
            <div className="relative mt-6 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
              <Link
                href="/studios"
                className="btn h-11 gap-2 rounded-full border-0 bg-neutral-950 px-6 text-sm font-semibold text-white shadow-none transition hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 focus-visible:ring-offset-amber-300"
              >
                Explore Studios
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/how-it-works"
                className="btn h-11 rounded-full border border-neutral-950/20 bg-transparent px-6 text-sm font-semibold text-neutral-950 shadow-none transition hover:bg-neutral-950/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
              >
                How It Works
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
