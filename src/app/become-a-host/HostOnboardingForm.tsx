"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  MapPin,
  RotateCcw,
  Tag,
  Users,
  Wallet,
} from "lucide-react";

const CATEGORIES = [
  "Podcast",
  "Photography",
  "Sound Stage",
  "Music",
  "Live Stream",
] as const;

type Category = (typeof CATEGORIES)[number];

type FormData = {
  studioName: string;
  category: Category | "";
  location: string;
  hourlyRate: string;
  maxCapacity: string;
  description: string;
  amenities: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

const initialForm: FormData = {
  studioName: "",
  category: "",
  location: "",
  hourlyRate: "",
  maxCapacity: "",
  description: "",
  amenities: "",
};

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.studioName.trim()) errors.studioName = "Studio name is required.";
  if (!data.category) errors.category = "Please select a category.";
  if (!data.location.trim()) errors.location = "Location is required.";
  if (!data.hourlyRate.trim()) {
    errors.hourlyRate = "Hourly rate is required.";
  } else if (Number(data.hourlyRate) <= 0) {
    errors.hourlyRate = "Enter a valid hourly rate.";
  }
  if (!data.maxCapacity.trim()) {
    errors.maxCapacity = "Max capacity is required.";
  } else if (Number(data.maxCapacity) <= 0) {
    errors.maxCapacity = "Enter a valid capacity.";
  }
  if (!data.description.trim()) errors.description = "Description is required.";
  if (!data.amenities.trim())
    errors.amenities = "Please list at least one amenity or piece of equipment.";
  return errors;
}

function formatBdt(value: string) {
  const num = Number(value);
  if (!Number.isFinite(num) || num <= 0) return value;
  return `BDT ${num.toLocaleString("en-BD")}`;
}

