"use client";

import { useState } from "react";
import EnquiryModal from "@/components/EnquiryModal";

const GenAIDetails = () => {
  const [showEnquiryModal, setShowEnquiryModal] = useState(false);

  const openEnquiry = () => {
    setShowEnquiryModal(true);
  };

  const batches = [
    {
      name: "Weekday",
      tagClass: "bg-purple-100 text-purple-800",
      timing: (
        <>
          7:00 PM – 9:30 PM
          <br />
          <small className="text-xs text-slate-400">Mon – Fri</small>
        </>
      ),
      duration: "5 months",
      mode: "Classroom / Online",
    },
    {
      name: "Weekend",
      tagClass: "bg-emerald-100 text-emerald-800",
      timing: (
        <>
          9:00 AM – 1:00 PM
          <br />
          <small className="text-xs text-slate-400">Sat & Sun</small>
        </>
      ),
      duration: "6 months",
      mode: "Classroom / Online",
    },
    {
      name: "Online",
      tagClass: "bg-blue-50 text-blue-600",
      timing: (
        <>
          8:00 PM – 10:00 PM
          <br />
          <small className="text-xs text-slate-400">Mon – Sat</small>
        </>
      ),
      duration: "5 months",
      mode: "Live online only",
    },
  ];

  const includedItems = [
    "All course material and session recordings",
    "Live API access — OpenAI, Claude, Gemini",
    "Live internship project at a real company",
    "Resume review and LinkedIn optimisation",
    "Mock interview rounds (technical + HR)",
    "Direct referrals to 150+ hiring partners",
    "Placement support until you are hired",
    "Course completion certificate",
  ];

  return (
    <>
      <section
        className="bg-white py-16 sm:py-20"
        aria-labelledby="genai-details-h2"
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <div className="max-w-4xl">
            <div className="mb-3 text-xs font-bold uppercase tracking-[1px] text-purple-600">
              Course Details
            </div>

            <h2
              id="genai-details-h2"
              className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
            >
              Generative AI Course — Fees, Duration & Batch Timings
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">
              Everything you need to decide — batch types, timings, fees and
              what's included.
            </p>
          </div>

          {/* Details */}
          <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-2">

            {/* LEFT */}
            <div>
              <h3 className="mb-4 text-[17px] font-bold text-slate-900">
                Batch options
              </h3>

              <div className="overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full min-w-[650px] border-collapse">
                  <thead>
                    <tr>
                      <th className="border-b-2 border-slate-200 bg-slate-50 px-4 py-3.5 text-left text-xs font-bold text-slate-500">
                        Batch
                      </th>

                      <th className="border-b-2 border-slate-200 bg-slate-50 px-4 py-3.5 text-left text-xs font-bold text-slate-500">
                        Timings
                      </th>

                      <th className="border-b-2 border-slate-200 bg-slate-50 px-4 py-3.5 text-left text-xs font-bold text-slate-500">
                        Duration
                      </th>

                      <th className="border-b-2 border-slate-200 bg-slate-50 px-4 py-3.5 text-left text-xs font-bold text-slate-500">
                        Mode
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {batches.map((batch) => (
                      <tr
                        key={batch.name}
                        className="transition-colors hover:bg-slate-50"
                      >
                        <td className="border-b border-slate-200 px-4 py-3.5 text-[13px]">
                          <span
                            className={`rounded-md px-2 py-1 text-[11px] font-bold ${batch.tagClass}`}
                          >
                            {batch.name}
                          </span>
                        </td>

                        <td className="border-b border-slate-200 px-4 py-3.5 text-[13px] text-slate-700">
                          {batch.timing}
                        </td>

                        <td className="border-b border-slate-200 px-4 py-3.5 text-[13px] text-slate-700">
                          {batch.duration}
                        </td>

                        <td className="border-b border-slate-200 px-4 py-3.5 text-[13px] text-slate-700">
                          {batch.mode}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Location */}
              <div className="mt-3.5 rounded-lg bg-slate-50 px-4 py-3 text-[13px] text-slate-500">
                📍{" "}
                <strong className="text-slate-900">
                  Classroom:
                </strong>{" "}
                BTM Layout, Bangalore · 10 min from Silk Board
              </div>

              {/* Next Batch */}
              <div className="mt-2.5 rounded-lg bg-purple-100 px-4 py-3 text-[13px] text-purple-800">
                🗓️ <strong>Next batch:</strong> August 5, 2026 ·{" "}
                <strong>8 seats remaining</strong> ·{" "}
                <a
                  href="tel:9606561789"
                  className="font-bold text-purple-600 hover:underline"
                >
                  Call to reserve
                </a>
              </div>
            </div>

            {/* RIGHT */}
            <div>

              {/* Fee */}
              <div className="mb-5 rounded-2xl bg-slate-900 p-7 text-white">
                <div className="mb-2 text-xs uppercase tracking-[0.5px] text-slate-500">
                  Course fee
                </div>

                <div className="mb-1 text-3xl font-black">
                  ₹50,000 – ₹65,000
                </div>

                <div className="text-[13px] text-slate-400">
                  No-cost EMI available · 0% interest up to 12 months
                </div>
              </div>

              {/* Included */}
              <div className="mb-3 text-[13px] font-bold text-slate-900">
                What's included in the fee
              </div>

              {includedItems.map((item) => (
                <div
                  key={item}
                  className="mb-2 flex items-start gap-2 text-[13px] text-slate-500"
                >
                  <span className="shrink-0 font-extrabold text-emerald-500">
                    ✓
                  </span>

                  <span>{item}</span>
                </div>
              ))}

              {/* Urgency */}
              <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-center text-[13px] font-semibold text-amber-800">
                🔴 8 seats left for August 5 batch — next batch: October 2026
              </div>

              {/* CTA */}
              <button
                type="button"
                onClick={openEnquiry}
                className="mt-4 w-full rounded-lg bg-purple-600 px-4 py-3.5 text-[15px] font-bold text-white transition-colors hover:bg-purple-700"
              >
                Book Free Demo Class →
              </button>

              <p className="mt-2.5 text-center text-xs text-slate-500">
                If fee is a concern, call us — we have instalment plans.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SAME COURSE ENQUIRY MODAL */}
      {showEnquiryModal && (
        <EnquiryModal
          isOpen={showEnquiryModal}
          enquiryType="demo"
          onClose={() => setShowEnquiryModal(false)}
        />
      )}
    </>
  );
};

export default GenAIDetails;