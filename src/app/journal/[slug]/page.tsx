import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Compass } from "lucide-react";
import { journalArticles, getArticleBySlug } from "@/data/journal";
import { SmartImage } from "@/components/ui/SmartImage";

export function generateStaticParams() {
  return journalArticles.map((a) => ({ slug: a.slug }));
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  return (
    <article className="py-12 md:py-16">
      <div className="vayora-container max-w-3xl">
        <Link
          href="/journal"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0964C6] hover:underline mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Travel Journal
        </Link>

        <span className="block text-xs font-bold uppercase tracking-wider text-[#0964C6]">
          {article.category} • {article.readingTimeMinutes} min read
        </span>
        <h1 className="mt-2 font-sans font-extrabold text-3xl md:text-5xl text-[#102C46] leading-tight">
          {article.title}
        </h1>

        <div className="mt-6 rounded-3xl overflow-hidden aspect-[3/2] bg-[#EDF6FC]">
          <SmartImage
            src={article.coverImage}
            alt={article.title}
            priority
            className="w-full h-full object-cover"
          />
        </div>

        <div className="mt-8 space-y-5 text-base md:text-lg text-[#142534] leading-relaxed">
          {article.content.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        <div className="mt-10 p-6 rounded-2xl bg-[#EDF6FC] border border-[#DFE7EE] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-sans font-bold text-lg text-[#102C46]">
              Ready to plan your own route?
            </h2>
            <p className="text-sm text-[#526577]">
              Organize destinations, stays, and daily activities in the Trip Planner.
            </p>
          </div>
          <Link
            href="/trip-planner"
            className="px-5 py-3 rounded-xl bg-[#0964C6] text-white text-sm font-semibold flex items-center gap-2 shrink-0"
          >
            <Compass className="w-4 h-4" />
            <span>Open Trip Planner</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
