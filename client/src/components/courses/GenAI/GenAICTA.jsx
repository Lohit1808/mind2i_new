"use client";

import { useState } from "react";
import EnquiryModal from "@/components/EnquiryModal";

const GenAICTA = () => {
  const [showEnquiryModal, setShowEnquiryModal] = useState(false);

  const openEnquiry = () => {
    setShowEnquiryModal(true);
  };

  return (
    <>
      <section
        className="bg-white px-4 py-20 sm:px-6 lg:px-8"
        aria-labelledby="genai-cta-h2"
      >
        <div className="mx-auto w-full max-w-7xl">
          <div className="relative mx-auto max-w-[900px] overflow-hidden rounded-[28px] bg-gradient-to-br from-slate-900 via-[#2D1B69] to-cyan-950 px-6 py-14 text-center sm:px-10 sm:py-16 lg:px-16">

            {/* Background Glow */}
            <div className="pointer-events-none absolute -left-20 -top-32 h-80 w-80 rounded-full bg-purple-600/15 blur-2xl" />

            {/* Content */}
            <h2
              id="genai-cta-h2"
              className="relative mb-3 text-3xl font-black tracking-tight text-white sm:text-[34px]"
            >
              The First Step Is a Free Demo Class — Not a Commitment
            </h2>

            <p className="relative mx-auto mb-9 max-w-[520px] text-sm leading-7 text-slate-400 sm:text-base">
              Generative AI is a field where being early matters. The people
              building these skills now are the ones who will be managing the
              teams that build on them in three years. One session — at our BTM
              Layout centre or online — shows you exactly how we teach before you
              decide anything.
            </p>

            {/* CTA Options */}
            <div className="relative mx-auto grid max-w-[700px] grid-cols-1 gap-3.5 sm:grid-cols-3">

              {/* Demo */}
              <button
                type="button"
                onClick={openEnquiry}
                className="group rounded-lg bg-purple-600 px-4 py-[18px] text-center text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-purple-700"
              >
                <span className="mb-2 block text-[22px]">
                  🤖
                </span>

                <span className="mb-1 block text-sm font-bold">
                  Book Free Demo
                </span>

                <span className="block text-xs opacity-80">
                  We call back within the hour
                </span>
              </button>

              {/* WhatsApp */}
              <a
                href="https://wa.me/919606561789"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-green-400/30 bg-green-400/15 px-4 py-[18px] text-center text-green-400 transition-all duration-200 hover:bg-green-400/25"
              >
                <span className="mb-2 block text-[22px]">
                  💬
                </span>

                <span className="mb-1 block text-sm font-bold">
                  WhatsApp Us
                </span>

                <span className="block text-xs opacity-80">
                  9606561789
                </span>
              </a>

              {/* Phone */}
              <a
                href="tel:9606561789"
                className="rounded-lg border border-white/10 bg-white/[0.06] px-4 py-[18px] text-center text-slate-300 transition-all duration-200 hover:bg-white/10 hover:text-white"
              >
                <span className="mb-2 block text-[22px]">
                  📞
                </span>

                <span className="mb-1 block text-sm font-bold">
                  Call Directly
                </span>

                <span className="block text-xs opacity-80">
                  9606561789 · 9am–7pm
                </span>
              </a>

            </div>

            {/* Guarantee */}
            <p className="relative mt-6 text-xs text-slate-600 sm:text-[13px]">
              <span className="font-semibold text-emerald-500">✓</span>{" "}
              No fee for the demo
              <span className="mx-2">·</span>

              <span className="font-semibold text-emerald-500">✓</span>{" "}
              No pressure to enrol the same day
              <span className="mx-2">·</span>

              <span className="font-semibold text-emerald-500">✓</span>{" "}
              Free — always
            </p>

            {/* Batch Info */}
            <div className="relative mt-5 inline-flex items-center gap-2 rounded-full border border-red-400/20 bg-red-500/10 px-[18px] py-2 text-xs font-semibold text-red-300">
              🔴 August 5 batch · 8 seats remaining · Next after this: October
              2026
            </div>

          </div>
        </div>
      </section>

      {/* SAME COURSE ENQUIRY MODAL */}
      {showEnquiryModal && (
        <EnquiryModal
          isOpen={showEnquiryModal}
          onClose={() => setShowEnquiryModal(false)}
          enquiryType="demo"
        />
      )}
    </>
  );
};

export default GenAICTA;