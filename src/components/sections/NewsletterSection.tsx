"use client";

import React, { useState } from "react";
import { Send } from "lucide-react";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section className="py-12 md:py-16">
      <div className="vayora-container">
        <div className="bg-[#0964C6] rounded-3xl px-6 py-10 md:px-12 md:py-12 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-lg">
          <div className="flex items-start gap-4 max-w-xl">
            <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
              <Send className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="font-sans font-bold text-2xl md:text-3xl">
                Inspiration for your next journey.
              </h2>
              <p className="text-sm md:text-base text-[#EDF6FC] mt-1.5">
                Seasonal destination guides, curated itineraries, and editorial stories.
              </p>
            </div>
          </div>

          <div className="w-full lg:w-auto lg:min-w-[420px]">
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-2.5"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setSubmitted(false);
                }}
                placeholder="Enter your email"
                aria-label="Email address"
                className="flex-1 h-12 px-4 rounded-xl bg-white/15 border border-white/25 text-white placeholder:text-white/75 text-sm focus:outline-none focus:bg-white/20"
              />
              <button
                type="submit"
                className="h-12 px-6 rounded-xl bg-white text-[#0964C6] hover:bg-[#EDF6FC] font-semibold text-sm transition-colors shrink-0"
              >
                Subscribe
              </button>
            </form>
            {submitted && (
              <p className="text-xs text-[#A7D8F5] mt-2.5">
                Demonstration notice: This portfolio interface does not connect to a live newsletter service or store your email.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
