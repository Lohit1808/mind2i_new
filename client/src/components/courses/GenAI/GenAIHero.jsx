"use client";

import React, { useState } from "react";
import EnquiryModal from "@/components/EnquiryModal";

const GenAICourseHero = () => {
  const [showEnquiryModal, setShowEnquiryModal] = useState(false);

  const openEnquiry = () => {
    setShowEnquiryModal(true);
  };

  return (
    <>
      <section
        className="relative overflow-hidden bg-[#0F172A] px-0 py-16 pb-14"
        aria-labelledby="h1"
      >
        {/* Background Glows */}
        <div
          className="pointer-events-none absolute -right-20 -top-16 h-[480px] w-[480px]"
          style={{
            background:
              "radial-gradient(circle, rgba(124,58,237,0.2) 0%, transparent 65%)",
          }}
        />

        <div
          className="pointer-events-none absolute -bottom-20 left-0 h-[380px] w-[380px]"
          style={{
            background:
              "radial-gradient(circle, rgba(6,182,212,0.08) 0%, transparent 65%)",
          }}
        />

        {/* Main Container */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-[60px]">

            {/* LEFT CONTENT */}
            <div>

              {/* Eyebrow */}
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-purple-500/35 bg-purple-500/15 px-3.5 py-1.5 text-xs font-bold tracking-[0.5px] text-purple-200">
                <span className="h-[7px] w-[7px] animate-pulse rounded-full bg-emerald-500" />

                Bangalore's Most Practical GenAI Program · Est. 2020
              </div>

              {/* Title */}
              <h1
                id="h1"
                className="mb-5 text-[34px] font-black leading-[1.08] tracking-[-1.5px] text-white sm:text-[38px] lg:text-[42px]"
              >
                Generative AI Course in Bangalore —{" "}
                <span className="bg-gradient-to-br from-[#A78BFA] to-[#06B6D4] bg-clip-text text-transparent">
                  LLMs, Prompt Engineering,
                </span>{" "}
                RAG & Real-World AI Projects
              </h1>

              {/* Description */}
              <p className="mb-6 max-w-2xl text-base leading-[1.7] text-slate-400">
                If you want to build AI-powered applications, work with large
                language models, or understand how ChatGPT and Claude actually
                work — this course takes you from understanding to{" "}
                <strong className="text-slate-300">
                  building and deploying
                </strong>
                . Not a certificate. A working AI application.
              </p>

              {/* Pills */}
              <div className="mb-7 flex flex-wrap gap-2.5">
                {[
                  "5-month live program",
                  "OpenAI · Claude · Gemini APIs",
                  "LangChain + RAG systems",
                  "Deploy real AI applications",
                  "Paid internship included",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.06] px-3.5 py-1.5 text-[13px] font-medium text-slate-300"
                  >
                    <span className="text-[11px] text-emerald-500">✓</span>
                    {item}
                  </div>
                ))}
              </div>

              {/* Buttons */}
              <div className="mb-6 flex flex-wrap gap-3">

                {/* BOOK FREE DEMO */}
                <button
                  type="button"
                  onClick={openEnquiry}
                  className="cursor-pointer rounded-lg bg-white px-7 py-3.5 text-[15px] font-bold text-[#0F172A] transition-all duration-200 hover:bg-slate-100"
                >
                  Book Free Demo Class →
                </button>

                {/* DOWNLOAD SYLLABUS */}
                <button
                  type="button"
                  onClick={openEnquiry}
                  className="cursor-pointer rounded-lg bg-[#7C3AED] px-7 py-3.5 text-[15px] font-bold text-white transition-all duration-200 hover:bg-[#6D28D9]"
                >
                  Download Syllabus
                </button>

              </div>

              {/* Trust */}
              <div className="flex items-center gap-3.5">
                <div className="flex">

                  <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#0F172A] bg-gradient-to-br from-[#7C3AED] to-[#06B6D4] text-[10px] font-bold text-white">
                    PS
                  </span>

                  <span className="-ml-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#0F172A] bg-gradient-to-br from-[#059669] to-[#7C3AED] text-[10px] font-bold text-white">
                    VM
                  </span>

                  <span className="-ml-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#0F172A] bg-gradient-to-br from-[#2563EB] to-[#7C3AED] text-[10px] font-bold text-white">
                    AK
                  </span>

                  <span className="-ml-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#0F172A] bg-gradient-to-br from-[#DC2626] to-[#F59E0B] text-[10px] font-bold text-white">
                    NP
                  </span>

                </div>

                <p className="text-[13px] leading-[1.5] text-slate-400">
                  <strong className="text-white">
                    2,000+ students
                  </strong>{" "}
                  placed since 2020
                  <br />
                  IBM · Google · Infosys · Cognizant and 146 more
                </p>
              </div>
            </div>

            {/* RIGHT CARD */}
            <div>
              <div className="relative rounded-2xl border border-white/10 bg-white/[0.06] p-6 shadow-2xl backdrop-blur-xl sm:p-7">

                {/* HOT Badge */}
                <div className="absolute -right-2 -top-3 rounded-full bg-red-500 px-3 py-1 text-[10px] font-extrabold tracking-wider text-white shadow-lg">
                  HOT
                </div>

                {/* Enrolling */}
                <div className="mb-3 text-[11px] font-bold tracking-[1px] text-purple-300">
                  ENROLLING NOW
                </div>

                {/* Card Title */}
                <h2 className="mb-2 text-2xl font-extrabold text-white">
                  Generative AI Course
                </h2>

                {/* Meta */}
                <p className="mb-6 text-xs leading-5 text-slate-400">
                  Next batch: August 5, 2026 · 8 seats remaining
                </p>

                {/* Stats */}
                <div className="mb-6 grid grid-cols-2 gap-3">

                  <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                    <div className="text-2xl font-black text-white">5</div>
                    <div className="mt-1 text-[11px] leading-4 text-slate-400">
                      Months duration
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                    <div className="text-2xl font-black text-white">3</div>
                    <div className="mt-1 text-[11px] leading-4 text-slate-400">
                      AI APIs: GPT-4 · Claude · Gemini
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                    <div className="text-2xl font-black text-white">95%</div>
                    <div className="mt-1 text-[11px] leading-4 text-slate-400">
                      Placement rate
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                    <div className="text-2xl font-black text-white">1</div>
                    <div className="mt-1 text-[11px] leading-4 text-slate-400">
                      Deployed AI app in portfolio
                    </div>
                  </div>

                </div>

                {/* What's Included */}
                <div className="mb-6">
                  <div className="mb-3 text-[11px] font-bold tracking-[1px] text-slate-300">
                    WHAT'S INCLUDED
                  </div>

                  <div className="space-y-2.5">
                    {[
                      "Live classroom + online sessions",
                      "LangChain, RAG, fine-tuning",
                      "Deploy real AI application",
                      "Paid internship with real company",
                      "Mock interviews + placement support",
                    ].map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2 text-[13px] text-slate-300"
                      >
                        <span className="text-emerald-500">✓</span>
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <button
                  type="button"
                  onClick={openEnquiry}
                  className="w-full cursor-pointer rounded-lg bg-[#7C3AED] px-5 py-3.5 text-sm font-bold text-white transition-all duration-200 hover:bg-[#6D28D9]"
                >
                  Enquire Now — Free →
                </button>

                {/* Note */}
                <div className="mt-3 text-center text-[11px] text-slate-400">
                  ⭐ 4.9 rated · 200+ Google reviews
                </div>

              </div>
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

export default GenAICourseHero;