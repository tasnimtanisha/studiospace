import Image from "next/image";
import Link from "next/link";
import { Aperture, Mail, MapPin, Phone } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Explore Studios", href: "/studios" },
  { label: "Featured Studios", href: "/#featured-studios" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "About Us", href: "/about" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#070707] text-zinc-400">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link href="/" className="group inline-flex items-center gap-3">
              <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-amber-400/10 ring-1 ring-amber-400/30">
                <Image
                  src="/images/logo.webp"
                  alt="StudioSpace logo"
                  fill
                  sizes="40px"
                  className="object-cover"
                />
                <Aperture
                  className="pointer-events-none absolute h-5 w-5 text-amber-400"
                  aria-hidden="true"
                />
              </span>
              <span className="text-lg font-bold tracking-tight text-white">
                Studio<span className="text-amber-400">Space</span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-6 text-zinc-400">
              Book premium podcast suites, photography lofts, sound stages, and
              music rooms across Dhaka — by the hour, with no back-and-forth.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-white">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-zinc-400 transition hover:text-amber-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-white">
              Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                  aria-hidden="true"
                />
                <span>
                  House 12, Road 5, Gulshan 1
                  <br />
                  Dhaka 1212, Bangladesh
                </span>
              </li>
              <li>
                <a
                  href="mailto:hello@studiospace.com.bd"
                  className="flex items-center gap-2.5 transition hover:text-amber-400"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-amber-400"
                    aria-hidden="true"
                  />
                  hello@studiospace.com.bd
                </a>
              </li>
              <li>
                <a
                  href="tel:+8801711234567"
                  className="flex items-center gap-2.5 transition hover:text-amber-400"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-amber-400"
                    aria-hidden="true"
                  />
                  +880 1711 234 567
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} StudioSpace. All rights reserved.</p>
          <p>Made for creators in Dhaka, Bangladesh.</p>
        </div>
      </div>
    </footer>
  );
}
