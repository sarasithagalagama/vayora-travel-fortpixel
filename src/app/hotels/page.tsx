"use client";

import React, { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Building2, Heart, Users, ArrowRight } from "lucide-react";
import { hotels } from "@/data/hotels";
import { SmartImage } from "@/components/ui/SmartImage";
import { useTravelStore } from "@/store/travelStore";

const types = [
  "All",
  "Luxury Coastal Resort",
  "Boutique City Hotel",
  "Tropical Private Villa",
  "Mountain Retreat",
  "Contemporary Business Hotel",
  "Beachfront Accommodation",
];

function HotelsContent() {
  const searchParams = useSearchParams();
  const initialDest = searchParams.get("destination") || "";

  const [selectedDest, setSelectedDest] = useState(initialDest);
  const [selectedType, setSelectedType] = useState("All");
  const [maxRate, setMaxRate] = useState(800);
  const [sortBy, setSortBy] = useState<"price-asc" | "price-desc">("price-asc");

  const toggleSaveItem = useTravelStore((s) => s.toggleSaveItem);
  const savedItems = useTravelStore((s) => s.savedItems);

  const filtered = useMemo(() => {
    return hotels
      .filter((h) => {
        const matchDest = !selectedDest || h.destinationSlug === selectedDest;
        const matchType = selectedType === "All" || h.type === selectedType;
        const matchRate = h.nightlyRateUsd <= maxRate;
        return matchDest && matchType && matchRate;
      })
      .sort((a, b) =>
        sortBy === "price-asc"
          ? a.nightlyRateUsd - b.nightlyRateUsd
          : b.nightlyRateUsd - a.nightlyRateUsd
      );
  }, [selectedDest, selectedType, maxRate, sortBy]);

  return (
    <div className="py-12 md:py-16">
      <div className="vayora-container">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0964C6]">
            ACCOMMODATION CONCEPTS
          </span>
          <h1 className="mt-2 font-sans font-extrabold text-3xl md:text-5xl text-[#102C46]">
            Hotels &amp; Resorts
          </h1>
          <p className="mt-3 text-base text-[#526577]">
            Explore eight fictional accommodation concepts with illustrative nightly rates and room configurations.
          </p>
        </div>

        {/* Filters */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4 bg-[#EDF6FC]/70 p-4 rounded-2xl border border-[#DFE7EE]">
          <div>
            <label className="block text-xs font-semibold text-[#526577] mb-1">
              Accommodation Type
            </label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full h-11 px-3 rounded-xl bg-white border border-[#DFE7EE] text-sm font-medium text-[#142534]"
            >
              {types.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#526577] mb-1">
              Max Nightly Rate (${maxRate})
            </label>
            <input
              type="range"
              min={200}
              max={800}
              step={50}
              value={maxRate}
              onChange={(e) => setMaxRate(Number(e.target.value))}
              className="w-full mt-3 accent-[#0964C6]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#526577] mb-1">
              Sort By
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "price-asc" | "price-desc")}
              className="w-full h-11 px-3 rounded-xl bg-white border border-[#DFE7EE] text-sm font-medium text-[#142534]"
            >
              <option value="price-asc">Lowest Nightly Rate</option>
              <option value="price-desc">Highest Nightly Rate</option>
            </select>
          </div>

          <div className="flex items-end">
            {selectedDest && (
              <button
                type="button"
                onClick={() => setSelectedDest("")}
                className="w-full h-11 rounded-xl bg-[#102C46] text-white text-xs font-semibold"
              >
                Show All Destinations
              </button>
            )}
          </div>
        </div>

        {/* Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((hotel) => {
            const isSaved = savedItems.some((s) => s.id === hotel.id);
            return (
              <article
                key={hotel.id}
                className="group bg-white rounded-2xl border border-[#DFE7EE] overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#EDF6FC]">
                  <SmartImage
                    src={hotel.heroImage}
                    alt={hotel.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-white/95 text-[#102C46] text-xs font-semibold">
                      {hotel.type}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        toggleSaveItem({
                          id: hotel.id,
                          type: "hotel",
                          slug: hotel.slug,
                          title: hotel.name,
                          subtitle: hotel.destinationName,
                          image: hotel.heroImage,
                          priceUsd: hotel.nightlyRateUsd,
                        })
                      }
                      aria-label={`Save ${hotel.name}`}
                      className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
                        isSaved
                          ? "bg-[#0964C6] text-white"
                          : "bg-white/95 text-[#102C46]"
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${isSaved ? "fill-current" : ""}`} />
                    </button>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#526577]">
                    <Building2 className="w-3.5 h-3.5 text-[#0964C6]" />
                    <span>{hotel.destinationName}</span>
                    <span>•</span>
                    <Users className="w-3.5 h-3.5 text-[#0964C6]" />
                    <span>Up to {hotel.maxOccupancy} guests</span>
                  </div>

                  <h2 className="mt-2 font-sans font-bold text-xl text-[#102C46] group-hover:text-[#0964C6] transition-colors">
                    <Link href={`/hotels/${hotel.slug}`}>{hotel.name}</Link>
                  </h2>

                  <p className="mt-2 text-sm text-[#526577] line-clamp-2 flex-1">
                    {hotel.description}
                  </p>

                  <div className="mt-4 pt-4 border-t border-[#DFE7EE] flex items-center justify-between">
                    <div>
                      <span className="block text-[11px] uppercase tracking-wider text-[#526577]">
                        Illustrative rate
                      </span>
                      <span className="font-sans font-bold text-xl text-[#102C46]">
                        ${hotel.nightlyRateUsd}
                      </span>
                      <span className="text-xs text-[#526577]"> / night</span>
                    </div>

                    <Link
                      href={`/hotels/${hotel.slug}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#EDF6FC] hover:bg-[#0964C6] text-[#0964C6] hover:text-white text-sm font-semibold transition-colors"
                    >
                      <span>View Property</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function HotelsPage() {
  return (
    <Suspense fallback={<div className="vayora-container py-16 text-[#526577]">Loading hotels...</div>}>
      <HotelsContent />
    </Suspense>
  );
}
