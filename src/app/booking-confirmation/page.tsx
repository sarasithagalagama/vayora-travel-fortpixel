"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, Compass, Info } from "lucide-react";
import { useTravelStore } from "@/store/travelStore";

export default function BookingConfirmationPage() {
  const { bookingDraft, activeTripId, addActivityToTrip } = useTravelStore();

  const total = bookingDraft
    ? bookingDraft.optionType === "tour"
      ? bookingDraft.unitPriceUsd * (bookingDraft.adults + bookingDraft.children)
      : bookingDraft.unitPriceUsd *
        bookingDraft.durationOrNights *
        bookingDraft.rooms
    : 0;

  return (
    <div className="py-12 md:py-16 bg-[#EDF6FC]/35 min-h-screen">
      <div className="vayora-container max-w-2xl">
        <div className="bg-white rounded-3xl border border-[#DFE7EE] p-8 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-[#EDF6FC] flex items-center justify-center text-[#0964C6]">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0964C6]">
                BOOKING PREVIEW GENERATED
              </span>
              <h1 className="font-sans font-extrabold text-2xl md:text-3xl text-[#102C46]">
                Your Journey at a Glance
              </h1>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#F5EFE5] border border-[#DFE7EE] flex items-start gap-3">
            <Info className="w-5 h-5 text-[#0964C6] shrink-0 mt-0.5" />
            <p className="text-xs md:text-sm text-[#526577]">
              No real reservation has been made and no payment has been collected. This is a locally generated demonstration preview.
            </p>
          </div>

          {bookingDraft ? (
            <div className="p-5 rounded-2xl bg-[#EDF6FC]/60 border border-[#DFE7EE] space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-[#526577]">Preview Reference</span>
                <span className="font-mono font-bold text-[#0964C6]">
                  {bookingDraft.previewReference || "VAY-PREVIEW"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#526577]">Selected Option</span>
                <span className="font-semibold text-[#102C46]">
                  {bookingDraft.title}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#526577]">Destination</span>
                <span className="font-semibold text-[#102C46]">
                  {bookingDraft.destinationName}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#526577]">Travel Dates</span>
                <span className="font-semibold text-[#102C46]">
                  {bookingDraft.startDate} → {bookingDraft.endDate}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#526577]">Travelers</span>
                <span className="font-semibold text-[#102C46]">
                  {bookingDraft.adults} Adults, {bookingDraft.children} Children
                </span>
              </div>
              <div className="pt-3 border-t border-[#DFE7EE] flex justify-between text-base">
                <span className="font-bold text-[#102C46]">Estimated Total</span>
                <span className="font-extrabold text-[#0964C6]">
                  ${total.toLocaleString()}
                </span>
              </div>
            </div>
          ) : (
            <p className="text-sm text-[#526577]">
              No active booking preview found. Select a tour or hotel to preview a booking.
            </p>
          )}

          <div className="flex flex-wrap gap-3 pt-2">
            {bookingDraft && (
              <button
                type="button"
                onClick={() =>
                  addActivityToTrip(activeTripId, {
                    title: bookingDraft.title,
                    category: bookingDraft.optionType,
                    dayNumber: 1,
                    costCents: total * 100,
                  })
                }
                className="px-5 py-3 rounded-xl bg-[#0964C6] text-white text-sm font-semibold flex items-center gap-2"
              >
                <Compass className="w-4 h-4" />
                <span>Save to Trip Planner</span>
              </button>
            )}
            <Link
              href="/destinations"
              className="px-5 py-3 rounded-xl border border-[#DFE7EE] text-[#102C46] text-sm font-semibold hover:border-[#0964C6]"
            >
              Continue Exploring
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
