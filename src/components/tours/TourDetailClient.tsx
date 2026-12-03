"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ChevronDown,
  ChevronUp,
  Clock,
  Users,
  Check,
  X,
  Heart,
  Compass,
  Calendar,
} from "lucide-react";
import { TourPackage } from "@/types/travel";
import { useTravelStore } from "@/store/travelStore";

export function TourDetailClient({ tour }: { tour: TourPackage }) {
  const router = useRouter();
  const [openDays, setOpenDays] = useState<number[]>([1]);
  const [departureDate, setDepartureDate] = useState("2026-06-15");
  const [travelers, setTravelers] = useState(2);
  const [addedToPlanner, setAddedToPlanner] = useState(false);

  const toggleSaveItem = useTravelStore((s) => s.toggleSaveItem);
  const isSaved = useTravelStore((s) => s.isSaved(tour.id));
  const activeTripId = useTravelStore((s) => s.activeTripId);
  const addActivityToTrip = useTravelStore((s) => s.addActivityToTrip);
  const setBookingDraft = useTravelStore((s) => s.setBookingDraft);

  const toggleDay = (day: number) => {
    setOpenDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const totalUsd = tour.priceUsd * travelers;

  const handlePreviewBooking = () => {
    setBookingDraft({
      optionType: "tour",
      slug: tour.slug,
      title: tour.name,
      destinationName: tour.destinationName,
      startDate: departureDate,
      endDate: departureDate,
      adults: travelers,
      children: 0,
      rooms: 1,
      unitPriceUsd: tour.priceUsd,
      durationOrNights: tour.durationDays,
      optionalAddons: [],
    });
    router.push("/booking");
  };

  const handleAddToPlanner = () => {
    addActivityToTrip(activeTripId, {
      title: `${tour.name} (${tour.durationDays}-Day Package)`,
      category: "tour",
      dayNumber: 1,
      timeSlot: "09:00",
      costCents: totalUsd * 100,
      notes: `${travelers} travelers × $${tour.priceUsd} illustrative rate`,
    });
    setAddedToPlanner(true);
  };

  return (
    <div className="vayora-container py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
      {/* Left Content */}
      <div className="lg:col-span-8 space-y-10">
        <div className="flex flex-wrap items-center gap-4 text-sm text-[#526577] pb-6 border-b border-[#DFE7EE]">
          <span className="inline-flex items-center gap-1.5 font-medium text-[#102C46]">
            <Clock className="w-4 h-4 text-[#0964C6]" />
            {tour.durationDays} Days
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium text-[#102C46]">
            <Users className="w-4 h-4 text-[#0964C6]" />
            {tour.groupSize}
          </span>
          <span className="px-3 py-1 rounded-full bg-[#EDF6FC] text-[#0964C6] text-xs font-semibold">
            {tour.travelStyle}
          </span>
        </div>

        <div>
          <h2 className="font-sans font-bold text-2xl text-[#102C46]">Overview</h2>
          <p className="mt-3 text-base text-[#526577] leading-relaxed">{tour.overview}</p>
        </div>

        <div>
          <h2 className="font-sans font-bold text-2xl text-[#102C46]">
            Experience Highlights
          </h2>
          <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {tour.highlights.map((h) => (
              <li
                key={h}
                className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#EDF6FC]/60 text-sm text-[#142534]"
              >
                <Check className="w-4 h-4 text-[#0964C6] shrink-0 mt-0.5" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Expandable Day-by-Day Itinerary */}
        <div>
          <h2 className="font-sans font-bold text-2xl text-[#102C46] mb-4">
            Day-by-Day Itinerary
          </h2>
          <div className="space-y-3">
            {tour.itinerary.map((day) => {
              const isOpen = openDays.includes(day.day);
              return (
                <div
                  key={day.day}
                  className="rounded-2xl border border-[#DFE7EE] overflow-hidden bg-white"
                >
                  <button
                    type="button"
                    onClick={() => toggleDay(day.day)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-[#EDF6FC]/40 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="px-2.5 py-1 rounded-lg bg-[#0964C6] text-white text-xs font-bold">
                        Day {day.day}
                      </span>
                      <div>
                        <p className="font-sans font-bold text-base text-[#102C46]">
                          {day.title}
                        </p>
                        <p className="text-xs text-[#526577]">{day.location}</p>
                      </div>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-[#526577]" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-[#526577]" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-2 border-t border-[#DFE7EE] space-y-2.5">
                      <ul className="space-y-1.5 text-sm text-[#142534]">
                        {day.activities.map((act) => (
                          <li key={act} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#0964C6] mt-2 shrink-0" />
                            <span>{act}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="text-xs text-[#526577] italic">{day.notes}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Inclusions & Exclusions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-[#EDF6FC]/60 border border-[#DFE7EE]">
            <h3 className="font-sans font-bold text-lg text-[#102C46] mb-3">
              What&apos;s Included
            </h3>
            <ul className="space-y-2 text-sm text-[#142534]">
              {tour.inclusions.map((inc) => (
                <li key={inc} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#0964C6] shrink-0 mt-0.5" />
                  <span>{inc}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="p-6 rounded-2xl bg-slate-50 border border-[#DFE7EE]">
            <h3 className="font-sans font-bold text-lg text-[#102C46] mb-3">
              What&apos;s Excluded
            </h3>
            <ul className="space-y-2 text-sm text-[#526577]">
              {tour.exclusions.map((exc) => (
                <li key={exc} className="flex items-start gap-2">
                  <X className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                  <span>{exc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Right Sticky Booking Summary */}
      <aside className="lg:col-span-4">
        <div className="sticky top-24 p-6 rounded-3xl bg-white border border-[#DFE7EE] shadow-lg space-y-5">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#526577]">
              Illustrative Starting Price
            </span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="font-sans font-extrabold text-3xl text-[#102C46]">
                ${tour.priceUsd.toLocaleString()}
              </span>
              <span className="text-sm text-[#526577]">/ person</span>
            </div>
          </div>

          <div className="space-y-3 pt-2 border-t border-[#DFE7EE]">
            <div>
              <label className="block text-xs font-semibold text-[#526577] mb-1">
                Preferred Departure Date
              </label>
              <div className="relative flex items-center">
                <Calendar className="w-4 h-4 text-[#0964C6] absolute left-3 pointer-events-none" />
                <input
                  type="date"
                  value={departureDate}
                  onChange={(e) => setDepartureDate(e.target.value)}
                  className="w-full h-11 pl-9 pr-3 rounded-xl border border-[#DFE7EE] text-sm font-medium text-[#142534]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#526577] mb-1">
                Travelers
              </label>
              <select
                value={travelers}
                onChange={(e) => setTravelers(Number(e.target.value))}
                className="w-full h-11 px-3 rounded-xl border border-[#DFE7EE] text-sm font-medium text-[#142534]"
              >
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? "Traveler" : "Travelers"}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#EDF6FC] flex items-center justify-between">
            <span className="text-sm font-semibold text-[#102C46]">
              Estimated Total
            </span>
            <span className="font-sans font-extrabold text-xl text-[#0964C6]">
              ${totalUsd.toLocaleString()}
            </span>
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={handlePreviewBooking}
              className="w-full py-3.5 px-4 rounded-xl bg-[#0964C6] hover:bg-[#0751A3] text-white font-semibold text-sm transition-colors shadow-sm"
            >
              Preview Booking
            </button>

            <button
              type="button"
              onClick={handleAddToPlanner}
              className="w-full py-3 px-4 rounded-xl bg-[#EDF6FC] hover:bg-[#A7D8F5]/40 text-[#0964C6] font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <Compass className="w-4 h-4" />
              <span>{addedToPlanner ? "Added to Trip Planner" : "Add to Trip Planner"}</span>
            </button>

            <button
              type="button"
              onClick={() =>
                toggleSaveItem({
                  id: tour.id,
                  type: "tour",
                  slug: tour.slug,
                  title: tour.name,
                  subtitle: `${tour.durationDays} days • ${tour.destinationName}`,
                  image: tour.heroImage,
                  priceUsd: tour.priceUsd,
                })
              }
              className="w-full py-3 px-4 rounded-xl border border-[#DFE7EE] hover:border-[#0964C6] text-[#102C46] font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <Heart className={`w-4 h-4 ${isSaved ? "fill-[#0964C6] text-[#0964C6]" : ""}`} />
              <span>{isSaved ? "Saved in Trips" : "Save Tour"}</span>
            </button>
          </div>

          <p className="text-[11px] text-[#526577] leading-relaxed">
            Demonstration notice: No real travel booking or payment is created.
          </p>
        </div>
      </aside>
    </div>
  );
}
