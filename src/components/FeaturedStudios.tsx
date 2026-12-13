import Link from "next/link";
import { ArrowRight } from "lucide-react";

import StudioCard from "@/components/StudioCard";
import { studiosData } from "@/data/studios";

export default function FeaturedStudios() {
  return (
    <section
      id="featured-studios"
      aria-labelledby="featured-studios-heading"
      className="border-y border-border/60 bg-muted/40"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-500 dark:text-amber-400">
              Handpicked spaces
            </p>
            <h2
              id="featured-studios-heading"
              className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl"
            >
              Featured studios in Dhaka
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">
              Production-ready rooms trusted by podcasters, photographers, and
              film crews. Transparent hourly pricing, no back-and-forth.
            </p>
          </div>
          <Link
            href="/studios"
            className="btn h-11 shrink-0 gap-2 rounded-full border-0 bg-amber-400 px-6 text-sm font-semibold text-neutral-950 shadow-none transition hover:bg-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            View All Studios
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {studiosData.slice(0, 6).map((studio) => (
            <StudioCard key={studio.id} studio={studio} />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/studios"
            className="btn h-11 gap-2 rounded-full border border-border bg-card px-6 text-sm font-semibold text-foreground shadow-none transition hover:border-amber-400/60 hover:text-amber-500 dark:hover:text-amber-400"
          >
            View All Studios
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
