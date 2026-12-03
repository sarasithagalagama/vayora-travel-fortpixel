import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";

export default function AboutPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="vayora-container max-w-5xl space-y-12">
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0964C6]">
            ABOUT VAYORA
          </span>
          <h1 className="mt-2 font-sans font-extrabold text-4xl md:text-6xl text-[#102C46] leading-tight">
            For the places{" "}
            <span className="font-script text-[#0964C6]">
              that stay with you.
            </span>
          </h1>
          <p className="mt-4 text-base md:text-lg text-[#526577] leading-relaxed">
            VAYORA — Travel &amp; Experiences is an independent travel platform concept designed and developed by FortPixel to demonstrate modern destination discovery, illustrative multi-category search, and interactive itinerary planning.
          </p>
        </div>

        <div className="rounded-3xl overflow-hidden aspect-[16/9] bg-[#EDF6FC]">
          <SmartImage
            src="/images/campaigns/about-hero.webp"
            alt="Travelers overlooking a sunlit coastal horizon"
            priority
            className="w-full h-full object-cover"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-2">
            <h2 className="font-sans font-bold text-xl text-[#102C46]">
              Travel Philosophy
            </h2>
            <p className="text-sm text-[#526577] leading-relaxed">
              We believe great journeys balance iconic landmarks with unhurried neighborhood mornings, local craft, and time to breathe.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="font-sans font-bold text-xl text-[#102C46]">
              Destination Discovery
            </h2>
            <p className="text-sm text-[#526577] leading-relaxed">
              From Aegean cliffside villages to Kyoto&apos;s cedar temples, every destination guide highlights authentic geography and thoughtful pacing.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="font-sans font-bold text-xl text-[#102C46]">
              Planning Approach
            </h2>
            <p className="text-sm text-[#526577] leading-relaxed">
              Our interactive Trip Planner brings flights, stays, tours, and daily budgets into one transparent workspace stored locally in your browser.
            </p>
          </div>
        </div>

        <div className="p-8 rounded-3xl bg-[#EDF6FC] border border-[#DFE7EE] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-sans font-bold text-2xl text-[#102C46]">
              Explore Twelve Curated Regions
            </h2>
            <p className="text-sm text-[#526577] mt-1">
              Begin discovering destinations or build your own itinerary.
            </p>
          </div>
          <Link
            href="/destinations"
            className="px-6 py-3 rounded-full bg-[#0964C6] text-white font-semibold text-sm flex items-center gap-2 shrink-0"
          >
            <span>Explore Destinations</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
