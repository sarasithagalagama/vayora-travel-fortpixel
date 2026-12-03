"use client";

import React from "react";
import Link from "next/link";
import { Heart, Trash2, Compass, ArrowRight } from "lucide-react";
import { useTravelStore } from "@/store/travelStore";
import { SmartImage } from "@/components/ui/SmartImage";
import { destinations } from "@/data/destinations";
import { DestinationCard } from "@/components/destinations/DestinationCard";

export default function SavedTripsPage() {
  const { savedItems, removeSavedItem, activeTripId, addActivityToTrip } =
    useTravelStore();

  const getHref = (type: string, slug: string) => {
    if (type === "destination") return `/destinations/${slug}`;
    if (type === "tour") return `/tours/${slug}`;
    if (type === "hotel") return `/hotels/${slug}`;
    return `/experiences/${slug}`;
  };

  return (
    <div className="py-12 md:py-16">
      <div className="vayora-container">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0964C6]">
            SAVED COLLECTION
          </span>
          <h1 className="mt-2 font-sans font-extrabold text-3xl md:text-5xl text-[#102C46]">
            Saved Trips &amp; Wishlist
          </h1>
          <p className="mt-3 text-base text-[#526577]">
            Your saved destinations, tour packages, accommodation concepts, and experiences—persisted locally in your browser.
          </p>
        </div>

        {savedItems.length === 0 ? (
          <div className="mt-10 space-y-10">
            <div className="p-8 rounded-3xl bg-[#EDF6FC]/70 border border-[#DFE7EE] text-center max-w-xl mx-auto">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mx-auto text-[#0964C6] shadow-xs">
                <Heart className="w-6 h-6" />
              </div>
              <h2 className="mt-4 font-sans font-bold text-xl text-[#102C46]">
                No saved items yet
              </h2>
              <p className="mt-2 text-sm text-[#526577]">
                Tap the heart icon on any destination, tour, or hotel to build your personal travel collection.
              </p>
              <Link
                href="/destinations"
                className="mt-5 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0964C6] text-white text-sm font-semibold"
              >
                <span>Continue Exploring</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div>
              <h3 className="font-sans font-bold text-xl text-[#102C46] mb-6">
                Recommended Destinations
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {destinations.slice(0, 4).map((d) => (
                  <DestinationCard key={d.id} destination={d} />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedItems.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-2xl border border-[#DFE7EE] overflow-hidden shadow-xs flex flex-col"
              >
                <div className="aspect-[4/3] bg-[#EDF6FC] overflow-hidden">
                  <SmartImage
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0964C6]">
                    {item.type}
                  </span>
                  <h2 className="mt-1 font-sans font-bold text-lg text-[#102C46]">
                    <Link href={getHref(item.type, item.slug)} className="hover:text-[#0964C6]">
                      {item.title}
                    </Link>
                  </h2>
                  <p className="text-sm text-[#526577] mt-1 flex-1">{item.subtitle}</p>

                  <div className="mt-4 pt-4 border-t border-[#DFE7EE] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        addActivityToTrip(activeTripId, {
                          title: item.title,
                          category: "experience",
                          dayNumber: 1,
                          costCents: (item.priceUsd || 0) * 100,
                        })
                      }
                      className="px-3.5 py-2 rounded-xl bg-[#EDF6FC] hover:bg-[#0964C6] text-[#0964C6] hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
                    >
                      <Compass className="w-3.5 h-3.5" />
                      <span>Add to Itinerary</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => removeSavedItem(item.id)}
                      aria-label={`Remove ${item.title}`}
                      className="p-2 rounded-xl border border-[#DFE7EE] text-[#526577] hover:text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
