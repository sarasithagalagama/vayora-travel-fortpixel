import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  CalendarCheck,
  Globe2,
  Sparkles,
  Map,
  HeartHandshake,
  SlidersHorizontal,
  Route,
} from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";
import { TravelSearchPanel } from "@/components/search/TravelSearchPanel";
import { DestinationCard } from "@/components/destinations/DestinationCard";
import { TourCard } from "@/components/tours/TourCard";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import { destinations } from "@/data/destinations";
import { tours } from "@/data/tours";
import { journalArticles } from "@/data/journal";

export default function HomePage() {
  const featuredDestinations = destinations.filter((d) => d.featuredOnHome).slice(0, 8);
  const featuredTours = tours.filter((t) => t.featuredOnHome).slice(0, 6);
  const latestJournal = journalArticles.slice(0, 3);

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative bg-[#EDF6FC]">
        {/* Responsive Full-Width Hero */}
        <div className="relative min-h-[540px] sm:min-h-[600px] lg:min-h-[660px] flex items-center overflow-hidden">
          <SmartImage
            src="/images/hero/santorini-desktop.webp"
            alt="Whitewashed Cycladic buildings with blue-domed churches overlooking the Aegean Sea in Santorini, Greece"
            priority
            className="absolute inset-0 w-full h-full object-cover object-[72%_center] md:object-right lg:object-center"
          />

          {/* Localized left gradient for crisp navy text legibility without washing out the photo */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#EDF6FC]/90 via-[#EDF6FC]/55 to-transparent md:w-[62%]"
            aria-hidden="true"
          />

          <div className="vayora-container relative z-10 pt-10 pb-24 md:pt-28 md:pb-32">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-xs text-[#0964C6] text-xs font-bold tracking-[0.14em] uppercase shadow-xs">
                <Compass className="w-3.5 h-3.5" />
                EXPLORE. DREAM. DISCOVER.
              </span>

              <h1 className="mt-5 font-sans font-extrabold text-[#102C46] text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[1.06] tracking-tight">
                The world is
                <span className="block font-script font-bold text-[#0964C6] text-[clamp(2.8rem,6vw,5rem)] leading-[1.05] mt-1">
                  yours to explore.
                </span>
              </h1>

              <p className="mt-4 text-[#142534] text-base md:text-lg leading-relaxed max-w-md font-medium">
                Discover extraordinary destinations, inspiring experiences and
                journeys worth remembering.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  href="/destinations"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0964C6] hover:bg-[#0751A3] text-white font-semibold text-sm md:text-base transition-colors shadow-md"
                >
                  <span>Explore Destinations</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/trip-planner"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/90 hover:bg-white text-[#102C46] font-semibold text-sm md:text-base transition-colors border border-[#DFE7EE]"
                >
                  <span>Trip Planner</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* FLOATING MULTI-CATEGORY SEARCH PANEL */}
        <div className="vayora-container relative z-20 -mt-12 md:-mt-16 pb-6">
          <TravelSearchPanel />
        </div>
      </section>

      {/* TRAVEL EXPERIENCE STRIP */}
      <section className="py-10 md:py-12 border-b border-[#DFE7EE] bg-white">
        <div className="vayora-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <Sparkles className="w-5 h-5 text-[#0964C6]" />,
                title: "Thoughtfully Curated",
                desc: "Hand-selected destinations, routes, and boutique stay concepts.",
              },
              {
                icon: <CalendarCheck className="w-5 h-5 text-[#0964C6]" />,
                title: "Flexible Planning",
                desc: "Build and adjust day-by-day itineraries at your own pace.",
              },
              {
                icon: <Globe2 className="w-5 h-5 text-[#0964C6]" />,
                title: "Discover More",
                desc: "Explore coastal escapes, cultural cities, and alpine trails.",
              },
              {
                icon: <Route className="w-5 h-5 text-[#0964C6]" />,
                title: "Your Journey, Your Way",
                desc: "Combine flights, stays, and experiences with clear cost estimates.",
              },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-[#EDF6FC] flex items-center justify-center shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h2 className="font-sans font-bold text-sm md:text-base text-[#102C46]">
                    {item.title}
                  </h2>
                  <p className="text-xs md:text-sm text-[#526577] mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* POPULAR DESTINATIONS */}
      <section className="py-14 md:py-20 bg-white">
        <div className="vayora-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 md:mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0964C6]">
                EXPLORE THE WORLD
              </span>
              <h2 className="mt-2 font-sans font-bold text-[clamp(1.75rem,3.5vw,2.75rem)] text-[#102C46] leading-tight">
                Places worth{" "}
                <span className="font-script text-[#0964C6] text-[clamp(2rem,4vw,3.1rem)]">
                  getting lost in.
                </span>
              </h2>
            </div>
            <Link
              href="/destinations"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#DFE7EE] hover:border-[#0964C6] text-sm font-semibold text-[#102C46] hover:text-[#0964C6] transition-colors self-start sm:self-auto"
            >
              <span>View All Destinations</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredDestinations.map((dest) => (
              <DestinationCard key={dest.id} destination={dest} />
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED TOUR PACKAGES */}
      <section className="py-14 md:py-20 bg-[#EDF6FC]/55">
        <div className="vayora-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 md:mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0964C6]">
                CURATED JOURNEYS
              </span>
              <h2 className="mt-2 font-sans font-bold text-[clamp(1.75rem,3.5vw,2.75rem)] text-[#102C46] leading-tight">
                Your next great adventure.
              </h2>
            </div>
            <Link
              href="/tours"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#DFE7EE] hover:border-[#0964C6] text-sm font-semibold text-[#102C46] hover:text-[#0964C6] transition-colors self-start sm:self-auto"
            >
              <span>Explore All Tours</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredTours.map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>
        </div>
      </section>

      {/* WHY VAYORA SECTION */}
      <section className="py-14 md:py-20 bg-white">
        <div className="vayora-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0964C6]">
                  THE VAYORA APPROACH
                </span>
                <h2 className="mt-2 font-sans font-bold text-[clamp(1.75rem,3.5vw,2.75rem)] text-[#102C46] leading-tight">
                  Travel beyond{" "}
                  <span className="font-script text-[#0964C6] text-[clamp(2rem,4vw,3.1rem)]">
                    the ordinary.
                  </span>
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                {[
                  {
                    icon: <HeartHandshake className="w-5 h-5 text-[#0964C6]" />,
                    title: "Meaningful Experiences",
                    desc: "Routes designed around local culture, natural beauty, and unhurried pacing.",
                  },
                  {
                    icon: <Map className="w-5 h-5 text-[#0964C6]" />,
                    title: "Inspiring Destinations",
                    desc: "Twelve distinct regions from Aegean cliffs to Kyoto's quiet gardens.",
                  },
                  {
                    icon: <SlidersHorizontal className="w-5 h-5 text-[#0964C6]" />,
                    title: "Flexible Discovery",
                    desc: "Compare illustrative flights, boutique stays, and guided tours seamlessly.",
                  },
                  {
                    icon: <Compass className="w-5 h-5 text-[#0964C6]" />,
                    title: "Thoughtful Planning",
                    desc: "Organize every day and estimate your budget in our interactive Trip Planner.",
                  },
                ].map((p) => (
                  <div key={p.title} className="space-y-2">
                    <div className="w-10 h-10 rounded-xl bg-[#EDF6FC] flex items-center justify-center">
                      {p.icon}
                    </div>
                    <h3 className="font-sans font-bold text-base text-[#102C46]">
                      {p.title}
                    </h3>
                    <p className="text-sm text-[#526577] leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3] bg-[#EDF6FC] shadow-lg">
                <SmartImage
                  src="/images/campaigns/why-vayora-beach.webp"
                  alt="Traveler sitting on a tropical beach overlooking turquoise ocean waters"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#102C46]/80 via-[#102C46]/25 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#A7D8F5]">
                    LET&apos;S GO
                  </span>
                  <h3 className="font-sans font-bold text-2xl md:text-3xl mt-1">
                    Your next adventure awaits.
                  </h3>
                  <Link
                    href="/trip-planner"
                    className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#102C46] hover:bg-[#EDF6FC] font-semibold text-sm transition-colors"
                  >
                    <span>Plan Your Journey</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRAVEL JOURNAL PREVIEW */}
      <section className="py-14 md:py-20 bg-[#F5EFE5]/60">
        <div className="vayora-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0964C6]">
                TRAVEL JOURNAL
              </span>
              <h2 className="mt-2 font-sans font-bold text-2xl md:text-4xl text-[#102C46]">
                Stories &amp; planning guides
              </h2>
            </div>
            <Link
              href="/journal"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0964C6] hover:underline"
            >
              <span>Read All Articles</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestJournal.map((article) => (
              <Link
                key={article.id}
                href={`/journal/${article.slug}`}
                className="group bg-white rounded-2xl overflow-hidden border border-[#DFE7EE] hover:shadow-md transition-all"
              >
                <div className="aspect-[3/2] overflow-hidden bg-[#EDF6FC]">
                  <SmartImage
                    src={article.coverImage}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <span className="text-xs font-semibold text-[#0964C6]">
                    {article.category} • {article.readingTimeMinutes} min read
                  </span>
                  <h3 className="mt-1.5 font-sans font-bold text-lg text-[#102C46] group-hover:text-[#0964C6] transition-colors">
                    {article.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#526577] line-clamp-2">
                    {article.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <NewsletterSection />
    </div>
  );
}
