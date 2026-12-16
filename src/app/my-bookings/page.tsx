import type { Metadata } from "next";

import Footer from "@/components/Footer";
import MyBookingsClient from "./MyBookingsClient";

export const metadata: Metadata = {
  title: "My Bookings | StudioSpace",
  description: "View and track your StudioSpace studio bookings.",
};

export default function MyBookingsPage() {
  return (
    <>
      <main className="min-h-[calc(100vh-4.5rem)] bg-background">
        <section className="border-b border-border bg-[#0a0a0a] text-white">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
            <p className="inline-flex items-center rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-amber-400">
              Your account
            </p>
            <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
              My <span className="text-amber-400">bookings</span>
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
              Track your upcoming and past studio sessions in one place.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <MyBookingsClient />
        </section>
      </main>
      <Footer />
    </>
  );
}
