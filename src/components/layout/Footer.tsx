import React from "react";
import Link from "next/link";
import { VayoraLogo } from "@/components/brand/VayoraLogo";

export function Footer() {
  return (
    <footer className="bg-[#102C46] text-white pt-16 pb-10">
      <div className="vayora-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/15">
          {/* Brand Column */}
          <div className="space-y-4">
            <VayoraLogo variant="light" />
            <p className="text-sm text-[#A7D8F5] leading-relaxed max-w-xs">
              Go further. Feel more. Extraordinary places and meaningful journeys
              crafted for modern explorers.
            </p>
            <p className="text-xs text-white/70">
              An independent travel platform concept by FortPixel.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-sans font-semibold text-sm uppercase tracking-wider text-[#A7D8F5] mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-white/85">
              <li>
                <Link href="/destinations" className="hover:text-white transition-colors">
                  Destinations
                </Link>
              </li>
              <li>
                <Link href="/tours" className="hover:text-white transition-colors">
                  Tours
                </Link>
              </li>
              <li>
                <Link href="/packages" className="hover:text-white transition-colors">
                  Packages
                </Link>
              </li>
              <li>
                <Link href="/experiences" className="hover:text-white transition-colors">
                  Experiences
                </Link>
              </li>
              <li>
                <Link href="/hotels" className="hover:text-white transition-colors">
                  Hotels
                </Link>
              </li>
              <li>
                <Link href="/flights" className="hover:text-white transition-colors">
                  Flights
                </Link>
              </li>
            </ul>
          </div>

          {/* Planning */}
          <div>
            <h3 className="font-sans font-semibold text-sm uppercase tracking-wider text-[#A7D8F5] mb-4">
              Planning
            </h3>
            <ul className="space-y-2.5 text-sm text-white/85">
              <li>
                <Link href="/trip-planner" className="hover:text-white transition-colors">
                  Trip Planner
                </Link>
              </li>
              <li>
                <Link href="/saved-trips" className="hover:text-white transition-colors">
                  Saved Trips
                </Link>
              </li>
              <li>
                <Link href="/journal" className="hover:text-white transition-colors">
                  Travel Journal
                </Link>
              </li>
              <li>
                <Link href="/travel-information" className="hover:text-white transition-colors">
                  Travel Information
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Legal */}
          <div>
            <h3 className="font-sans font-semibold text-sm uppercase tracking-wider text-[#A7D8F5] mb-4">
              VAYORA
            </h3>
            <ul className="space-y-2.5 text-sm text-white/85">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/75">
          <p>© {new Date().getFullYear()} VAYORA — Travel &amp; Experiences. Portfolio Concept.</p>
          <p>
            Designed &amp; Developed by{" "}
            <a
              href="https://fortpixel.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#A7D8F5] hover:text-white font-semibold underline underline-offset-4"
            >
              FortPixel
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
