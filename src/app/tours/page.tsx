"use client";

import React, { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { tours } from "@/data/tours";
import { TourCard } from "@/components/tours/TourCard";
import { Search } from "lucide-react";

const styles = ["All", "Adventure", "Culture", "Beach", "City Break", "Luxury", "Nature"];

function ToursContent() {
  const searchParams = useSearchParams();
  const initialDest = searchParams.get("destination") || "";
  const initialStyle = searchParams.get("style") || "All";

  const [query, setQuery] = useState("");
  const [selectedStyle, setSelectedStyle] = useState(initialStyle);
  const [selectedDest, setSelectedDest] = useState(initialDest);

  const filtered = useMemo(() => {
    return tours.filter((t) => {
      const matchesStyle = selectedStyle === "All" || t.travelStyle === selectedStyle;
      const matchesDest = !selectedDest || t.destinationSlug === selectedDest;
      const matchesQuery =
        !query.trim() ||
        t.name.toLowerCase().includes(query.toLowerCase()) ||
        t.destinationName.toLowerCase().includes(query.toLowerCase());
      return matchesStyle && matchesDest && matchesQuery;
    });
  }, [query, selectedStyle, selectedDest]);

  return (
    <div className="py-12 md:py-16">
      <div className="vayora-container">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0964C6]">
            TOUR PACKAGES
          </span>
          <h1 className="mt-2 font-sans font-extrabold text-3xl md:text-5xl text-[#102C46]">
            Curated Tour Packages
          </h1>
          <p className="mt-3 text-base text-[#526577]">
            Twelve illustrative multi-day itineraries with transparent demonstration pricing in USD.
          </p>
        </div>

        <div className="mt-8 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between bg-[#EDF6FC]/70 p-4 rounded-2xl border border-[#DFE7EE]">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#526577] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tour or destination..."
              className="w-full h-11 pl-10 pr-4 rounded-xl bg-white border border-[#DFE7EE] text-sm text-[#142534] focus:outline-none focus:border-[#0964C6]"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {styles.map((style) => (
              <button
                key={style}
                type="button"
                onClick={() => setSelectedStyle(style)}
                className={`px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                  selectedStyle === style
                    ? "bg-[#0964C6] text-white"
                    : "bg-white text-[#526577] hover:text-[#102C46] border border-[#DFE7EE]"
                }`}
              >
                {style}
              </button>
            ))}
            {selectedDest && (
              <button
                type="button"
                onClick={() => setSelectedDest("")}
                className="px-3.5 py-2 rounded-full text-xs font-semibold bg-[#102C46] text-white whitespace-nowrap"
              >
                Clear Destination
              </button>
            )}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((tour) => (
            <TourCard key={tour.id} tour={tour} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-[#526577]">
            No tours match your current filters.
          </div>
        )}
      </div>
    </div>
  );
}

export default function ToursPage() {
  return (
    <Suspense fallback={<div className="vayora-container py-16 text-[#526577]">Loading tours...</div>}>
      <ToursContent />
    </Suspense>
  );
}
