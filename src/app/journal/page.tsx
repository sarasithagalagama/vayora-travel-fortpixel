import React from "react";
import Link from "next/link";
import { journalArticles } from "@/data/journal";
import { SmartImage } from "@/components/ui/SmartImage";
import { ArrowRight } from "lucide-react";

export default function JournalPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="vayora-container">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0964C6]">
            TRAVEL JOURNAL
          </span>
          <h1 className="mt-2 font-sans font-extrabold text-3xl md:text-5xl text-[#102C46]">
            Stories &amp; Planning Guides
          </h1>
          <p className="mt-3 text-base text-[#526577]">
            Editorial perspectives on destination discovery, balanced itineraries, and thoughtful travel preparation.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {journalArticles.map((article) => (
            <article
              key={article.id}
              className="group bg-white rounded-2xl border border-[#DFE7EE] overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col"
            >
              <div className="aspect-[3/2] bg-[#EDF6FC] overflow-hidden">
                <SmartImage
                  src={article.coverImage}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <span className="text-xs font-semibold text-[#0964C6]">
                  {article.category} • {article.readingTimeMinutes} min read
                </span>
                <h2 className="mt-2 font-sans font-bold text-xl text-[#102C46] group-hover:text-[#0964C6] transition-colors">
                  <Link href={`/journal/${article.slug}`}>{article.title}</Link>
                </h2>
                <p className="mt-2 text-sm text-[#526577] flex-1">
                  {article.excerpt}
                </p>
                <Link
                  href={`/journal/${article.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0964C6]"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
