"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Compass, BedDouble, Calendar } from "lucide-react";
import { HotelConcept } from "@/types/travel";
import { useTravelStore } from "@/store/travelStore";

export function HotelDetailClient({ hotel }: { hotel: HotelConcept }) {
  const router = useRouter();
  const [selectedRoomId, setSelectedRoomId] = useState(hotel.rooms[0].id);
  const [checkIn, setCheckIn] = useState("2026-06-15");
  const [checkOut, setCheckOut] = useState("2026-06-20");
  const [guests, setGuests] = useState(2);
  const [addedToPlanner, setAddedToPlanner] = useState(false);

  const activeTripId = useTravelStore((s) => s.activeTripId);
  const addActivityToTrip = useTravelStore((s) => s.addActivityToTrip);
  const setBookingDraft = useTravelStore((s) => s.setBookingDraft);

  const selectedRoom =
    hotel.rooms.find((r) => r.id === selectedRoomId) || hotel.rooms[0];

  const nights = useMemo(() => {
    const start = new Date(checkIn).getTime();
    const end = new Date(checkOut).getTime();
    const diff = Math.round((end - start) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 1;
  }, [checkIn, checkOut]);

  const totalUsd = selectedRoom.nightlyRateUsd * nights;

  const handlePreviewBooking = () => {
    setBookingDraft({
      optionType: "hotel",
      slug: hotel.slug,
      title: `${hotel.name} — ${selectedRoom.name}`,
      destinationName: hotel.destinationName,
      startDate: checkIn,
      endDate: checkOut,
      adults: guests,
      children: 0,
      rooms: 1,
      unitPriceUsd: selectedRoom.nightlyRateUsd,
      durationOrNights: nights,
      optionalAddons: [],
    });
    router.push("/booking");
  };

  const handleAddToPlanner = () => {
    addActivityToTrip(activeTripId, {
      title: `${hotel.name} (${nights} nights, ${selectedRoom.name})`,
      category: "hotel",
      dayNumber: 1,
      timeSlot: hotel.checkInTime,
      costCents: totalUsd * 100,
      notes: `${nights} nights × $${selectedRoom.nightlyRateUsd}/night illustrative rate`,
    });
    setAddedToPlanner(true);
  };

  return (
    <div className="vayora-container py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
      <div className="lg:col-span-8 space-y-10">
        <div>
          <h2 className="font-sans font-bold text-2xl text-[#102C46]">
            Property Overview
          </h2>
          <p className="mt-3 text-base text-[#526577] leading-relaxed">
            {hotel.description}
          </p>
        </div>

        <div>
          <h2 className="font-sans font-bold text-2xl text-[#102C46]">
            Facilities
          </h2>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {hotel.facilities.map((f) => (
              <span
                key={f}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#EDF6FC] text-[#102C46] text-sm font-medium"
              >
                <Check className="w-4 h-4 text-[#0964C6]" />
                {f}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-sans font-bold text-2xl text-[#102C46] mb-4">
            Select Room Concept
          </h2>
          <div className="space-y-4">
            {hotel.rooms.map((room) => {
              const active = room.id === selectedRoom.id;
              return (
                <div
                  key={room.id}
                  onClick={() => setSelectedRoomId(room.id)}
                  className={`cursor-pointer p-5 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                    active
                      ? "border-[#0964C6] bg-[#EDF6FC]/50 shadow-xs"
                      : "border-[#DFE7EE] bg-white hover:border-[#0964C6]/50"
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <BedDouble className="w-4 h-4 text-[#0964C6]" />
                      <h3 className="font-sans font-bold text-lg text-[#102C46]">
                        {room.name}
                      </h3>
                    </div>
                    <p className="text-xs text-[#526577]">
                      {room.sizeSqm} m² • {room.bedType} • Up to {room.maxAdults} adults
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {room.features.map((feat) => (
                        <span
                          key={feat}
                          className="text-xs px-2.5 py-0.5 rounded-full bg-white border border-[#DFE7EE] text-[#526577]"
                        >
                          {feat}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="text-left sm:text-right shrink-0">
                    <span className="font-sans font-extrabold text-2xl text-[#102C46]">
                      ${room.nightlyRateUsd}
                    </span>
                    <span className="text-xs text-[#526577]"> / night</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <aside className="lg:col-span-4">
        <div className="sticky top-24 p-6 rounded-3xl bg-white border border-[#DFE7EE] shadow-lg space-y-5">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#526577]">
              {selectedRoom.name}
            </span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="font-sans font-extrabold text-3xl text-[#102C46]">
                ${selectedRoom.nightlyRateUsd}
              </span>
              <span className="text-sm text-[#526577]">/ night</span>
            </div>
          </div>

          <div className="space-y-3 pt-2 border-t border-[#DFE7EE]">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-semibold text-[#526577] mb-1">
                  Check-in
                </label>
                <div className="relative flex items-center">
                  <Calendar className="w-3.5 h-3.5 text-[#0964C6] absolute left-2.5 pointer-events-none" />
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full h-10 pl-8 pr-2 rounded-xl border border-[#DFE7EE] text-xs font-medium text-[#142534]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#526577] mb-1">
                  Check-out
                </label>
                <input
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full h-10 px-2.5 rounded-xl border border-[#DFE7EE] text-xs font-medium text-[#142534]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#526577] mb-1">
                Guests
              </label>
              <select
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full h-11 px-3 rounded-xl border border-[#DFE7EE] text-sm font-medium text-[#142534]"
              >
                {[1, 2, 3, 4].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? "Guest" : "Guests"}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#EDF6FC] flex items-center justify-between">
            <span className="text-sm font-semibold text-[#102C46]">
              Total ({nights} {nights === 1 ? "night" : "nights"})
            </span>
            <span className="font-sans font-extrabold text-xl text-[#0964C6]">
              ${totalUsd.toLocaleString()}
            </span>
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={handlePreviewBooking}
              className="w-full py-3.5 px-4 rounded-xl bg-[#0964C6] hover:bg-[#0751A3] text-white font-semibold text-sm transition-colors"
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
          </div>

          <p className="text-[11px] text-[#526577]">
            Fictional accommodation concept. No live availability or real reservations.
          </p>
        </div>
      </aside>
    </div>
  );
}
