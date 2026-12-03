"use client";

import React, { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { tours } from "@/data/tours";
import { TourCard } from "@/components/tours/TourCard";

function PackagesContent() {
  const searchParams = useSearchParams();
  const initialDest = searchParams.get("destination") || "";
  const initialMax = Number(searchParams.get("maxPrice") || "3000");

  const [maxPrice, setMaxPrice] = useState(initialMax);
  const [selectedDest, setSelectedDest] = useState(initialDest);

  const filtered = useMemo(() => {
    return tours.filter((t) => {
      const matchesPrice = t.priceUsd <= maxPrice;
      const matchesDest = !selectedDest || t.destinationSlug === selectedDest;
      return matchesPrice && matchesDest;
    });
  }, [maxPrice, selectedDest]);

  return (
    <div className="py-12 md:py-16">
      <div className="vayora-container">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0964C6]">
            PACKAGES
          </span>
          <h1 className="mt-2 font-sans font-extrabold text-3xl md:text-5xl text-[#102C46]">
            Travel Packages
          </h1>
          <p className="mt-3 text-base text-[#526577]">
            Complete multi-day travel packages combining accommodation concepts, transfers, and curated activities.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4 bg-[#EDF6FC]/70 p-4 rounded-2xl border border-[#DFE7EE]">
          <div className="flex items-center gap-3">
            <label className="text-xs font-semibold text-[#526577]">
              Max Illustrative Budget:
            </label>
            <select
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="h-10 px-3 rounded-xl bg-white border border-[#DFE7EE] text-sm font-medium text-[#142534]"
            >
              <option value={1000}>Up to $1,000</option>
              <option value={1500}>Up to $1,500</option>
              <option value={2000}>Up to $2,000</option>
              <option value={3000}>All Packages</option>
            </select>
          </div>
          {selectedDest && (
            <button
              type="button"
              onClick={() => setSelectedDest("")}
              className="px-3.5 py-2 rounded-full text-xs font-semibold bg-[#102C46] text-white"
            >
              Clear Destination Filter
            </button>
          )}
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((tour) => (
            <TourCard key={tour.id} tour={tour} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function PackagesPage() {
  return (
    <Suspense fallback={<div className="vayora-container py-16 text-[#526577]">Loading packages...</div>}>
      <PackagesContent />
    </Suspense>
  );
}
