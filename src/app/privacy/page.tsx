import React from "react";

export default function PrivacyPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="vayora-container max-w-3xl space-y-6">
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0964C6]">
          PRIVACY
        </span>
        <h1 className="font-sans font-extrabold text-3xl md:text-5xl text-[#102C46]">
          Privacy &amp; Local Data Handling
        </h1>
        <p className="text-base text-[#526577] leading-relaxed">
          VAYORA — Travel &amp; Experiences is an independent portfolio concept by FortPixel. This static web application does not collect, transmit, or store personal data on external servers.
        </p>
        <p className="text-base text-[#526577] leading-relaxed">
          Saved trips, wishlists, and Trip Planner itineraries are stored exclusively in your browser&apos;s localStorage. You can clear this data at any time using the Reset button in the Trip Planner or your browser settings.
        </p>
      </div>
    </div>
  );
}
