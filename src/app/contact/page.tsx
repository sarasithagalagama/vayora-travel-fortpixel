"use client";

import React, { useState } from "react";
import { Info, Send } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="py-12 md:py-16">
      <div className="vayora-container max-w-2xl">
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0964C6]">
          CONTACT
        </span>
        <h1 className="mt-2 font-sans font-extrabold text-3xl md:text-5xl text-[#102C46]">
          Get in Touch
        </h1>
        <p className="mt-3 text-base text-[#526577]">
          Have a question about the VAYORA portfolio concept? Use this demonstration enquiry form below.
        </p>

        <div className="mt-6 p-4 rounded-2xl bg-[#EDF6FC] border border-[#DFE7EE] flex items-start gap-3">
          <Info className="w-5 h-5 text-[#0964C6] shrink-0 mt-0.5" />
          <p className="text-sm text-[#142534]">
            <strong>Demonstration Form:</strong> This interface does not transmit messages to an external server. Do not enter sensitive personal or travel document details.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 bg-white p-6 md:p-8 rounded-3xl border border-[#DFE7EE] space-y-4"
        >
          <div>
            <label className="block text-xs font-semibold text-[#526577] mb-1">
              Name
            </label>
            <input
              type="text"
              required
              placeholder="Your name"
              className="w-full h-11 px-3.5 rounded-xl border border-[#DFE7EE] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#526577] mb-1">
              Email
            </label>
            <input
              type="email"
              required
              placeholder="you@example.com"
              className="w-full h-11 px-3.5 rounded-xl border border-[#DFE7EE] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#526577] mb-1">
              Message
            </label>
            <textarea
              rows={4}
              required
              placeholder="How can we help?"
              className="w-full p-3.5 rounded-xl border border-[#DFE7EE] text-sm"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-[#0964C6] hover:bg-[#0751A3] text-white font-semibold text-sm inline-flex items-center gap-2"
          >
            <Send className="w-4 h-4" />
            <span>Preview Enquiry</span>
          </button>

          {submitted && (
            <p className="text-xs text-[#0964C6] font-medium pt-2">
              Demonstration preview recorded locally. No message was transmitted.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
