import type { Metadata } from "next";
import Link from "next/link";
import { Search } from "lucide-react";

import Footer from "@/components/Footer";
import StudioCard from "@/components/StudioCard";
import { studios } from "@/data/studios";

const CATEGORY_FILTERS = [
  "All",
  "Podcast",
  "Photography",
  "Sound Stage",
  "Music",
  "Live Stream",
] as const;

type CategoryFilter = (typeof CATEGORY_FILTERS)[number];

export const metadata: Metadata = {
  title: "Explore Creative Studios | StudioSpace",
  description:
    "Browse podcast suites, photography lofts, sound stages, music rooms, and live-stream labs across Dhaka — all bookable by the hour.",
};

function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function normalizeCategory(value: string | string[] | undefined): CategoryFilter {
  const raw = firstValue(value);
  if (!raw) return "All";

  const match = CATEGORY_FILTERS.find(
    (category) => category.toLowerCase() === raw.toLowerCase(),
  );

  return match ?? "All";
}

function buildHref(category: CategoryFilter, query: string) {
  const params = new URLSearchParams();

  if (category !== "All") params.set("category", category);
  if (query) params.set("q", query);

  const search = params.toString();
  return search ? `/studios?${search}` : "/studios";
}

export default async function StudiosPage({
  searchParams,
}: {
  searchParams: Promise<{
    category?: string | string[];
    q?: string | string[];
  }>;
}) {
  const params = await searchParams;
  const activeCategory = normalizeCategory(params.category);
  const query = firstValue(params.q)?.trim() ?? "";
  const normalizedQuery = query.toLowerCase();

  const filteredStudios = studios.filter((studio) => {
    const matchesCategory =
      activeCategory === "All" || studio.category === activeCategory;

    const matchesQuery =
      !normalizedQuery ||
      [studio.title, studio.location, studio.category, studio.description].some(
        (value) => value.toLowerCase().includes(normalizedQuery),
      );

    return matchesCategory && matchesQuery;
  });

  return (
    <>
      <main className="flex-1">
        <section className="border-b border-border/60 bg-muted/40">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-500 dark:text-amber-400">
              Studio directory
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Explore Creative Studios
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
              Find the right room for your next podcast, shoot, or broadcast.
              Every space is vetted for gear, acoustics, and comfort — with
              transparent hourly pricing.
            </p>

            <form action="/studios" method="get" className="mt-8 max-w-2xl">
              {activeCategory !== "All" && (
                <input
                  type="hidden"
                  name="category"
                  value={activeCategory}
                />
              )}
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  name="q"
                  defaultValue={query}
                  placeholder="Search by studio, area, or category…"
                  aria-label="Search studios"
                  className="h-12 w-full rounded-full border border-border bg-card pl-12 pr-28 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-amber-400 focus:ring-2 focus:ring-amber-400/30"
                />
                <button
                  type="submit"
                  className="btn absolute right-1.5 top-1/2 h-9 -translate-y-1/2 rounded-full border-0 bg-amber-400 px-5 text-sm font-semibold text-neutral-950 shadow-none transition hover:bg-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  Search
                </button>
              </div>
            </form>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              {CATEGORY_FILTERS.map((category) => {
                const active = category === activeCategory;

                return (
                  <Link
                    key={category}
                    href={buildHref(category, query)}
                    aria-current={active ? "page" : undefined}
                    className={[
                      "inline-flex items-center rounded-full border px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                      active
                        ? "border-amber-400 bg-amber-400 text-neutral-950"
                        : "border-border bg-card text-muted-foreground hover:border-amber-400/50 hover:text-amber-500 dark:hover:text-amber-400",
                    ].join(" ")}
                  >
                    {category}
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="studio-results-heading"
          className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2
                id="studio-results-heading"
                className="text-xl font-bold tracking-tight sm:text-2xl"
              >
                {activeCategory === "All"
                  ? "All studios"
                  : `${activeCategory} studios`}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {filteredStudios.length}{" "}
                {filteredStudios.length === 1 ? "studio" : "studios"}
                {query ? ` matching “${query}”` : " available"}
              </p>
            </div>
            {(activeCategory !== "All" || query) && (
              <Link
                href="/studios"
                className="text-sm font-medium text-amber-500 transition hover:text-amber-600 dark:text-amber-400 dark:hover:text-amber-300"
              >
                Clear filters
              </Link>
            )}
          </div>

          {filteredStudios.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredStudios.map((studio) => (
                <StudioCard key={studio.id} studio={studio} />
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-2xl border border-dashed border-border bg-card px-6 py-14 text-center">
              <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-amber-400/10 text-amber-500 dark:text-amber-400">
                <Search className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-semibold">No studios found</h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
                Try a different search term or category. You can also browse
                every space in the directory.
              </p>
              <Link
                href="/studios"
                className="btn mt-6 h-10 rounded-full border border-border bg-card px-5 text-sm font-semibold text-foreground shadow-none transition hover:border-amber-400/60 hover:text-amber-500 dark:hover:text-amber-400"
              >
                View all studios
              </Link>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
