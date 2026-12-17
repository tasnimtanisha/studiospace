"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Aperture, LogOut, Menu, X } from "lucide-react";
import { FiUser } from "react-icons/fi";

import { authClient } from "@/lib/auth-client";
import { clearAuthState, useAuthUser, type AuthUser } from "@/lib/auth-state";
import { getRoleLabel } from "@/lib/demo-session";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Explore Studios", href: "/studios" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "About Us", href: "/about" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href.startsWith("/#")) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

function initialsFor(user: AuthUser) {
  const source = user.name.trim() || user.email;
  const parts = source.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function Navbar() {
  const pathname = usePathname();
  const { user: session } = useAuthUser();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close mobile menu when route/path changes (render-time guard avoids effect setState)
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    if (mobileOpen) setMobileOpen(false);
  }

  const handleSignOut = () => {
    void authClient.signOut().catch(() => {});
    clearAuthState();
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0a0a0a]/80 text-white backdrop-blur-xl supports-[backdrop-filter]:bg-[#0a0a0a]/65 dark:bg-[#0a0a0a]/80">
      <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="group flex shrink-0 items-center gap-3">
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
          <span className="text-lg font-bold tracking-tight text-white sm:text-xl">
            Studio<span className="text-amber-400">Space</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={[
                  "relative px-3 py-2 text-sm font-medium transition-colors",
                  active ? "text-amber-400" : "text-zinc-300 hover:text-white",
                ].join(" ")}
              >
                {link.label}
                {active && (
                  <span className="absolute inset-x-3 -bottom-[23px] h-0.5 rounded-full bg-amber-400" />
                )}
              </Link>
            );
          })}
          {session && (
            <Link
              href="/my-bookings"
              className={[
                "relative px-3 py-2 text-sm font-medium transition-colors",
                isActive(pathname, "/my-bookings")
                  ? "text-amber-400"
                  : "text-zinc-300 hover:text-white",
              ].join(" ")}
            >
              My Bookings
              {isActive(pathname, "/my-bookings") && (
                <span className="absolute inset-x-3 -bottom-[23px] h-0.5 rounded-full bg-amber-400" />
              )}
            </Link>
          )}
        </div>

        {/* Right actions */}
        <div className="hidden items-center gap-2 md:flex">
          <Link
            href="/profile"
            aria-label="Profile"
            title="Profile"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-zinc-200 transition hover:border-amber-400/50 hover:text-amber-400"
          >
            <FiUser className="h-5 w-5" aria-hidden="true" />
          </Link>
          {session ? (
            <>
              <span
                className="inline-flex h-10 max-w-52 items-center gap-2 rounded-full border border-white/15 pl-1.5 pr-3"
                title={`Signed in as ${session.email}`}
              >
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-400 text-[11px] font-bold text-neutral-950">
                  {initialsFor(session)}
                </span>
                <span className="flex min-w-0 flex-col leading-tight">
                  <span className="truncate text-sm font-medium text-white">
                    {session.name.trim().split(/\s+/)[0] || "Account"}
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-wide text-amber-400/80">
                    {getRoleLabel(session.role)}
                  </span>
                </span>
              </span>
              <button
                type="button"
                onClick={handleSignOut}
                aria-label="Sign out"
                title="Sign out"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-zinc-200 transition hover:border-amber-400/50 hover:text-amber-400"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="inline-flex h-10 items-center justify-center rounded-full border border-white/20 px-4 text-sm font-medium text-white transition hover:border-amber-400/60 hover:text-amber-400"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="inline-flex h-10 items-center justify-center rounded-full bg-amber-400 px-5 text-sm font-semibold text-neutral-950 transition hover:bg-amber-300"
              >
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          <Link
            href="/profile"
            aria-label="Profile"
            title="Profile"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-zinc-200 transition hover:border-amber-400/50 hover:text-amber-400"
          >
            <FiUser className="h-5 w-5" aria-hidden="true" />
          </Link>
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-zinc-200 transition hover:border-amber-400/50 hover:text-amber-400"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          id="mobile-nav"
          className="border-t border-white/10 bg-[#0f0f0f]/98 px-4 py-4 backdrop-blur-xl md:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navLinks.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={[
                    "rounded-lg px-3 py-3 text-sm font-medium transition-colors",
                    active
                      ? "bg-amber-400/10 text-amber-400"
                      : "text-zinc-300 hover:bg-white/5 hover:text-white",
                  ].join(" ")}
                >
                  <span className="flex items-center justify-between">
                    {link.label}
                    {active && <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />}
                  </span>
                </Link>
              );
            })}
            {session && (
              <Link
                href="/my-bookings"
                onClick={() => setMobileOpen(false)}
                className={[
                  "rounded-lg px-3 py-3 text-sm font-medium transition-colors",
                  isActive(pathname, "/my-bookings")
                    ? "bg-amber-400/10 text-amber-400"
                    : "text-zinc-300 hover:bg-white/5 hover:text-white",
                ].join(" ")}
              >
                <span className="flex items-center justify-between">
                  My Bookings
                  {isActive(pathname, "/my-bookings") && (
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                  )}
                </span>
              </Link>
            )}
            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/10 pt-4">
              {session ? (
                <div className="col-span-2 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-400 text-xs font-bold text-neutral-950">
                      {initialsFor(session)}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-white">
                        {session.name}
                      </p>
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-amber-400/80">
                        {getRoleLabel(session.role)}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-white/15 px-3 text-xs font-semibold text-zinc-200 transition hover:border-amber-400/50 hover:text-amber-400"
                  >
                    <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                    Sign out
                  </button>
                </div>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex h-11 items-center justify-center rounded-full border border-white/20 px-4 text-sm font-medium text-white transition hover:border-amber-400/60 hover:text-amber-400"
                  >
                    Login
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex h-11 items-center justify-center rounded-full bg-amber-400 px-5 text-sm font-semibold text-neutral-950 transition hover:bg-amber-300"
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
