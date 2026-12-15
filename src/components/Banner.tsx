"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Autoplay, Navigation, Pagination, A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

type Slide = {
  image: string;
  alt: string;
  eyebrow: string;
  headline: string;
  subtext: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
};

const slides: Slide[] = [
  {
    image: "/images/hero-podcast.webp",
    alt: "Podcast studio with microphones and warm lighting",
    eyebrow: "Premium creative spaces",
    headline: "Find & Book Premium Creative Spaces Instantly",
    subtext:
      "Rent top-tier podcast suites, photo studios, sound stages, and production rooms by the hour.",
    primaryCta: { label: "Explore Studios", href: "/studios" },
    secondaryCta: { label: "Host Your Space", href: "/studios" },
  },
  {
    image: "/images/photo-studio.webp",
    alt: "Bright photography studio with cyclorama and lighting",
    eyebrow: "Built for the shot",
    headline: "Daylight & Cyclorama Photography Lofts",
    subtext:
      "Spacious natural-light studios with softboxes, backdrops, and grip gear ready for your shoot.",
    primaryCta: { label: "Explore Studios", href: "/studios" },
    secondaryCta: { label: "Host Your Space", href: "/studios" },
  },
  {
    image: "/images/sound-stage.webp",
    alt: "Professional sound stage with production lighting",
    eyebrow: "Sound on. World off.",
    headline: "Full-Scale Sound Stages & Music Suites",
    subtext:
      "Soundproofed production stages and acoustic rooms built for creators, bands, and film crews.",
    primaryCta: { label: "Explore Studios", href: "/studios" },
    secondaryCta: { label: "Host Your Space", href: "/studios" },
  },
];

export default function Banner() {
  return (
    <section className="bg-[#0a0a0a] px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
      <div className="studiospace-hero relative mx-auto max-w-7xl">
        <Swiper
          modules={[Autoplay, Navigation, Pagination, A11y]}
          slidesPerView={1}
          loop
          speed={700}
          autoplay={{
            delay: 4800,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          pagination={{ clickable: true }}
          navigation={{
            prevEl: ".studiospace-hero-prev",
            nextEl: ".studiospace-hero-next",
          }}
          className="overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/40"
          aria-label="StudioSpace featured spaces"
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={slide.headline}>
              <div className="relative min-h-[520px] w-full sm:min-h-[560px] lg:min-h-[640px]">
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 1280px) 100vw, 1280px"
                  className="object-cover"
                />
                {/* Dark left-to-right gradient overlay for text readability */}
                <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/95 via-neutral-950/75 to-neutral-950/20" />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/50 via-transparent to-neutral-950/20" />

                <div className="relative z-10 flex h-full min-h-[520px] items-center sm:min-h-[560px] lg:min-h-[640px]">
                  <div className="max-w-3xl px-6 py-14 sm:px-10 sm:py-16 lg:px-16 lg:py-20 -mt-3 sm:-mt-4">
                    <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold tracking-[0.18em] text-amber-300 uppercase">
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                      {slide.eyebrow}
                    </p>
                    <h1 className="max-w-3xl text-2xl font-bold tracking-tight text-white sm:text-4xl">
                      {slide.headline}
                    </h1>
                    <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-300 sm:text-lg sm:leading-8">
                      {slide.subtext}
                    </p>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                      {slide.primaryCta && (
                        <Link
                          href={slide.primaryCta.href}
                          className="inline-flex h-12 items-center justify-center rounded-full bg-amber-400 px-7 text-sm font-semibold text-neutral-950 transition hover:bg-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
                        >
                          {slide.primaryCta.label}
                        </Link>
                      )}
                      {slide.secondaryCta && (
                        <Link
                          href={slide.secondaryCta.href}
                          className="inline-flex h-12 items-center justify-center rounded-full border border-white/25 bg-white/5 px-7 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-amber-400/50 hover:bg-white/10 hover:text-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
                        >
                          {slide.secondaryCta.label}
                        </Link>
                      )}
                    </div>

                    <div className="mt-10 flex items-center gap-6 text-sm text-zinc-400">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-white">500+</span>
                        <span>creative spaces</span>
                      </div>
                      <span className="h-4 w-px bg-white/15" aria-hidden="true" />
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-white">Hourly</span>
                        <span>flexible booking</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom nav arrows */}
        <button
          type="button"
          aria-label="Previous slide"
          className="studiospace-hero-prev absolute left-3 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-neutral-950/45 text-amber-400 backdrop-blur transition hover:border-amber-400/60 hover:bg-neutral-950/70 sm:inline-flex lg:left-5"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Next slide"
          className="studiospace-hero-next absolute right-3 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-neutral-950/45 text-amber-400 backdrop-blur transition hover:border-amber-400/60 hover:bg-neutral-950/70 sm:inline-flex lg:right-5"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