export default function HostOnboardingForm() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<FormData | null>(null);

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      if (!prev[name as keyof FormData]) return prev;
      const next = { ...prev };
      delete next[name as keyof FormData];
      return next;
    });
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextErrors = validate(form);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setSubmitted({ ...form });
  }

  function handleReset() {
    setForm(initialForm);
    setErrors({});
    setSubmitted(null);
  }

  if (submitted) {
    const amenityList = submitted.amenities
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    return (
      <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 ring-1 ring-emerald-500/20 dark:text-emerald-400">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-500 dark:text-amber-400">
              Submission received
            </p>
            <h3 className="mt-2 text-2xl font-bold tracking-tight">
              Your studio listing is ready for review
            </h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground sm:text-base">
              Thanks for listing with StudioSpace. Here&apos;s a summary of the
              details you submitted. Our team will review your listing and reach
              out with next steps.
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-xl border border-border bg-muted/40 p-5 sm:p-6">
          <h4 className="text-sm font-semibold uppercase tracking-wide text-foreground">
            Studio summary
          </h4>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Studio name
              </dt>
              <dd className="mt-1 text-sm font-semibold text-foreground">
                {submitted.studioName}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Category
              </dt>
              <dd className="mt-1 text-sm font-semibold text-foreground">
                {submitted.category}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Location
              </dt>
              <dd className="mt-1 flex items-start gap-1.5 text-sm font-semibold text-foreground">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-500 dark:text-amber-400" aria-hidden="true" />
                <span>{submitted.location}</span>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Hourly rate
              </dt>
              <dd className="mt-1 text-sm font-semibold text-foreground">
                {formatBdt(submitted.hourlyRate)}{" "}
                <span className="font-normal text-muted-foreground">/ hour</span>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Max capacity
              </dt>
              <dd className="mt-1 text-sm font-semibold text-foreground">
                {submitted.maxCapacity}{" "}
                {Number(submitted.maxCapacity) === 1 ? "person" : "people"}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Description
              </dt>
              <dd className="mt-1 text-sm leading-6 text-foreground">
                {submitted.description}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Key equipment &amp; amenities
              </dt>
              <dd className="mt-2 flex flex-wrap gap-2">
                {amenityList.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-1 text-xs font-medium text-amber-700 dark:text-amber-300"
                  >
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={handleReset}
            className="btn h-11 gap-2 rounded-full border border-border bg-background px-6 text-sm font-semibold text-foreground shadow-none transition hover:border-amber-400/60 hover:text-amber-500 dark:hover:text-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            List another studio
          </button>
          <Link
            href="/studios"
            className="btn h-11 gap-2 rounded-full border-0 bg-amber-400 px-6 text-sm font-semibold text-neutral-950 shadow-none transition hover:bg-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Explore Studios
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  const inputBase =
    "w-full rounded-xl border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20";
  const labelBase = "block text-sm font-medium text-foreground";
  const errorBase = "mt-1.5 text-xs text-red-600 dark:text-red-400";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-border bg-card p-6 sm:p-8"
    >
      <div className="flex items-center gap-3">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/10 text-amber-500 ring-1 ring-amber-400/20 dark:text-amber-400">
          <Building2 className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-lg font-semibold tracking-tight">Studio details</h3>
          <p className="text-sm text-muted-foreground">
            Tell creators what makes your space special.
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="studioName" className={labelBase}>
            Studio name <span className="text-amber-500">*</span>
          </label>
          <input
            id="studioName"
            name="studioName"
            type="text"
            value={form.studioName}
            onChange={handleChange}
            placeholder="e.g. Gulshan Podcast Loft"
            className={`${inputBase} ${errors.studioName ? "border-red-400" : "border-border"}`}
            aria-invalid={!!errors.studioName}
            aria-describedby={errors.studioName ? "studioName-error" : undefined}
          />
          {errors.studioName && (
            <p id="studioName-error" className={errorBase} role="alert">
              {errors.studioName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="category" className={labelBase}>
            Category <span className="text-amber-500">*</span>
          </label>
          <div className="relative">
            <Tag className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <select
              id="category"
              name="category"
              value={form.category}
              onChange={handleChange}
              className={`${inputBase} appearance-none pl-10 ${errors.category ? "border-red-400" : "border-border"} ${!form.category ? "text-muted-foreground/70" : ""}`}
              aria-invalid={!!errors.category}
              aria-describedby={errors.category ? "category-error" : undefined}
            >
              <option value="">Select a category</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          {errors.category && (
            <p id="category-error" className={errorBase} role="alert">
              {errors.category}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="location" className={labelBase}>
            Dhaka location <span className="text-amber-500">*</span>
          </label>
          <div className="relative">
            <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <input
              id="location"
              name="location"
              type="text"
              value={form.location}
              onChange={handleChange}
              placeholder="e.g. Dhanmondi, Dhaka"
              className={`${inputBase} pl-10 ${errors.location ? "border-red-400" : "border-border"}`}
              aria-invalid={!!errors.location}
              aria-describedby={errors.location ? "location-error" : undefined}
            />
          </div>
          {errors.location && (
            <p id="location-error" className={errorBase} role="alert">
              {errors.location}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="hourlyRate" className={labelBase}>
            Hourly rate (BDT) <span className="text-amber-500">*</span>
          </label>
          <div className="relative">
            <Wallet className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <input
              id="hourlyRate"
              name="hourlyRate"
              type="number"
              min="1"
              step="1"
              inputMode="numeric"
              value={form.hourlyRate}
              onChange={handleChange}
              placeholder="e.g. 1500"
              className={`${inputBase} pl-10 ${errors.hourlyRate ? "border-red-400" : "border-border"}`}
              aria-invalid={!!errors.hourlyRate}
              aria-describedby={errors.hourlyRate ? "hourlyRate-error" : undefined}
            />
          </div>
          {errors.hourlyRate && (
            <p id="hourlyRate-error" className={errorBase} role="alert">
              {errors.hourlyRate}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="maxCapacity" className={labelBase}>
            Max capacity <span className="text-amber-500">*</span>
          </label>
          <div className="relative">
            <Users className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <input
              id="maxCapacity"
              name="maxCapacity"
              type="number"
              min="1"
              step="1"
              inputMode="numeric"
              value={form.maxCapacity}
              onChange={handleChange}
              placeholder="e.g. 6"
              className={`${inputBase} pl-10 ${errors.maxCapacity ? "border-red-400" : "border-border"}`}
              aria-invalid={!!errors.maxCapacity}
              aria-describedby={errors.maxCapacity ? "maxCapacity-error" : undefined}
            />
          </div>
          {errors.maxCapacity && (
            <p id="maxCapacity-error" className={errorBase} role="alert">
              {errors.maxCapacity}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="description" className={labelBase}>
            Description <span className="text-amber-500">*</span>
          </label>
          <textarea
            id="description"
            name="description"
            rows={4}
            value={form.description}
            onChange={handleChange}
            placeholder="Describe your space, vibe, best use cases, and what creators can expect."
            className={`${inputBase} resize-y ${errors.description ? "border-red-400" : "border-border"}`}
            aria-invalid={!!errors.description}
            aria-describedby={errors.description ? "description-error" : undefined}
          />
          {errors.description && (
            <p id="description-error" className={errorBase} role="alert">
              {errors.description}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="amenities" className={labelBase}>
            Key equipment &amp; amenities <span className="text-amber-500">*</span>
          </label>
          <textarea
            id="amenities"
            name="amenities"
            rows={3}
            value={form.amenities}
            onChange={handleChange}
            placeholder="e.g. 2x condenser mics, audio interface, acoustic panels, high-speed Wi-Fi"
            className={`${inputBase} resize-y ${errors.amenities ? "border-red-400" : "border-border"}`}
            aria-invalid={!!errors.amenities}
            aria-describedby={errors.amenities ? "amenities-error" : "amenities-hint"}
          />
          {errors.amenities ? (
            <p id="amenities-error" className={errorBase} role="alert">
              {errors.amenities}
            </p>
          ) : (
            <p id="amenities-hint" className="mt-1.5 text-xs text-muted-foreground">
              Separate items with commas.
            </p>
          )}
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-5 text-muted-foreground">
          By submitting, you agree to share accurate studio details.{" "}
          <span className="text-foreground">No payment is collected now.</span>
        </p>
        <button
          type="submit"
          className="btn h-11 gap-2 rounded-full border-0 bg-amber-400 px-7 text-sm font-semibold text-neutral-950 shadow-none transition hover:bg-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          Submit listing
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
