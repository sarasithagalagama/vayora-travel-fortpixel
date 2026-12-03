"use client";

import React, { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Plane,
  ArrowLeftRight,
  Clock,
  Briefcase,
  Info,
  Compass,
} from "lucide-react";
import {
  airports,
  formatDuration,
  generateIllustrativeFlights,
} from "@/data/flights";
import { FlightOffer } from "@/types/travel";
import { useTravelStore } from "@/store/travelStore";

function FlightsContent() {
  const searchParams = useSearchParams();
  const [origin, setOrigin] = useState(searchParams.get("origin") || "NYC");
  const [destination, setDestination] = useState(
    searchParams.get("destination") || "JTR"
  );
  const [cabin, setCabin] = useState<FlightOffer["cabinClass"]>(
    (searchParams.get("cabin") as FlightOffer["cabinClass"]) || "Economy"
  );
  const [travelers, setTravelers] = useState(
    Number(searchParams.get("travelers") || "2")
  );
  const [stopsFilter, setStopsFilter] = useState<"all" | "0" | "1">("all");
  const [sortBy, setSortBy] = useState<"price" | "duration" | "departure">(
    "price"
  );
  const [addedId, setAddedId] = useState<string | null>(null);

  const activeTripId = useTravelStore((s) => s.activeTripId);
  const addActivityToTrip = useTravelStore((s) => s.addActivityToTrip);

  const flights = useMemo(() => {
    const raw = generateIllustrativeFlights(origin, destination, cabin);
    return raw
      .filter((f) =>
        stopsFilter === "all" ? true : String(f.stops) === stopsFilter
      )
      .sort((a, b) => {
        if (sortBy === "price") return a.baseFareUsd - b.baseFareUsd;
        if (sortBy === "duration") return a.durationMinutes - b.durationMinutes;
        return a.departureTime.localeCompare(b.departureTime);
      });
  }, [origin, destination, cabin, stopsFilter, sortBy]);

  const handleAddFlight = (flight: FlightOffer) => {
    addActivityToTrip(activeTripId, {
      title: `Flight ${flight.originCode} → ${flight.destinationCode} (${flight.flightNumber})`,
      category: "flight",
      dayNumber: 1,
      timeSlot: flight.departureTime,
      costCents: flight.baseFareUsd * travelers * 100,
      notes: `${travelers} travelers • ${flight.cabinClass} • Illustrative fare`,
    });
    setAddedId(flight.id);
  };

  return (
    <div className="py-12 md:py-16">
      <div className="vayora-container">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0964C6]">
            ILLUSTRATIVE FLIGHT SEARCH
          </span>
          <h1 className="mt-2 font-sans font-extrabold text-3xl md:text-5xl text-[#102C46]">
            Compare Flight Routes
          </h1>
          <p className="mt-3 text-base text-[#526577]">
            Explore synthetic schedules and illustrative fares for trip planning.
          </p>
        </div>

        {/* Notice */}
        <div className="mt-6 p-4 rounded-2xl bg-[#EDF6FC] border border-[#DFE7EE] flex items-start gap-3">
          <Info className="w-5 h-5 text-[#0964C6] shrink-0 mt-0.5" />
          <p className="text-sm text-[#142534]">
            <strong>Illustrative Flight Results:</strong> All carriers, schedules, and fares shown below are synthetic demonstration data for planning purposes and do not represent live airline availability.
          </p>
        </div>

        {/* Search Controls */}
        <div className="mt-6 bg-white p-5 rounded-2xl border border-[#DFE7EE] shadow-xs grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
          <div className="md:col-span-3">
            <label className="block text-xs font-semibold text-[#526577] mb-1">
              Origin
            </label>
            <select
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              className="w-full h-11 px-3 rounded-xl border border-[#DFE7EE] text-sm font-medium"
            >
              {airports.map((a) => (
                <option key={a.code} value={a.code}>
                  {a.city} ({a.code})
                </option>
              ))}
            </select>
          </div>

          <div className="hidden md:flex md:col-span-1 justify-center pb-1">
            <button
              type="button"
              onClick={() => {
                setOrigin(destination);
                setDestination(origin);
              }}
              aria-label="Swap airports"
              className="w-9 h-9 rounded-full border border-[#DFE7EE] flex items-center justify-center text-[#0964C6] hover:bg-[#EDF6FC]"
            >
              <ArrowLeftRight className="w-4 h-4" />
            </button>
          </div>

          <div className="md:col-span-3">
            <label className="block text-xs font-semibold text-[#526577] mb-1">
              Destination
            </label>
            <select
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full h-11 px-3 rounded-xl border border-[#DFE7EE] text-sm font-medium"
            >
              {airports.map((a) => (
                <option key={a.code} value={a.code}>
                  {a.city} ({a.code})
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <label className="block text-xs font-semibold text-[#526577] mb-1">
              Cabin Class
            </label>
            <select
              value={cabin}
              onChange={(e) =>
                setCabin(e.target.value as FlightOffer["cabinClass"])
              }
              className="w-full h-11 px-3 rounded-xl border border-[#DFE7EE] text-sm font-medium"
            >
              <option value="Economy">Economy</option>
              <option value="Premium Economy">Premium Economy</option>
              <option value="Business">Business</option>
              <option value="First">First</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-[#526577] mb-1">
              Travelers
            </label>
            <select
              value={travelers}
              onChange={(e) => setTravelers(Number(e.target.value))}
              className="w-full h-11 px-3 rounded-xl border border-[#DFE7EE] text-sm font-medium"
            >
              {[1, 2, 3, 4].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? "Traveler" : "Travelers"}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Filter & Sort */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {[
              { id: "all", label: "All Stops" },
              { id: "0", label: "Nonstop" },
              { id: "1", label: "1 Stop" },
            ].map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setStopsFilter(s.id as "all" | "0" | "1")}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold ${
                  stopsFilter === s.id
                    ? "bg-[#0964C6] text-white"
                    : "bg-[#EDF6FC] text-[#526577]"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value as "price" | "duration" | "departure")
            }
            className="h-10 px-3 rounded-xl border border-[#DFE7EE] text-xs font-semibold text-[#102C46]"
          >
            <option value="price">Sort: Lowest Fare</option>
            <option value="duration">Sort: Shortest Duration</option>
            <option value="departure">Sort: Earliest Departure</option>
          </select>
        </div>

        {/* Results */}
        <div className="mt-6 space-y-4">
          {flights.map((flight) => (
            <div
              key={flight.id}
              className="bg-white rounded-2xl border border-[#DFE7EE] p-5 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#EDF6FC] flex items-center justify-center text-[#0964C6] shrink-0">
                  <Plane className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-sans font-bold text-base text-[#102C46]">
                    {flight.carrierName}
                  </p>
                  <p className="text-xs text-[#526577]">
                    {flight.flightNumber} • {flight.cabinClass}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div>
                  <p className="font-sans font-bold text-xl text-[#102C46]">
                    {flight.departureTime}
                  </p>
                  <p className="text-xs font-semibold text-[#526577]">
                    {flight.originCode}
                  </p>
                </div>

                <div className="text-center px-3">
                  <p className="text-xs text-[#526577] flex items-center gap-1 justify-center">
                    <Clock className="w-3 h-3" />
                    {formatDuration(flight.durationMinutes)}
                  </p>
                  <div className="w-24 h-px bg-[#DFE7EE] my-1.5" />
                  <p className="text-[11px] font-medium text-[#0964C6]">
                    {flight.stops === 0
                      ? "Nonstop"
                      : `1 stop (${flight.stopCity})`}
                  </p>
                </div>

                <div>
                  <p className="font-sans font-bold text-xl text-[#102C46]">
                    {flight.arrivalTime}
                  </p>
                  <p className="text-xs font-semibold text-[#526577]">
                    {flight.destinationCode}
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-4 md:pt-0 border-t md:border-t-0 border-[#DFE7EE]">
                <div className="text-left md:text-right">
                  <p className="text-xs text-[#526577] flex items-center gap-1 md:justify-end">
                    <Briefcase className="w-3.5 h-3.5" />
                    {flight.baggage}
                  </p>
                  <p className="font-sans font-extrabold text-2xl text-[#102C46] mt-0.5">
                    ${(flight.baseFareUsd * travelers).toLocaleString()}
                  </p>
                  <p className="text-[11px] text-[#526577]">
                    ${flight.baseFareUsd} / person (illustrative)
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleAddFlight(flight)}
                  className="px-4 py-2.5 rounded-xl bg-[#0964C6] hover:bg-[#0751A3] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shrink-0"
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>
                    {addedId === flight.id ? "Added to Planner" : "Add to Planner"}
                  </span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function FlightsPage() {
  return (
    <Suspense fallback={<div className="vayora-container py-16 text-[#526577]">Loading flights...</div>}>
      <FlightsContent />
    </Suspense>
  );
}
