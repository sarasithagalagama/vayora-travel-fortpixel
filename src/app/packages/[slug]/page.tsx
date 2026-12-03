import React from "react";
import { notFound } from "next/navigation";
import { tours, getTourBySlug } from "@/data/tours";
import { SmartImage } from "@/components/ui/SmartImage";
import { TourDetailClient } from "@/components/tours/TourDetailClient";

export function generateStaticParams() {
  return tours.map((t) => ({ slug: t.slug }));
}

export default async function PackageDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tour = getTourBySlug(slug);
  if (!tour) notFound();

  return (
    <div>
      <section className="relative h-[380px] md:h-[460px] bg-[#102C46] overflow-hidden flex items-end">
        <SmartImage
          src={tour.heroImage}
          alt={tour.name}
          priority
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#102C46]/90 via-[#102C46]/35 to-transparent" />
        <div className="vayora-container relative z-10 pb-10 text-white">
          <span className="px-3 py-1 rounded-full bg-white/15 text-[#A7D8F5] text-xs font-semibold uppercase tracking-wider">
            Travel Package • {tour.destinationName}
          </span>
          <h1 className="mt-3 font-sans font-extrabold text-3xl md:text-5xl">
            {tour.name}
          </h1>
        </div>
      </section>

      <TourDetailClient tour={tour} />
    </div>
  );
}
