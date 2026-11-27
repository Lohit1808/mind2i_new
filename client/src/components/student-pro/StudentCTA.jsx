"use client";

import { useState } from "react";
// import EnquiryModal from "@/components/ProgramEnquiryModal;
import ProgramEnquiryModal from "@/components/ProgramEnquiryModal";

export default function StudentCTA() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section
        className="relative overflow-hidden bg-[#0B1736] py-20 text-center md:py-24"
        aria-labelledby="cta-h2"
      >
        {/* Background Glow */}
        <div
          className="pointer-events-none absolute left-1/2 top-[-80px] h-[500px] w-[500px] -translate-x-1/2 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(37,99,235,.14) 0%, transparent 70%)",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

          {/* Intake Note */}
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-yellow-500/30 bg-yellow-500/10 px-4 py-2 text-xs font-bold text-yellow-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-yellow-400" />
            August 2026 Batch — Registration Now Open
          </div>

          {/* Heading */}
          <h2
            id="cta-h2"
            className="mb-4 text-3xl font-bold leading-tight text-white md:text-4xl lg:text-5xl"
          >
            Your Placement Season Is Coming.
            <br />
            The Question Is — Will You Be Ready?
          </h2>

          {/* Description */}
          <p className="mx-auto mb-9 max-w-2xl text-base leading-7 text-white/55 md:text-lg">
            Every month you wait is a month someone else is building their
            Python portfolio and internship record. The students who get
            placed aren't always the most talented — they're the ones who
            prepared earliest.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3.5">

            {/* Apply for this batch */}
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/30 transition hover:-translate-y-0.5 hover:bg-blue-700"
            >
              Apply for Student Pro →
            </button>

            {/* WhatsApp */}
            <a
              href="https://wa.me/919741982589?text=Hi%20Mind2i%2C%20I%27d%20like%20to%20know%20more%20about%20Student%20Pro"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#128C7E]"
            >
              <span aria-hidden="true">💬</span>
              Chat with a Counsellor
            </a>

            {/* Phone */}
            <a
              href="tel:+919606561789"
              className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-white/20 bg-transparent px-6 py-3 text-sm font-semibold text-white/70 transition hover:border-white/50 hover:text-white"
            >
              <span aria-hidden="true">📞</span>
              +91 96065 61789
            </a>

          </div>
        </div>
      </section>

      {/* Enquiry Modal */}
      <ProgramEnquiryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        enquiryType="demo"
      />
    </>
  );
}