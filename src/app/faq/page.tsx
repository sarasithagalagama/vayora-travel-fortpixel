import React from "react";

const faqs = [
  {
    q: "Is VAYORA a live travel booking agency?",
    a: "No. VAYORA — Travel & Experiences is a self-initiated portfolio concept by FortPixel. All prices, flights, accommodation concepts, and booking previews are illustrative demonstrations.",
  },
  {
    q: "How does the Trip Planner store my itinerary?",
    a: "Your itineraries, activities, and saved items are stored locally in your browser via localStorage. No account is required and no data is sent to external servers.",
  },
  {
    q: "Are the flight and hotel results real-time?",
    a: "No. Flight schedules and accommodation listings are generated from local synthetic datasets for planning and UI demonstration purposes.",
  },
  {
    q: "Where should I check current visa and entry rules?",
    a: "Always consult official government travel advisories and destination embassy websites before planning or booking real international travel.",
  },
];

export default function FaqPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="vayora-container max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0964C6]">
          FAQ
        </span>
        <h1 className="mt-2 font-sans font-extrabold text-3xl md:text-5xl text-[#102C46]">
          Frequently Asked Questions
        </h1>

        <div className="mt-10 space-y-4">
          {faqs.map((item) => (
            <div
              key={item.q}
              className="p-6 rounded-2xl bg-white border border-[#DFE7EE]"
            >
              <h2 className="font-sans font-bold text-lg text-[#102C46]">
                {item.q}
              </h2>
              <p className="mt-2 text-sm text-[#526577] leading-relaxed">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
