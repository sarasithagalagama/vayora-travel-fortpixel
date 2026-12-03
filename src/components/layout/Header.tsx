"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Menu, X, Compass } from "lucide-react";
import { VayoraLogo } from "@/components/brand/VayoraLogo";
import { useTravelStore } from "@/store/travelStore";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/destinations", label: "Destinations" },
  { href: "/tours", label: "Tours" },
  { href: "/flights", label: "Flights" },
  { href: "/hotels", label: "Hotels" },
  { href: "/journal", label: "Travel Journal" },
];

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const savedCount = useTravelStore((s) => s.savedItems.length);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const headerBg = isHome
    ? scrolled
      ? "bg-white/95 backdrop-blur-md border-b border-[#DFE7EE] shadow-sm"
      : "bg-transparent"
    : "bg-white border-b border-[#DFE7EE]";

  return (
    <header
      className={`${
        isHome ? "md:fixed md:top-0 md:left-0 md:right-0 relative" : "sticky top-0"
      } z-50 transition-colors duration-200 ${headerBg}`}
    >
      <div className="vayora-container h-16 md:h-20 flex items-center justify-between gap-4">
        {/* Left: Mobile Menu + Brand */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2 -ml-2 rounded-lg text-[#102C46] hover:bg-[#EDF6FC] transition-colors"
            aria-label="Open navigation menu"
          >
            <Menu className="w-6 h-6" />
          </button>
          <Link href="/" aria-label="VAYORA Home">
            <VayoraLogo variant="dark" />
          </Link>
        </div>

        {/* Centre: Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {navLinks.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[15px] font-medium transition-colors relative py-1 ${
                  active
                    ? "text-[#0964C6] font-semibold"
                    : "text-[#102C46] hover:text-[#0964C6]"
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0964C6] rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Saved Trips & Plan Your Trip */}
        <div className="flex items-center gap-3">
          <Link
            href="/saved-trips"
            className="relative p-2.5 rounded-full text-[#102C46] hover:bg-[#EDF6FC] hover:text-[#0964C6] transition-colors"
            aria-label={`Saved Trips (${savedCount})`}
            title="Saved Trips"
          >
            <Heart className="w-5 h-5" />
            {savedCount > 0 && (
              <span className="absolute top-1 right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#0964C6] text-white text-[11px] font-bold flex items-center justify-center">
                {savedCount}
              </span>
            )}
          </Link>

          <Link
            href="/trip-planner"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0964C6] hover:bg-[#0751A3] text-white text-sm font-semibold transition-colors shadow-sm"
          >
            <Compass className="w-4 h-4" />
            <span>Plan Your Trip</span>
          </Link>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#102C46]/40 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative w-80 max-w-[85vw] bg-white h-full shadow-2xl flex flex-col p-6 overflow-y-auto">
            <div className="flex items-center justify-between pb-6 border-b border-[#DFE7EE]">
              <VayoraLogo variant="dark" compact />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-2 rounded-lg text-[#526577] hover:bg-[#EDF6FC]"
                aria-label="Close navigation menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-1 py-6" aria-label="Mobile Navigation">
              {navLinks.map((link) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                      active
                        ? "bg-[#EDF6FC] text-[#0964C6] font-semibold"
                        : "text-[#102C46] hover:bg-[#EDF6FC]/60"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                href="/experiences"
                className="px-4 py-3 rounded-xl text-base font-medium text-[#102C46] hover:bg-[#EDF6FC]/60"
              >
                Experiences
              </Link>
              <Link
                href="/packages"
                className="px-4 py-3 rounded-xl text-base font-medium text-[#102C46] hover:bg-[#EDF6FC]/60"
              >
                Packages
              </Link>
              <Link
                href="/saved-trips"
                className="px-4 py-3 rounded-xl text-base font-medium text-[#102C46] hover:bg-[#EDF6FC]/60 flex items-center justify-between"
              >
                <span>Saved Trips</span>
                {savedCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-[#0964C6] text-white text-xs font-bold">
                    {savedCount}
                  </span>
                )}
              </Link>
            </nav>

            <div className="mt-auto pt-6 border-t border-[#DFE7EE] flex flex-col gap-3">
              <Link
                href="/trip-planner"
                className="w-full py-3 px-4 rounded-xl bg-[#0964C6] text-white text-center font-semibold text-sm"
              >
                Plan Your Trip
              </Link>
              <Link
                href="/about"
                className="text-sm text-[#526577] hover:text-[#0964C6] text-center py-1"
              >
                About VAYORA
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
