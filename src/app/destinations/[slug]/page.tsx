import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Compass, MapPin, CheckCircle2, Info } from "lucide-react";
import { destinations, getDestinationBySlug } from "@/data/destinations";
import { tours } from "@/data/tours";
import { hotels } from "@/data/hotels";
import { experiences } from "@/data/experiences";
import { SmartImage } from "@/components/ui/SmartImage";
import { TourCard } from "@/components/tours/TourCard";
import { DestinationCard } from "@/components/destinations/DestinationCard";

export function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

export default async function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);
  if (!destination) notFound();

  const relatedTours = tours.filter((t) => t.destinationSlug === destination.slug);
  const relatedHotels = hotels.filter((h) => h.destinationSlug === destination.slug);
  const relatedExperiences = experiences.filter(
    (e) => e.destinationSlug === destination.slug
  );
  const otherDestinations = destinations
    .filter((d) => d.slug !== destination.slug)
    .slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[420px] md:h-[520px] bg-[#102C46] overflow-hidden flex items-end">
        <SmartImage
          src={destination.heroImage}
          alt={`${destination.name}, ${destination.country}`}
          priority
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#102C46]/90 via-[#102C46]/40 to-transparent" />
        <div className="vayora-container relative z-10 pb-10 md:pb-14 text-white">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs text-[#A7D8F5] text-xs font-semibold uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5" />
            {destination.region} • {destination.editorialLabel}
          </span>
          <h1 className="mt-3 font-sans font-extrabold text-4xl md:text-6xl">
            {destination.name}, {destination.country}
          </h1>
          <p className="mt-2 text-base md:text-lg text-[#EDF6FC] max-w-2xl">
            {destination.tagline}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 md:py-16">
        <div className="vayora-container grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-10">
            <div>
              <h2 className="font-sans font-bold text-2xl text-[#102C46]">
                Overview
              </h2>
              <p className="mt-3 text-base text-[#526577] leading-relaxed">
                {destination.overview}
              </p>
            </div>

            <div>
              <h2 className="font-sans font-bold text-2xl text-[#102C46]">
                Destination Highlights
              </h2>
              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {destination.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#EDF6FC]/60 text-sm text-[#142534]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#0964C6] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-sans font-bold text-2xl text-[#102C46]">
                Suggested Itinerary Ideas
              </h2>
              <div className="mt-4 space-y-3">
                {destination.suggestedIdeas.map((idea, idx) => (
                  <div
                    key={idea}
                    className="flex items-start gap-3 p-4 rounded-xl border border-[#DFE7EE]"
                  >
                    <span className="w-7 h-7 rounded-full bg-[#0964C6] text-white text-xs font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <p className="text-sm text-[#142534] pt-1">{idea}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Official Travel Advisory Notice */}
            <div className="p-5 rounded-2xl bg-[#F5EFE5] border border-[#DFE7EE] flex items-start gap-3">
              <Info className="w-5 h-5 text-[#0964C6] shrink-0 mt-0.5" />
              <p className="text-sm text-[#526577]">
                Always verify current entry requirements, visa rules, and official travel advisories through your government&apos;s official travel portal before booking real travel.
              </p>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-2xl bg-[#EDF6FC] border border-[#DFE7EE] space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0964C6]">
                PLAN YOUR JOURNEY
              </span>
              <h3 className="font-sans font-bold text-xl text-[#102C46]">
                Build a custom {destination.name} itinerary
              </h3>
              <p className="text-sm text-[#526577]">
                Illustrative packages starting from{" "}
                <strong className="text-[#102C46]">
                  ${destination.startingPriceUsd.toLocaleString()}
                </strong>{" "}
                per person.
              </p>
              <Link
                href="/trip-planner"
                className="w-full py-3 px-4 rounded-xl bg-[#0964C6] hover:bg-[#0751A3] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <Compass className="w-4 h-4" />
                <span>Open Trip Planner</span>
              </Link>
            </div>

            {relatedHotels.length > 0 && (
              <div className="p-6 rounded-2xl border border-[#DFE7EE] space-y-3">
                <h3 className="font-sans font-bold text-lg text-[#102C46]">
                  Accommodation Concepts
                </h3>
                {relatedHotels.map((hotel) => (
                  <Link
                    key={hotel.id}
                    href={`/hotels/${hotel.slug}`}
                    className="block p-3 rounded-xl hover:bg-[#EDF6FC]/60 border border-[#DFE7EE] transition-colors"
                  >
                    <p className="font-semibold text-sm text-[#102C46]">
                      {hotel.name}
                    </p>
                    <p className="text-xs text-[#526577]">
                      {hotel.type} • From ${hotel.nightlyRateUsd}/night
                    </p>
                  </Link>
                ))}
              </div>
            )}

            {relatedExperiences.length > 0 && (
              <div className="p-6 rounded-2xl border border-[#DFE7EE] space-y-3">
                <h3 className="font-sans font-bold text-lg text-[#102C46]">
                  Things to Explore
                </h3>
                {relatedExperiences.map((exp) => (
                  <Link
                    key={exp.id}
                    href={`/experiences/${exp.slug}`}
                    className="block p-3 rounded-xl hover:bg-[#EDF6FC]/60 border border-[#DFE7EE] transition-colors"
                  >
                    <p className="font-semibold text-sm text-[#102C46]">
                      {exp.name}
                    </p>
                    <p className="text-xs text-[#526577]">
                      {exp.durationHours}h • ~${exp.estimatedCostUsd}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </aside>
        </div>
      </section>

      {/* Related Tours */}
      {relatedTours.length > 0 && (
        <section className="py-12 bg-[#EDF6FC]/50 border-t border-[#DFE7EE]">
          <div className="vayora-container">
            <h2 className="font-sans font-bold text-2xl text-[#102C46] mb-6">
              Illustrative Tours in {destination.name}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedTours.map((tour) => (
                <TourCard key={tour.id} tour={tour} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Destinations */}
      <section className="py-12 md:py-16">
        <div className="vayora-container">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-sans font-bold text-2xl text-[#102C46]">
              More Destinations
            </h2>
            <Link
              href="/destinations"
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#0964C6]"
            >
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {otherDestinations.map((d) => (
              <DestinationCard key={d.id} destination={d} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
