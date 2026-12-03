"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Heart, MapPin } from "lucide-react";
import { Destination } from "@/types/travel";
import { SmartImage } from "@/components/ui/SmartImage";
import { useTravelStore } from "@/store/travelStore";

export function DestinationCard({ destination }: { destination: Destination }) {
  const toggleSaveItem = useTravelStore((s) => s.toggleSaveItem);
  const isSaved = useTravelStore((s) => s.isSaved(destination.id));

  const handleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleSaveItem({
      id: destination.id,
      type: "destination",
      slug: destination.slug,
      title: `${destination.name}, ${destination.country}`,
      subtitle: destination.editorialLabel,
      image: destination.cardImage,
      priceUsd: destination.startingPriceUsd,
    });
  };

  return (
    <Link
      href={`/destinations/${destination.slug}`}
      className="group relative block rounded-2xl overflow-hidden aspect-[3/4] bg-[#EDF6FC] shadow-sm hover:shadow-xl transition-all duration-300"
    >
      <SmartImage
        src={destination.cardImage}
        alt={`${destination.name}, ${destination.country}`}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />

      {/* Subtle bottom gradient for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#102C46]/85 via-[#102C46]/20 to-transparent" />

      {/* Top row: Editorial label + Save */}
      <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
        <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-xs text-[#102C46] text-xs font-semibold">
          {destination.editorialLabel}
        </span>
        <button
          type="button"
          onClick={handleSave}
          aria-label={isSaved ? `Remove ${destination.name} from saved` : `Save ${destination.name}`}
          className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
            isSaved
              ? "bg-[#0964C6] text-white"
              : "bg-white/90 text-[#102C46] hover:bg-white"
          }`}
        >
          <Heart className={`w-4 h-4 ${isSaved ? "fill-current" : ""}`} />
        </button>
      </div>

      {/* Bottom content */}
      <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 text-white">
        <div className="flex items-end justify-between gap-2">
          <div>
            <h3 className="font-sans font-bold text-xl leading-tight">
              {destination.country}
            </h3>
            <p className="flex items-center gap-1 text-xs text-[#EDF6FC] mt-1">
              <MapPin className="w-3.5 h-3.5 text-[#A7D8F5]" />
              <span>{destination.name}</span>
            </p>
          </div>
          <div className="text-right">
            <span className="block text-[11px] uppercase tracking-wider text-[#A7D8F5]">
              From
            </span>
            <span className="font-sans font-bold text-lg">
              ${destination.startingPriceUsd.toLocaleString()}
            </span>
          </div>
        </div>
        <div className="mt-3 pt-2.5 border-t border-white/20 flex items-center justify-between text-xs font-medium text-[#EDF6FC]">
          <span>{destination.travelStyle}</span>
          <span className="inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
            Explore <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
