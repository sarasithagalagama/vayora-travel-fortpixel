import React from "react";
import Link from "next/link";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="py-24 text-center">
      <div className="vayora-container max-w-lg space-y-5">
        <div className="w-14 h-14 rounded-2xl bg-[#EDF6FC] text-[#0964C6] flex items-center justify-center mx-auto">
          <Compass className="w-7 h-7" />
        </div>
        <h1 className="font-sans font-extrabold text-4xl text-[#102C46]">
          Page Not Found
        </h1>
        <p className="text-base text-[#526577]">
          The route you&apos;re looking for isn&apos;t on our map. Let&apos;s get you back to exploring.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#0964C6] text-white font-semibold text-sm"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
