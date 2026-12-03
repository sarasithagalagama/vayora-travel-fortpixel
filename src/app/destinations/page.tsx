"use client";

import React, { useMemo, useState } from "react";
import { destinations } from "@/data/destinations";
import { DestinationCard } from "@/components/destinations/DestinationCard";
import { Search } from "lucide-react";

const regions = ["All", "Mediterranean", "Southeast Asia", "Western Europe", "South Asia", "Middle East", "East Asia", "Indian Ocean", "Central Europe", "Southern Europe", "Eurasia"];

export default function DestinationsPage() {
  const [query, setQuery] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("All");

  const filtered = useMemo(() => {
    return destinations.filter((d) => {
      const matchesRegion = selectedRegion === "All" || d.region === selectedRegion;
      const matchesQuery =
        !query.trim() ||
        d.name.toLowerCase().includes(query.toLowerCase()) ||
        d.country.toLowerCase().includes(query.toLowerCase()) ||
        d.travelStyle.toLowerCase().includes(query.toLowerCase());
      return matchesRegion && matchesQuery;
    });
  }, [query, selectedRegion]);

  return (
    <div className="py-12 md:py-16">
      <div className="vayora-container">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0964C6]">
            DESTINATIONS
          </span>
          <h1 className="mt-2 font-sans font-extrabold text-3xl md:text-5xl text-[#102C46]">
            Explore Destinations
          </h1>
          <p className="mt-3 text-base text-[#526577]">
            Discover twelve curated regions across coastal islands, cultural capitals, and alpine landscapes.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="mt-8 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between bg-[#EDF6FC]/70 p-4 rounded-2xl border border-[#DFE7EE]">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#526577] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search destination, country, or style..."
              className="w-full h-11 pl-10 pr-4 rounded-xl bg-white border border-[#DFE7EE] text-sm text-[#142534] focus:outline-none focus:border-[#0964C6]"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {regions.slice(0, 6).map((region) => (
              <button
                key={region}
                type="button"
                onClick={() => setSelectedRegion(region)}
                className={`px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                  selectedRegion === region
                    ? "bg-[#0964C6] text-white"
                    : "bg-white text-[#526577] hover:text-[#102C46] border border-[#DFE7EE]"
                }`}
              >
                {region}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((dest) => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-[#526577]">
            No destinations match your current filter.
          </div>
        )}
      </div>
    </div>
  );
}
