import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Star, Users } from "lucide-react";

import type { Studio } from "@/data/studios";
import { formatBdt } from "@/lib/format";

export default function StudioCard({ studio }: { studio: Studio }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:border-amber-400/40 hover:shadow-xl hover:shadow-amber-400/5">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={studio.image}
          alt={`${studio.title} — ${studio.category} studio in ${studio.location}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/55 via-transparent to-transparent" />
        <span className="badge absolute left-4 top-4 border border-white/10 bg-neutral-950/70 px-3.5 text-[11px] font-semibold uppercase tracking-wide text-amber-300 backdrop-blur-sm">
          {studio.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold tracking-tight">{studio.title}</h3>

        <p className="mt-1.5 flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin
            className="h-4 w-4 shrink-0 text-amber-500 dark:text-amber-400"
            aria-hidden="true"
          />
          {studio.location}
        </p>

        <div className="mt-3 flex items-center gap-3 text-sm">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <Star
              className="h-4 w-4 fill-amber-400 text-amber-400"
              aria-hidden="true"
            />
            {studio.rating.toFixed(1)}
            <span className="font-normal text-muted-foreground">
              ({studio.reviewCount})
            </span>
          </span>
          <span className="h-4 w-px bg-border" aria-hidden="true" />
          <span className="inline-flex items-center gap-1.5 text-muted-foreground">
            <Users className="h-4 w-4" aria-hidden="true" />
            Up to {studio.capacity} people
          </span>
        </div>

        <p className="mt-3 line-clamp-2 text-sm leading-6 text-muted-foreground">
          {studio.description}
        </p>

        <div className="mt-auto">
          <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
            <p className="text-sm text-muted-foreground">
              <span className="text-lg font-bold text-foreground">
                {formatBdt(studio.hourlyRate)}
              </span>
              <span className="text-xs"> / hour</span>
            </p>
            <Link
              href={`/studios/${studio.id}`}
              className="btn h-9 gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/10 px-4 text-xs font-semibold text-amber-600 shadow-none transition hover:border-amber-400 hover:bg-amber-400 hover:text-neutral-950 dark:text-amber-300"
            >
              View Details
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
