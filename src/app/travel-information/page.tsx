import React from "react";

export default function TravelInformationPage() {
  const sections = [
    {
      title: "General Trip Preparation",
      body: "Verify that your passport meets the validity requirements of your destination—many countries require at least six months of validity beyond your planned return date.",
    },
    {
      title: "Official Visa & Entry Requirements",
      body: "Entry rules, e-visas, and health declarations change regularly. Always confirm current requirements directly through official government and embassy portals.",
    },
    {
      title: "Travel Insurance Considerations",
      body: "Consider comprehensive travel insurance covering medical care, trip interruptions, and baggage before departing on international journeys.",
    },
    {
      title: "Checking Destination Advisories",
      body: "Review official government travel advisories for up-to-date local safety, weather, and transport guidance prior to departure.",
    },
    {
      title: "Understanding Booking Policies",
      body: "When booking real travel with airlines or hotels, carefully review cancellation windows, baggage allowances, and change fees.",
    },
  ];

  return (
    <div className="py-12 md:py-16">
      <div className="vayora-container max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0964C6]">
          TRAVEL INFORMATION
        </span>
        <h1 className="mt-2 font-sans font-extrabold text-3xl md:text-5xl text-[#102C46]">
          Preparing for Your Journey
        </h1>
        <p className="mt-3 text-base text-[#526577]">
          General guidance to help you prepare responsibly for international travel.
        </p>

        <div className="mt-10 space-y-6">
          {sections.map((s) => (
            <section
              key={s.title}
              className="p-6 rounded-2xl bg-[#EDF6FC]/50 border border-[#DFE7EE]"
            >
              <h2 className="font-sans font-bold text-xl text-[#102C46]">
                {s.title}
              </h2>
              <p className="mt-2 text-sm text-[#526577] leading-relaxed">
                {s.body}
              </p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
