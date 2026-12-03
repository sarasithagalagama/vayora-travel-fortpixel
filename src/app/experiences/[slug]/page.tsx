import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Clock, ArrowLeft } from "lucide-react";
import { experiences, getExperienceBySlug } from "@/data/experiences";
import { SmartImage } from "@/components/ui/SmartImage";

export function generateStaticParams() {
  return experiences.map((e) => ({ slug: e.slug }));
}

export default async function ExperienceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const exp = getExperienceBySlug(slug);
  if (!exp) notFound();

  return (
    <div className="py-12 md:py-16">
      <div className="vayora-container max-w-4xl">
        <Link
          href="/experiences"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0964C6] hover:underline mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Experiences
        </Link>

        <div className="rounded-3xl overflow-hidden aspect-[16/9] bg-[#EDF6FC]">
          <SmartImage
            src={exp.image}
            alt={exp.name}
            priority
            className="w-full h-full object-cover"
          />
        </div>

        <div className="mt-8 space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-[#EDF6FC] text-[#0964C6] text-xs font-semibold">
              {exp.category}
            </span>
            <span className="inline-flex items-center gap-1 text-sm text-[#526577]">
              <Clock className="w-4 h-4 text-[#0964C6]" />
              {exp.durationHours} hours
            </span>
            <span className="text-sm text-[#526577]">• {exp.destinationName}</span>
          </div>

          <h1 className="font-sans font-extrabold text-3xl md:text-5xl text-[#102C46]">
            {exp.name}
          </h1>

          <p className="text-base md:text-lg text-[#526577] leading-relaxed">
            {exp.description}
          </p>

          <div className="p-6 rounded-2xl bg-[#EDF6FC]/60 border border-[#DFE7EE]">
            <h2 className="font-sans font-bold text-lg text-[#102C46] mb-3">
              Highlights
            </h2>
            <ul className="space-y-2">
              {exp.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2 text-sm text-[#142534]">
                  <Check className="w-4 h-4 text-[#0964C6]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 p-6 rounded-2xl border border-[#DFE7EE]">
            <div>
              <span className="text-xs text-[#526577] uppercase tracking-wider font-semibold">
                Illustrative Estimated Cost
              </span>
              <p className="font-sans font-extrabold text-2xl text-[#102C46]">
                ~${exp.estimatedCostUsd} per person
              </p>
            </div>
            <Link
              href="/trip-planner"
              className="px-6 py-3 rounded-xl bg-[#0964C6] hover:bg-[#0751A3] text-white font-semibold text-sm transition-colors"
            >
              Open Trip Planner
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
