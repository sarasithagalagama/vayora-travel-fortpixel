"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { destinations } from "@/data/destinations";
import { tours } from "@/data/tours";
import { hotels } from "@/data/hotels";

export default function SearchPage() {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        destinations: destinations.slice(0, 4),
        tours: tours.slice(0, 4),
        hotels: hotels.slice(0, 4),
      };
    }
    return {
      destinations: destinations.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.country.toLowerCase().includes(q)
      ),
      tours: tours.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.destinationName.toLowerCase().includes(q)
      ),
      hotels: hotels.filter(
        (h) =>
          h.name.toLowerCase().includes(q) ||
          h.destinationName.toLowerCase().includes(q)
      ),
    };
  }, [query]);

  return (
    <div className="py-12 md:py-16">
      <div className="vayora-container max-w-5xl">
        <h1 className="font-sans font-extrabold text-3xl md:text-5xl text-[#102C46]">
          Search VAYORA
        </h1>
        <div className="mt-6 relative">
          <Search className="w-5 h-5 text-[#526577] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search destinations, tours, or hotel concepts..."
            className="w-full h-14 pl-12 pr-4 rounded-2xl border border-[#DFE7EE] text-base focus:outline-none focus:border-[#0964C6]"
          />
        </div>

        <div className="mt-10 space-y-10">
          <div>
            <h2 className="font-sans font-bold text-xl text-[#102C46] mb-3">
              Destinations ({results.destinations.length})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {results.destinations.map((d) => (
                <Link
                  key={d.id}
                  href={`/destinations/${d.slug}`}
                  className="p-4 rounded-xl border border-[#DFE7EE] hover:border-[#0964C6] transition-colors"
                >
                  <p className="font-bold text-[#102C46]">
                    {d.name}, {d.country}
                  </p>
                  <p className="text-xs text-[#526577]">{d.editorialLabel}</p>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-sans font-bold text-xl text-[#102C46] mb-3">
              Tour Packages ({results.tours.length})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {results.tours.map((t) => (
                <Link
                  key={t.id}
                  href={`/tours/${t.slug}`}
                  className="p-4 rounded-xl border border-[#DFE7EE] hover:border-[#0964C6] transition-colors"
                >
                  <p className="font-bold text-[#102C46]">{t.name}</p>
                  <p className="text-xs text-[#526577]">
                    {t.durationDays} days • ${t.priceUsd.toLocaleString()}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-sans font-bold text-xl text-[#102C46] mb-3">
              Accommodation Concepts ({results.hotels.length})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {results.hotels.map((h) => (
                <Link
                  key={h.id}
                  href={`/hotels/${h.slug}`}
                  className="p-4 rounded-xl border border-[#DFE7EE] hover:border-[#0964C6] transition-colors"
                >
                  <p className="font-bold text-[#102C46]">{h.name}</p>
                  <p className="text-xs text-[#526577]">
                    {h.destinationName} • ${h.nightlyRateUsd}/night
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
