import Link from "next/link";
import {
  ArrowUpRight,
  Camera,
  Clapperboard,
  Mic,
  Music2,
  Radio,
  type LucideIcon,
} from "lucide-react";

import { studios, type StudioCategory } from "@/data/studios";

type CategoryCard = {
  title: string;
  category: StudioCategory;
  description: string;
  icon: LucideIcon;
};

const categories: CategoryCard[] = [
  {
    title: "Podcast Suites",
    category: "Podcast",
    description:
      "Soundproofed rooms with broadcast mics, multi-cam rigs, and a host on standby.",
    icon: Mic,
  },
  {
    title: "Photography Lofts",
    category: "Photography",
    description:
      "Natural-light lofts, cycloramas, and full strobe kits ready for your next shoot.",
    icon: Camera,
  },
  {
    title: "Sound Stages",
    category: "Sound Stage",
    description:
      "High-ceiling stages with rigging, heavy power, and easy load-in access.",
    icon: Clapperboard,
  },
  {
    title: "Music & Vocal Booths",
    category: "Music",
    description:
      "Treated live rooms and vocal booths loaded with pro consoles and outboard gear.",
    icon: Music2,
  },
  {
    title: "Live Stream Labs",
    category: "Live Stream",
    description:
      "Broadcast-ready rooms with multi-cam switching, lighting, and fast upload.",
    icon: Radio,
  },
];

function startingPrice(category: StudioCategory) {
  const rates = studios
    .filter((studio) => studio.category === category)
    .map((studio) => studio.hourlyRate);

  return rates.length > 0 ? Math.min(...rates) : 0;
}

function studioCount(category: StudioCategory) {
  return studios.filter((studio) => studio.category === category).length;
}

export default function StudioCategories() {
  return (
    <section
      aria-labelledby="studio-categories-heading"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-500 dark:text-amber-400">
          Browse by space
        </p>
        <h2
          id="studio-categories-heading"
          className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl"
        >
          Find the right room for your next idea
        </h2>
        <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">
          From solo podcast sessions to full-scale productions, every space is
          vetted for gear, acoustics, and comfort.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map(({ title, category, description, icon: Icon }) => (
          <Link
            key={category}
            href={`/studios?category=${encodeURIComponent(category)}`}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-amber-400/50 hover:shadow-lg hover:shadow-amber-400/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <span
              className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-amber-400/10 blur-2xl transition duration-300 group-hover:bg-amber-400/20"
              aria-hidden="true"
            />
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-amber-400/10 text-amber-500 ring-1 ring-amber-400/20 transition group-hover:bg-amber-400 group-hover:text-neutral-950 dark:text-amber-400 dark:group-hover:text-neutral-950">
              <Icon className="h-6 w-6" aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-base font-semibold tracking-tight">
              {title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {description}
            </p>
            <span className="mt-auto flex items-center justify-between gap-3 pt-5 text-sm font-medium text-amber-500 dark:text-amber-400">
              <span>
                {studioCount(category)} Spaces available
                <span className="mx-1.5 text-muted-foreground/60" aria-hidden="true">
                  ·
                </span>
                From BDT {startingPrice(category).toLocaleString("en-US")}/hr
              </span>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
