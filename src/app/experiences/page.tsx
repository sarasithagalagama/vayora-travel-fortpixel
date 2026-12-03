"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Clock, Compass, ArrowRight } from "lucide-react";
import { experiences } from "@/data/experiences";
import { SmartImage } from "@/components/ui/SmartImage";
import { useTravelStore } from "@/store/travelStore";

const categories = [
  "All",
  "Adventure",
  "Culture",
  "Beach & Relaxation",
  "Food & Lifestyle",
  "Nature & Wildlife",
  "City Discovery",
];

export default function ExperiencesPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [addedId, setAddedId] = useState<string | null>(null);
  const activeTripId = useTravelStore((s) => s.activeTripId);
  const addActivityToTrip = useTravelStore((s) => s.addActivityToTrip);

  const filtered =
    selectedCategory === "All"
      ? experiences
      : experiences.filter((e) => e.category === selectedCategory);

  return (
    <div className="py-12 md:py-16">
      <div className="vayora-container">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0964C6]">
            EXPERIENCES
          </span>
          <h1 className="mt-2 font-sans font-extrabold text-3xl md:text-5xl text-[#102C46]">
            Discover Experiences
          </h1>
          <p className="mt-3 text-base text-[#526577]">
            Curated activities across adventure, culture, culinary craft, and coastal relaxation.
          </p>
        </div>

        <div className="mt-8 flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? "bg-[#0964C6] text-white"
                  : "bg-[#EDF6FC] text-[#526577] hover:text-[#102C46]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((exp) => (
            <article
              key={exp.id}
              className="bg-white rounded-2xl border border-[#DFE7EE] overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#EDF6FC] relative">
                <SmartImage
                  src={exp.image}
                  alt={exp.name}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 text-[#102C46] text-xs font-semibold">
                  {exp.category}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center gap-2 text-xs text-[#526577]">
                  <Clock className="w-3.5 h-3.5 text-[#0964C6]" />
                  <span>{exp.durationHours} hours</span>
                  <span>•</span>
                  <span>{exp.destinationName}</span>
                </div>

                <h2 className="mt-2 font-sans font-bold text-lg text-[#102C46]">
                  <Link href={`/experiences/${exp.slug}`} className="hover:text-[#0964C6]">
                    {exp.name}
                  </Link>
                </h2>

                <p className="mt-2 text-sm text-[#526577] line-clamp-2 flex-1">
                  {exp.description}
                </p>

                <div className="mt-4 pt-4 border-t border-[#DFE7EE] flex items-center justify-between gap-2">
                  <span className="font-sans font-bold text-lg text-[#102C46]">
                    ~${exp.estimatedCostUsd}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        addActivityToTrip(activeTripId, {
                          title: exp.name,
                          category: "experience",
                          dayNumber: 1,
                          timeSlot: "10:00",
                          costCents: exp.estimatedCostUsd * 100,
                          notes: `${exp.durationHours}h • ${exp.destinationName}`,
                        });
                        setAddedId(exp.id);
                      }}
                      className="px-3 py-2 rounded-xl bg-[#EDF6FC] hover:bg-[#0964C6] text-[#0964C6] hover:text-white text-xs font-semibold flex items-center gap-1 transition-colors"
                    >
                      <Compass className="w-3.5 h-3.5" />
                      <span>{addedId === exp.id ? "Added" : "Add to Itinerary"}</span>
                    </button>

                    <Link
                      href={`/experiences/${exp.slug}`}
                      className="p-2 rounded-xl border border-[#DFE7EE] text-[#102C46] hover:border-[#0964C6]"
                      aria-label={`View ${exp.name}`}
                    >
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
