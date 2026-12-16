import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check, ChevronRight, MapPin, SearchX, Star, Users } from "lucide-react";

import BookingCard from "@/components/BookingCard";
import Footer from "@/components/Footer";
import { studios } from "@/data/studios";

type StudioPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return studios.map((studio) => ({ id: studio.id }));
}

export async function generateMetadata({
  params,
}: StudioPageProps): Promise<Metadata> {
  const { id } = await params;
  const studio = studios.find((entry) => entry.id === id);

  if (!studio) {
    return { title: "Studio not found | StudioSpace" };
  }

  return {
    title: `${studio.title} | StudioSpace`,
    description: studio.description,
  };
}

export default async function StudioDetailsPage({ params }: StudioPageProps) {
  const { id } = await params;
  const studio = studios.find((entry) => entry.id === id);

  if (!studio) {
    return (
      <>
        <main className="flex flex-1 items-center justify-center px-4 py-24">
          <div className="max-w-md text-center">
            <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-amber-400/10 text-amber-500 dark:text-amber-400">
              <SearchX className="h-6 w-6" aria-hidden="true" />
            </span>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-amber-500 dark:text-amber-400">
              404
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight">
              Studio not found
            </h1>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              We couldn&apos;t find a studio with that link. It may have moved,
              or the URL might be incorrect.
            </p>
            <Link
              href="/studios"
              className="btn mt-7 h-11 gap-2 rounded-full border border-border bg-card px-6 text-sm font-semibold text-foreground shadow-none transition hover:border-amber-400/60 hover:text-amber-500 dark:hover:text-amber-400"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to all studios
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex min-w-0 items-center gap-1.5 text-sm text-muted-foreground"
          >
            <Link
              href="/"
              className="transition hover:text-amber-500 dark:hover:text-amber-400"
            >
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <Link
              href="/studios"
              className="transition hover:text-amber-500 dark:hover:text-amber-400"
            >
              Studios
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span
              aria-current="page"
              className="truncate font-medium text-foreground"
            >
              {studio.title}
            </span>
          </nav>

          <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
            <div className="min-w-0">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-muted">
                <Image
                  src={studio.image}
                  alt={`${studio.title} — ${studio.category} studio in ${studio.location}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/50 via-transparent to-transparent" />
                <span className="badge absolute left-4 top-4 border border-white/10 bg-neutral-950/70 px-3.5 text-[11px] font-semibold uppercase tracking-wide text-amber-300 backdrop-blur-sm">
                  {studio.category}
                </span>
              </div>

              <div className="mt-6">
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  {studio.title}
                </h1>

                <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin
                    className="h-4 w-4 shrink-0 text-amber-500 dark:text-amber-400"
                    aria-hidden="true"
                  />
                  {studio.location}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Star
                      className="h-4 w-4 fill-amber-400 text-amber-400"
                      aria-hidden="true"
                    />
                    {studio.rating.toFixed(1)}
                    <span className="font-normal text-muted-foreground">
                      ({studio.reviewCount} reviews)
                    </span>
                  </span>
                  <span className="h-4 w-px bg-border" aria-hidden="true" />
                  <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                    <Users className="h-4 w-4" aria-hidden="true" />
                    Up to {studio.capacity} people
                  </span>
                </div>
              </div>

              <div className="mt-8 border-t border-border pt-8">
                <h2 className="text-lg font-semibold">About this studio</h2>
                <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
                  {studio.description}
                </p>
              </div>

              <div className="mt-8 rounded-2xl border border-border bg-card p-6 shadow-sm">
                <h2 className="text-lg font-semibold">What&apos;s included</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Studio amenities and gear ready for your session.
                </p>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {studio.amenities.map((amenity) => (
                    <li
                      key={amenity}
                      className="flex items-start gap-2.5 text-sm text-muted-foreground"
                    >
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-400/15 text-amber-500 dark:text-amber-400">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      {amenity}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <BookingCard
              studioId={studio.id}
              studioTitle={studio.title}
              hourlyRate={studio.hourlyRate}
            />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
