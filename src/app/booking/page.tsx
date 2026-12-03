"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Info, CheckCircle2, ArrowLeft, ArrowRight } from "lucide-react";
import { useTravelStore } from "@/store/travelStore";
import { tours } from "@/data/tours";

const steps = [
  "01 — Select Travel Option",
  "02 — Travel Dates",
  "03 — Travelers & Rooms",
  "04 — Review Your Journey",
  "05 — Booking Preview",
];

export default function BookingPage() {
  const router = useRouter();
  const { bookingDraft, setBookingDraft } = useTravelStore();

  const initialDraft = bookingDraft || {
    optionType: "tour" as const,
    slug: tours[0].slug,
    title: tours[0].name,
    destinationName: tours[0].destinationName,
    startDate: "2026-06-15",
    endDate: "2026-06-21",
    adults: 2,
    children: 0,
    rooms: 1,
    unitPriceUsd: tours[0].priceUsd,
    durationOrNights: tours[0].durationDays,
    optionalAddons: [],
    contactName: "Alex Mercer (Sample)",
    contactEmail: "traveler@example.com",
  };

  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState(initialDraft);

  const baseTotal =
    draft.optionType === "tour"
      ? draft.unitPriceUsd * (draft.adults + draft.children)
      : draft.unitPriceUsd * draft.durationOrNights * draft.rooms;

  const addonsTotal = draft.optionalAddons.reduce((s, a) => s + a.priceUsd, 0);
  const grandTotal = baseTotal + addonsTotal;

  const handleConfirmPreview = () => {
    const ref = `VAY-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    setBookingDraft({ ...draft, previewReference: ref });
    router.push("/booking-confirmation");
  };

  return (
    <div className="py-12 md:py-16 bg-[#EDF6FC]/35 min-h-screen">
      <div className="vayora-container max-w-4xl">
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0964C6]">
          BOOKING PREVIEW
        </span>
        <h1 className="mt-1 font-sans font-extrabold text-3xl md:text-4xl text-[#102C46]">
          Preview Your Journey
        </h1>

        {/* Clear Disclosure */}
        <div className="mt-5 p-4 rounded-2xl bg-white border border-[#DFE7EE] flex items-start gap-3">
          <Info className="w-5 h-5 text-[#0964C6] shrink-0 mt-0.5" />
          <p className="text-sm text-[#526577]">
            <strong>Demonstration Booking Preview:</strong> No real reservation will be created, no payment is collected, and no personal data is transmitted. Do not enter passport numbers or payment card details.
          </p>
        </div>

        {/* Stepper */}
        <div className="mt-6 flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
          {steps.map((label, idx) => (
            <button
              key={label}
              type="button"
              onClick={() => setStep(idx)}
              className={`px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                step === idx
                  ? "bg-[#0964C6] text-white"
                  : idx < step
                  ? "bg-[#EDF6FC] text-[#0964C6]"
                  : "bg-white text-[#526577] border border-[#DFE7EE]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Step Card */}
        <div className="mt-6 bg-white rounded-3xl border border-[#DFE7EE] p-6 md:p-8 shadow-sm space-y-6">
          {step === 0 && (
            <div className="space-y-4">
              <h2 className="font-sans font-bold text-xl text-[#102C46]">
                Selected Travel Option
              </h2>
              <div className="p-4 rounded-2xl bg-[#EDF6FC]/60 border border-[#DFE7EE]">
                <p className="font-bold text-lg text-[#102C46]">{draft.title}</p>
                <p className="text-sm text-[#526577]">{draft.destinationName}</p>
                <p className="mt-2 text-sm font-semibold text-[#0964C6]">
                  ${draft.unitPriceUsd.toLocaleString()}{" "}
                  {draft.optionType === "tour" ? "per traveler" : "per night"}
                </p>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <h2 className="font-sans font-bold text-xl text-[#102C46]">
                Travel Dates
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#526577] mb-1">
                    Start Date
                  </label>
                  <input
                    type="date"
                    value={draft.startDate}
                    onChange={(e) =>
                      setDraft({ ...draft, startDate: e.target.value })
                    }
                    className="w-full h-11 px-3 rounded-xl border border-[#DFE7EE] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#526577] mb-1">
                    End Date
                  </label>
                  <input
                    type="date"
                    value={draft.endDate}
                    onChange={(e) =>
                      setDraft({ ...draft, endDate: e.target.value })
                    }
                    className="w-full h-11 px-3 rounded-xl border border-[#DFE7EE] text-sm"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h2 className="font-sans font-bold text-xl text-[#102C46]">
                Travelers &amp; Rooms
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#526577] mb-1">
                    Adults
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={draft.adults}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        adults: Math.max(1, Number(e.target.value)),
                      })
                    }
                    className="w-full h-11 px-3 rounded-xl border border-[#DFE7EE] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#526577] mb-1">
                    Children
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={6}
                    value={draft.children}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        children: Math.max(0, Number(e.target.value)),
                      })
                    }
                    className="w-full h-11 px-3 rounded-xl border border-[#DFE7EE] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#526577] mb-1">
                    Rooms
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={5}
                    value={draft.rooms}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        rooms: Math.max(1, Number(e.target.value)),
                      })
                    }
                    className="w-full h-11 px-3 rounded-xl border border-[#DFE7EE] text-sm"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h2 className="font-sans font-bold text-xl text-[#102C46]">
                Review Your Journey
              </h2>
              <div className="p-5 rounded-2xl bg-[#EDF6FC]/60 border border-[#DFE7EE] space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#526577]">Option</span>
                  <span className="font-semibold text-[#102C46]">{draft.title}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#526577]">Dates</span>
                  <span className="font-semibold text-[#102C46]">
                    {draft.startDate} → {draft.endDate}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#526577]">Travelers</span>
                  <span className="font-semibold text-[#102C46]">
                    {draft.adults} Adults, {draft.children} Children
                  </span>
                </div>
                <div className="pt-3 border-t border-[#DFE7EE] flex justify-between text-base">
                  <span className="font-bold text-[#102C46]">
                    Illustrative Total
                  </span>
                  <span className="font-extrabold text-[#0964C6]">
                    ${grandTotal.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <h2 className="font-sans font-bold text-xl text-[#102C46]">
                Sample Contact &amp; Preview Confirmation
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#526577] mb-1">
                    Sample Name (Optional)
                  </label>
                  <input
                    type="text"
                    value={draft.contactName || ""}
                    onChange={(e) =>
                      setDraft({ ...draft, contactName: e.target.value })
                    }
                    className="w-full h-11 px-3 rounded-xl border border-[#DFE7EE] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#526577] mb-1">
                    Sample Email (Optional)
                  </label>
                  <input
                    type="email"
                    value={draft.contactEmail || ""}
                    onChange={(e) =>
                      setDraft({ ...draft, contactEmail: e.target.value })
                    }
                    className="w-full h-11 px-3 rounded-xl border border-[#DFE7EE] text-sm"
                  />
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#526577]">
                <CheckCircle2 className="w-4 h-4 text-[#0964C6]" />
                <span>Ready to generate your local booking preview summary.</span>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="pt-4 border-t border-[#DFE7EE] flex items-center justify-between">
            <button
              type="button"
              disabled={step === 0}
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              className="px-4 py-2.5 rounded-xl border border-[#DFE7EE] text-sm font-semibold text-[#102C46] disabled:opacity-40 flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            {step < steps.length - 1 ? (
              <button
                type="button"
                onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))}
                className="px-6 py-2.5 rounded-xl bg-[#0964C6] hover:bg-[#0751A3] text-white text-sm font-semibold flex items-center gap-1.5"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleConfirmPreview}
                className="px-6 py-3 rounded-xl bg-[#0964C6] hover:bg-[#0751A3] text-white text-sm font-semibold"
              >
                Preview Booking
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
