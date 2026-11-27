"use client";

import { useState } from "react";
import EnquiryModal from "@/components/EnquiryModal";

export default function CorporateProBottomCTA() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleApplyClick = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <section
        className="relative overflow-hidden bg-[#0F172A] py-24 text-center"
        aria-labelledby="cta-h2"
      >
        {/* Background Glow */}
        <div
          className="pointer-events-none absolute left-1/2 top-[-80px] h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.1)_0%,transparent_70%)]"
          aria-hidden="true"
        />

        {/* Same left/right spacing */}
        <div className="relative mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12 xl:px-16">
          
          {/* Intake Note */}
          <div
            className="relative mb-7 inline-flex items-center gap-2 rounded-full border border-[rgba(245,158,11,0.28)] bg-[rgba(245,158,11,0.1)] px-4 py-[7px] text-[0.78rem] font-bold text-[#FCD34D]"
            role="note"
          >
            {/* Blinking Dot */}
            <span
              className="h-[7px] w-[7px] shrink-0 animate-pulse rounded-full bg-[#F59E0B]"
              aria-hidden="true"
            />

            Fast Track Batch — August 2026 — Registration Now Open
          </div>

          {/* Heading */}
          <h2
            id="cta-h2"
            className="relative mb-[14px] text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[2.5rem]"
          >
            The Gap Between Graduate and Employed
            <br className="hidden sm:block" />
            {" "}Is Exactly What Corporate Pro Closes
          </h2>

          {/* Description */}
          <p className="relative mx-auto mb-9 max-w-[600px] text-base leading-7 text-[rgba(255,255,255,0.55)] sm:text-[1.05rem]">
            Every week you wait is a week someone else is completing their
            Python projects, earning their internship certificate, and moving
            through the placement queue ahead of you. The batch is small. The
            start date is fixed.
          </p>

          {/* CTA Buttons */}
          <div className="relative flex flex-wrap justify-center gap-[14px]">

            {/* Apply */}
            <button
              type="button"
              onClick={handleApplyClick}
              className="inline-flex items-center gap-[7px] rounded-full bg-[#F59E0B] px-[26px] py-[13px] text-[0.95rem] font-bold text-white shadow-[0_8px_30px_rgba(245,158,11,0.25)] transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(245,158,11,0.35)]"
            >
              Apply for Corporate Pro →
            </button>

            {/* WhatsApp */}
            <a
              href="https://wa.me/919741982589?text=Hi%20Mind2i%2C%20I%27d%20like%20to%20know%20more%20about%20Corporate%20Pro"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-[7px] rounded-full bg-[#25D366] px-[22px] py-3 text-[0.9rem] font-semibold text-white no-underline transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#128C7E]"
            >
              <span aria-hidden="true">💬</span>
              Chat with a Counsellor
            </a>

            {/* Phone */}
            <a
              href="tel:+919606561789"
              className="inline-flex items-center gap-[7px] rounded-full border-[1.5px] border-[rgba(255,255,255,0.22)] bg-transparent px-[22px] py-3 text-[0.9rem] font-semibold text-[rgba(255,255,255,0.7)] no-underline transition-all duration-200 hover:border-[rgba(255,255,255,0.5)] hover:text-white"
            >
              <span aria-hidden="true">📞</span>
              +91 96065 61789
            </a>

          </div>
        </div>
      </section>

      {/* Enquiry Modal */}
      <EnquiryModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        enquiryType="demo"
      />
    </>
  );
}