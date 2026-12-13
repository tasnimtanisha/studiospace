import type { Metadata } from "next";

import Footer from "@/components/Footer";
import RegisterForm from "./RegisterForm";

export const metadata: Metadata = {
  title: "Create an Account | StudioSpace",
  description:
    "Create your StudioSpace account to book production-ready studios by the hour, or to list your own space as a studio host.",
};

export default function RegisterPage() {
  return (
    <>
      <main className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-14 sm:px-6 sm:py-20">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(251,191,36,0.16),_transparent_55%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative w-full max-w-lg">
          <RegisterForm />
        </div>
      </main>
      <Footer />
    </>
  );
}
