"use client";

import React, { useMemo, useState } from "react";
import {
  Plus,
  Trash2,
  Copy,
  RotateCcw,
  Download,
  Printer,
  ArrowUp,
  ArrowDown,
  AlertTriangle,
  Wallet,
  Calendar,
} from "lucide-react";
import { useTravelStore } from "@/store/travelStore";
import { destinations } from "@/data/destinations";
import { experiences } from "@/data/experiences";
import { TravelStyle } from "@/types/travel";

export default function TripPlannerPage() {
  const {
    trips,
    activeTripId,
    setActiveTrip,
    createTrip,
    updateTripMeta,
    duplicateTrip,
    deleteTrip,
    resetPlanner,
    addActivityToTrip,
    removeActivityFromTrip,
    moveActivityDay,
    reorderActivity,
    savedItems,
  } = useTravelStore();

  const activeTrip =
    trips.find((t) => t.id === activeTripId) || trips[0];

  const [newActTitle, setNewActTitle] = useState("");
  const [newActDay, setNewActDay] = useState(1);
  const [newActTime, setNewActTime] = useState("10:00");
  const [newActCostUsd, setNewActCostUsd] = useState("0");
  const [showNewTripModal, setShowNewTripModal] = useState(false);

  // New trip form
  const [tripName, setTripName] = useState("");
  const [tripDestSlug, setTripDestSlug] = useState(destinations[0].slug);
  const [tripStart, setTripStart] = useState("2026-07-10");
  const [tripEnd, setTripEnd] = useState("2026-07-15");
  const [tripTravelers, setTripTravelers] = useState(2);
  const [tripStyle, setTripStyle] = useState<TravelStyle>("Beach");
  const [tripBudget, setTripBudget] = useState(3000);

  const dayCount = useMemo(() => {
    const start = new Date(activeTrip.startDate).getTime();
    const end = new Date(activeTrip.endDate).getTime();
    const diff = Math.round((end - start) / (1000 * 60 * 60 * 24)) + 1;
    return diff > 0 && diff <= 30 ? diff : 5;
  }, [activeTrip.startDate, activeTrip.endDate]);

  // Integer-cent budget calculations (avoiding double-counting package-included items)
  const budgetSummary = useMemo(() => {
    let flightCents = 0;
    let hotelCents = 0;
    let tourCents = 0;
    let activityCents = 0;

    for (const act of activeTrip.activities) {
      if (act.includedInPackage) continue;
      if (act.category === "flight") flightCents += act.costCents;
      else if (act.category === "hotel") hotelCents += act.costCents;
      else if (act.category === "tour") tourCents += act.costCents;
      else activityCents += act.costCents;
    }

    const totalCents =
      flightCents +
      hotelCents +
      tourCents +
      activityCents +
      activeTrip.transportAllowanceCents +
      activeTrip.miscAllowanceCents;

    return {
      flightCents,
      hotelCents,
      tourCents,
      activityCents,
      totalCents,
      budgetCents: activeTrip.budgetUsd * 100,
    };
  }, [activeTrip]);

  const handleAddActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newActTitle.trim()) return;
    const cents = Math.max(0, Math.round(Number(newActCostUsd || "0") * 100));
    addActivityToTrip(activeTrip.id, {
      title: newActTitle.trim(),
      category: "custom",
      dayNumber: newActDay,
      timeSlot: newActTime,
      costCents: cents,
    });
    setNewActTitle("");
    setNewActCostUsd("0");
  };

  const handleCreateTrip = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tripName.trim()) return;
    const dest = destinations.find((d) => d.slug === tripDestSlug) || destinations[0];
    createTrip({
      name: tripName.trim(),
      destinationSlug: dest.slug,
      destinationName: `${dest.name}, ${dest.country}`,
      startDate: tripStart,
      endDate: tripEnd,
      travelers: tripTravelers,
      travelStyle: tripStyle,
      budgetUsd: tripBudget,
    });
    setTripName("");
    setShowNewTripModal(false);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(activeTrip, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${activeTrip.name.toLowerCase().replace(/\s+/g, "-")}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="py-10 md:py-14 bg-[#EDF6FC]/35 min-h-screen">
      <div className="vayora-container">
        {/* Top Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#DFE7EE]">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0964C6]">
              INTERACTIVE TRIP PLANNER
            </span>
            <h1 className="mt-1 font-sans font-extrabold text-2xl md:text-4xl text-[#102C46]">
              Your Travel Itinerary
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowNewTripModal(!showNewTripModal)}
              className="px-4 py-2.5 rounded-xl bg-[#0964C6] hover:bg-[#0751A3] text-white text-xs font-semibold flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>New Trip</span>
            </button>
            <button
              type="button"
              onClick={() => duplicateTrip(activeTrip.id)}
              className="px-3.5 py-2.5 rounded-xl bg-white border border-[#DFE7EE] text-[#102C46] text-xs font-semibold flex items-center gap-1.5 hover:border-[#0964C6]"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>Duplicate</span>
            </button>
            <button
              type="button"
              onClick={handleExportJson}
              className="px-3.5 py-2.5 rounded-xl bg-white border border-[#DFE7EE] text-[#102C46] text-xs font-semibold flex items-center gap-1.5 hover:border-[#0964C6]"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export JSON</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="px-3.5 py-2.5 rounded-xl bg-white border border-[#DFE7EE] text-[#102C46] text-xs font-semibold flex items-center gap-1.5 hover:border-[#0964C6]"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>
            <button
              type="button"
              onClick={resetPlanner}
              className="px-3.5 py-2.5 rounded-xl bg-white border border-[#DFE7EE] text-[#526577] text-xs font-semibold flex items-center gap-1.5 hover:text-red-600"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* New Trip Form */}
        {showNewTripModal && (
          <form
            onSubmit={handleCreateTrip}
            className="mt-6 p-6 rounded-2xl bg-white border border-[#0964C6] shadow-md grid grid-cols-1 md:grid-cols-6 gap-4 items-end"
          >
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-[#526577] mb-1">
                Trip Name
              </label>
              <input
                type="text"
                required
                value={tripName}
                onChange={(e) => setTripName(e.target.value)}
                placeholder="e.g., Autumn in Kyoto"
                className="w-full h-11 px-3 rounded-xl border border-[#DFE7EE] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#526577] mb-1">
                Destination
              </label>
              <select
                value={tripDestSlug}
                onChange={(e) => setTripDestSlug(e.target.value)}
                className="w-full h-11 px-3 rounded-xl border border-[#DFE7EE] text-sm"
              >
                {destinations.map((d) => (
                  <option key={d.slug} value={d.slug}>
                    {d.name}, {d.country}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#526577] mb-1">
                Start Date
              </label>
              <input
                type="date"
                value={tripStart}
                onChange={(e) => setTripStart(e.target.value)}
                className="w-full h-11 px-3 rounded-xl border border-[#DFE7EE] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#526577] mb-1">
                End Date
              </label>
              <input
                type="date"
                value={tripEnd}
                onChange={(e) => setTripEnd(e.target.value)}
                className="w-full h-11 px-3 rounded-xl border border-[#DFE7EE] text-sm"
              />
            </div>
            <button
              type="submit"
              className="h-11 px-4 rounded-xl bg-[#0964C6] text-white font-semibold text-sm"
            >
              Create Trip
            </button>
          </form>
        )}

        {/* 3-Column Dashboard */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT: Trip Overview & Switcher */}
          <aside className="lg:col-span-3 space-y-5">
            <div className="bg-white rounded-2xl border border-[#DFE7EE] p-5 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#526577] mb-1.5">
                  Active Trip
                </label>
                <select
                  value={activeTrip.id}
                  onChange={(e) => setActiveTrip(e.target.value)}
                  className="w-full h-11 px-3 rounded-xl border border-[#DFE7EE] text-sm font-semibold text-[#102C46]"
                >
                  {trips.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2.5 text-sm">
                <div>
                  <label className="block text-xs font-semibold text-[#526577]">
                    Destination
                  </label>
                  <p className="font-semibold text-[#102C46]">
                    {activeTrip.destinationName}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-semibold text-[#526577]">
                      Start
                    </label>
                    <input
                      type="date"
                      value={activeTrip.startDate}
                      onChange={(e) =>
                        updateTripMeta(activeTrip.id, {
                          startDate: e.target.value,
                        })
                      }
                      className="w-full h-9 px-2 rounded-lg border border-[#DFE7EE] text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#526577]">
                      End
                    </label>
                    <input
                      type="date"
                      value={activeTrip.endDate}
                      onChange={(e) =>
                        updateTripMeta(activeTrip.id, {
                          endDate: e.target.value,
                        })
                      }
                      className="w-full h-9 px-2 rounded-lg border border-[#DFE7EE] text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-semibold text-[#526577]">
                      Travelers
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={12}
                      value={activeTrip.travelers}
                      onChange={(e) =>
                        updateTripMeta(activeTrip.id, {
                          travelers: Math.max(1, Number(e.target.value)),
                        })
                      }
                      className="w-full h-9 px-2 rounded-lg border border-[#DFE7EE] text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#526577]">
                      Target Budget ($)
                    </label>
                    <input
                      type="number"
                      min={100}
                      step={100}
                      value={activeTrip.budgetUsd}
                      onChange={(e) =>
                        updateTripMeta(activeTrip.id, {
                          budgetUsd: Math.max(100, Number(e.target.value)),
                        })
                      }
                      className="w-full h-9 px-2 rounded-lg border border-[#DFE7EE] text-xs"
                    />
                  </div>
                </div>
              </div>

              {trips.length > 1 && (
                <button
                  type="button"
                  onClick={() => deleteTrip(activeTrip.id)}
                  className="w-full py-2 rounded-xl border border-red-200 text-red-600 text-xs font-semibold hover:bg-red-50"
                >
                  Delete This Trip
                </button>
              )}
            </div>

            {savedItems.length > 0 && (
              <div className="bg-white rounded-2xl border border-[#DFE7EE] p-5 space-y-3">
                <h2 className="font-sans font-bold text-sm text-[#102C46]">
                  Saved Items ({savedItems.length})
                </h2>
                <div className="space-y-2">
                  {savedItems.slice(0, 4).map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-2 text-xs p-2 rounded-lg bg-[#EDF6FC]/60"
                    >
                      <span className="font-medium text-[#102C46] truncate">
                        {item.title}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          addActivityToTrip(activeTrip.id, {
                            title: item.title,
                            category: "experience",
                            dayNumber: 1,
                            costCents: (item.priceUsd || 0) * 100,
                          })
                        }
                        className="text-[#0964C6] font-semibold shrink-0"
                      >
                        + Add
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </aside>

          {/* CENTRE: Day-by-Day Timeline */}
          <section className="lg:col-span-6 space-y-5">
            {/* Add Activity Form */}
            <form
              onSubmit={handleAddActivity}
              className="bg-white rounded-2xl border border-[#DFE7EE] p-4 grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end"
            >
              <div className="sm:col-span-5">
                <label className="block text-[11px] font-semibold text-[#526577] mb-1">
                  Add Activity or Note
                </label>
                <input
                  type="text"
                  value={newActTitle}
                  onChange={(e) => setNewActTitle(e.target.value)}
                  placeholder="e.g., Sunset cliff walk"
                  className="w-full h-10 px-3 rounded-xl border border-[#DFE7EE] text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[11px] font-semibold text-[#526577] mb-1">
                  Day
                </label>
                <select
                  value={newActDay}
                  onChange={(e) => setNewActDay(Number(e.target.value))}
                  className="w-full h-10 px-2 rounded-xl border border-[#DFE7EE] text-xs"
                >
                  {Array.from({ length: dayCount }, (_, i) => i + 1).map((d) => (
                    <option key={d} value={d}>
                      Day {d}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[11px] font-semibold text-[#526577] mb-1">
                  Time
                </label>
                <input
                  type="time"
                  value={newActTime}
                  onChange={(e) => setNewActTime(e.target.value)}
                  className="w-full h-10 px-2 rounded-xl border border-[#DFE7EE] text-xs"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[11px] font-semibold text-[#526577] mb-1">
                  Est. ($)
                </label>
                <input
                  type="number"
                  min={0}
                  value={newActCostUsd}
                  onChange={(e) => setNewActCostUsd(e.target.value)}
                  className="w-full h-10 px-2 rounded-xl border border-[#DFE7EE] text-xs"
                />
              </div>
              <div className="sm:col-span-1">
                <button
                  type="submit"
                  aria-label="Add activity"
                  className="w-full h-10 rounded-xl bg-[#0964C6] text-white flex items-center justify-center"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </form>

            {/* Days */}
            <div className="space-y-4">
              {Array.from({ length: dayCount }, (_, i) => i + 1).map((day) => {
                const dayActs = activeTrip.activities.filter(
                  (a) => a.dayNumber === day
                );
                const timeSlots = dayActs
                  .map((a) => a.timeSlot)
                  .filter(Boolean) as string[];
                const hasOverlap =
                  new Set(timeSlots).size !== timeSlots.length;

                return (
                  <div
                    key={day}
                    className="bg-white rounded-2xl border border-[#DFE7EE] p-5"
                  >
                    <div className="flex items-center justify-between pb-3 border-b border-[#DFE7EE]">
                      <div className="flex items-center gap-2.5">
                        <span className="px-2.5 py-1 rounded-lg bg-[#0964C6] text-white text-xs font-bold">
                          Day {day}
                        </span>
                        <span className="text-xs text-[#526577] flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {dayActs.length}{" "}
                          {dayActs.length === 1 ? "item" : "items"}
                        </span>
                      </div>
                      {hasOverlap && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-600">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          Overlapping time slot
                        </span>
                      )}
                    </div>

                    {dayActs.length === 0 ? (
                      <p className="py-4 text-xs text-[#526577] italic">
                        No activities planned for Day {day} yet.
                      </p>
                    ) : (
                      <div className="mt-3 space-y-2.5">
                        {dayActs.map((act) => (
                          <div
                            key={act.id}
                            className="p-3.5 rounded-xl bg-[#EDF6FC]/50 border border-[#DFE7EE] flex items-center justify-between gap-3"
                          >
                            <div>
                              <div className="flex items-center gap-2">
                                {act.timeSlot && (
                                  <span className="text-[11px] font-bold text-[#0964C6]">
                                    {act.timeSlot}
                                  </span>
                                )}
                                <p className="font-semibold text-sm text-[#102C46]">
                                  {act.title}
                                </p>
                              </div>
                              {act.notes && (
                                <p className="text-xs text-[#526577] mt-0.5">
                                  {act.notes}
                                </p>
                              )}
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                              <span className="text-xs font-bold text-[#102C46] mr-2">
                                {act.includedInPackage
                                  ? "Included"
                                  : `$${(act.costCents / 100).toLocaleString()}`}
                              </span>
                              <select
                                value={act.dayNumber}
                                onChange={(e) =>
                                  moveActivityDay(
                                    activeTrip.id,
                                    act.id,
                                    Number(e.target.value)
                                  )
                                }
                                aria-label="Move to day"
                                className="h-7 px-1.5 rounded-md border border-[#DFE7EE] text-[11px] bg-white"
                              >
                                {Array.from(
                                  { length: dayCount },
                                  (_, i) => i + 1
                                ).map((d) => (
                                  <option key={d} value={d}>
                                    D{d}
                                  </option>
                                ))}
                              </select>
                              <button
                                type="button"
                                onClick={() =>
                                  reorderActivity(activeTrip.id, act.id, "up")
                                }
                                aria-label="Move up"
                                className="p-1 text-[#526577] hover:text-[#0964C6]"
                              >
                                <ArrowUp className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  reorderActivity(activeTrip.id, act.id, "down")
                                }
                                aria-label="Move down"
                                className="p-1 text-[#526577] hover:text-[#0964C6]"
                              >
                                <ArrowDown className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  removeActivityFromTrip(activeTrip.id, act.id)
                                }
                                aria-label="Remove activity"
                                className="p-1 text-[#526577] hover:text-red-600"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* RIGHT: Budget Summary & Recommended */}
          <aside className="lg:col-span-3 space-y-5">
            <div className="bg-white rounded-2xl border border-[#DFE7EE] p-5 space-y-4">
              <div className="flex items-center gap-2">
                <Wallet className="w-5 h-5 text-[#0964C6]" />
                <h2 className="font-sans font-bold text-base text-[#102C46]">
                  Illustrative Budget
                </h2>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#526577]">Flights</span>
                  <span className="font-semibold">
                    ${(budgetSummary.flightCents / 100).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#526577]">Accommodation</span>
                  <span className="font-semibold">
                    ${(budgetSummary.hotelCents / 100).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#526577]">Tour Packages</span>
                  <span className="font-semibold">
                    ${(budgetSummary.tourCents / 100).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#526577]">Activities</span>
                  <span className="font-semibold">
                    ${(budgetSummary.activityCents / 100).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#526577]">Local Transport Est.</span>
                  <span className="font-semibold">
                    ${(activeTrip.transportAllowanceCents / 100).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#526577]">Misc. Allowance</span>
                  <span className="font-semibold">
                    ${(activeTrip.miscAllowanceCents / 100).toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-[#DFE7EE] flex items-center justify-between">
                <span className="font-bold text-sm text-[#102C46]">
                  Estimated Total
                </span>
                <span className="font-sans font-extrabold text-xl text-[#0964C6]">
                  ${(budgetSummary.totalCents / 100).toLocaleString()}
                </span>
              </div>

              <div className="text-xs text-[#526577]">
                Target budget: ${activeTrip.budgetUsd.toLocaleString()} •{" "}
                {budgetSummary.totalCents <= budgetSummary.budgetCents
                  ? "Within target"
                  : "Above target"}
              </div>

              <p className="text-[11px] text-[#526577] leading-relaxed">
                All figures are illustrative planning estimates stored locally in your browser.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-[#DFE7EE] p-5 space-y-3">
              <h2 className="font-sans font-bold text-sm text-[#102C46]">
                Quick-Add Experiences
              </h2>
              <div className="space-y-2">
                {experiences.slice(0, 3).map((exp) => (
                  <div
                    key={exp.id}
                    className="p-2.5 rounded-xl bg-[#EDF6FC]/50 flex items-center justify-between gap-2 text-xs"
                  >
                    <div>
                      <p className="font-semibold text-[#102C46]">{exp.name}</p>
                      <p className="text-[#526577]">~${exp.estimatedCostUsd}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        addActivityToTrip(activeTrip.id, {
                          title: exp.name,
                          category: "experience",
                          dayNumber: 1,
                          costCents: exp.estimatedCostUsd * 100,
                        })
                      }
                      className="px-2.5 py-1 rounded-lg bg-[#0964C6] text-white font-semibold shrink-0"
                    >
                      + Add
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
