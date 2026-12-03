"use client";

import React from "react";
import Link from "next/link";
import { Clock, Heart, ArrowRight } from "lucide-react";
import { TourPackage } from "@/types/travel";
import { SmartImage } from "@/components/ui/SmartImage";
import { useTravelStore } from "@/store/travelStore";

export function TourCard({ tour }: { tour: TourPackage }) {
  const toggleSaveItem = useTravelStore((s) => s.toggleSaveItem);
  const isSaved = useTravelStore((s) => s.isSaved(tour.id));

  const handleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleSaveItem({
      id: tour.id,
      type: "tour",
      slug: tour.slug,
      title: tour.name,
      subtitle: `${tour.durationDays} days • ${tour.destinationName}`,
      image: tour.heroImage,
      priceUsd: tour.priceUsd,
    });
  };

  return (
    <article className="group bg-white rounded-2xl border border-[#DFE7EE] overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#EDF6FC]">
        <SmartImage
          src={tour.heroImage}
          alt={tour.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          <span className="px-3 py-1 rounded-full bg-white/95 text-[#102C46] text-xs font-semibold">
            {tour.travelStyle}
          </span>
          <button
            type="button"
            onClick={handleSave}
            aria-label={isSaved ? `Remove ${tour.name} from saved` : `Save ${tour.name}`}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
              isSaved
                ? "bg-[#0964C6] text-white"
                : "bg-white/95 text-[#102C46] hover:bg-white"
            }`}
          >
            <Heart className={`w-4 h-4 ${isSaved ? "fill-current" : ""}`} />
          </button>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center gap-2 text-xs font-medium text-[#526577] mb-2">
          <Clock className="w-3.5 h-3.5 text-[#0964C6]" />
          <span>{tour.durationDays} Days</span>
          <span>•</span>
          <span>{tour.destinationName}</span>
        </div>

        <h3 className="font-sans font-bold text-lg text-[#102C46] group-hover:text-[#0964C6] transition-colors">
          <Link href={`/tours/${tour.slug}`}>{tour.name}</Link>
        </h3>

        <p className="text-sm text-[#526577] mt-2 line-clamp-2 flex-1">
          {tour.overview}
        </p>

        <div className="mt-4 pt-4 border-t border-[#DFE7EE] flex items-center justify-between gap-3">
          <div>
            <span className="block text-[11px] uppercase tracking-wider text-[#526577]">
              Illustrative from
            </span>
            <span className="font-sans font-bold text-xl text-[#102C46]">
              ${tour.priceUsd.toLocaleString()}
            </span>
            <span className="text-xs text-[#526577]"> / person</span>
          </div>

          <Link
            href={`/tours/${tour.slug}`}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#EDF6FC] hover:bg-[#0964C6] text-[#0964C6] hover:text-white text-sm font-semibold transition-colors"
          >
            <span>View Tour</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
