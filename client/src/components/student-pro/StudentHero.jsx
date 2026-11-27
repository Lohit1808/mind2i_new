"use client";

import { useState } from "react";
import ProgramEnquiryModal from "@/components/ProgramEnquiryModal";
import { getApiUrl } from "@/services/api";

export default function StudentHero() {
  const [showProgramModal, setShowProgramModal] = useState(false);

  const [formLoading, setFormLoading] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);
  const [formError, setFormError] = useState("");

  const handleStudentEnquiry = async (e) => {
    e.preventDefault();

    setFormLoading(true);
    setFormSuccess(false);
    setFormError("");

    const form = e.currentTarget;

    const formData = {
      name: form.full_name.value,
      email: form.email.value,
      phone: form.phone.value,
      background: form.background.value,
      program: "student_pro",
      // preferred_date: "",
      // preferred_time: "",
      // message: "",
    };

    try {
      const response = await fetch(
        getApiUrl("/api/programs/enquiries/"),
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      console.log("Program enquiry status:", response.status);
      console.log("Program enquiry response:", data);

      if (!response.ok) {
        throw new Error(
          data?.detail ||
            data?.message ||
            Object.values(data || {}).flat()?.[0] ||
            "Something went wrong. Please try again."
        );
      }

      setFormSuccess(true);

      form.reset();
    } catch (error) {
      console.error("Program enquiry error:", error);

      setFormError(
        error.message ||
          "Unable to submit your application. Please try again."
      );
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <>
      <header
        id="enroll"
        aria-labelledby="hero-h1"
        className="relative overflow-hidden bg-[#0F172A] px-0 py-20 sm:py-24"
      >
        {/* Background glows */}
        <div
          className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px]"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(circle, rgba(37,99,235,0.14) 0%, transparent 70%)",
          }}
        />

        <div
          className="pointer-events-none absolute -bottom-20 -left-20 h-[360px] w-[360px]"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(circle, rgba(16,185,129,0.07) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_390px] lg:gap-14">
            {/* ==================== COPY ==================== */}
            <div className="hero-copy">
              {/* Badge */}
              <div className="mb-[22px] inline-flex items-center gap-[7px] rounded-full border border-blue-500/35 bg-blue-600/[0.12] px-[13px] py-[5px] text-[0.75rem] font-bold uppercase tracking-[0.06em] text-blue-300">
                <span aria-hidden="true">🎓</span>
                Student Pro — August 2026 Batch
              </div>

              {/* Heading */}
              <h1
                id="hero-h1"
                className="mb-[18px] text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-[3.25rem]"
              >
                Turn Your College Years
                <br />
                Into a{" "}
                <em className="not-italic text-blue-400">
                  Career Head-Start
                </em>
              </h1>

              {/* Description */}
              <p className="mb-7 max-w-[540px] text-[1.05rem] leading-[1.8] text-white/[0.62]">
                Most students spend four years studying and six months
                scrambling before placements. Student Pro flips that
                sequence. Spend 6 months building genuine Python and full
                stack skills with working industry engineers, complete a real
                3-month internship, and step into your campus placement season
                carrying a portfolio most classmates won't have.
              </p>

              {/* Pills */}
              <div
                className="mb-8 flex flex-wrap gap-[9px]"
                role="list"
                aria-label="Program highlights"
              >
                <span
                  role="listitem"
                  className="inline-flex items-center gap-[7px] rounded-full border border-white/10 bg-white/[0.06] px-[13px] py-[7px] text-[0.82rem] font-medium text-white/[0.78]"
                >
                  <span
                    className="h-[7px] w-[7px] shrink-0 rounded-full bg-emerald-500"
                    aria-hidden="true"
                  />
                  6 Months Python Training
                </span>

                <span
                  role="listitem"
                  className="inline-flex items-center gap-[7px] rounded-full border border-white/10 bg-white/[0.06] px-[13px] py-[7px] text-[0.82rem] font-medium text-white/[0.78]"
                >
                  <span
                    className="h-[7px] w-[7px] shrink-0 rounded-full bg-blue-400"
                    aria-hidden="true"
                  />
                  3 Months Industry Internship
                </span>

                <span
                  role="listitem"
                  className="inline-flex items-center gap-[7px] rounded-full border border-white/10 bg-white/[0.06] px-[13px] py-[7px] text-[0.82rem] font-medium text-white/[0.78]"
                >
                  <span
                    className="h-[7px] w-[7px] shrink-0 rounded-full bg-yellow-400"
                    aria-hidden="true"
                  />
                  Campus Placement Support
                </span>

                <span
                  role="listitem"
                  className="inline-flex items-center gap-[7px] rounded-full border border-white/10 bg-white/[0.06] px-[13px] py-[7px] text-[0.82rem] font-medium text-white/[0.78]"
                >
                  <span
                    className="h-[7px] w-[7px] shrink-0 rounded-full bg-emerald-500"
                    aria-hidden="true"
                  />
                  Live Classes + LMS Access
                </span>
              </div>

              {/* CTA buttons */}
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setShowProgramModal(true)}
                  className="inline-flex items-center gap-[7px] rounded-full border-0 bg-blue-600 px-[26px] py-[13px] text-[0.95rem] font-bold text-white no-underline shadow-[0_10px_35px_rgba(37,99,235,0.25)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(37,99,235,0.38)]"
                >
                  Apply for This Batch →
                </button>

                <a
                  href="https://wa.me/919741982589?text=Hi%20Mind2i%2C%20I%27d%20like%20to%20know%20more%20about%20Student%20Pro"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat on WhatsApp"
                  className="inline-flex items-center gap-[7px] rounded-full bg-[#25D366] px-[22px] py-3 text-[0.9rem] font-semibold text-white no-underline transition duration-200 hover:-translate-y-px hover:bg-[#128C7E]"
                >
                  <span aria-hidden="true">💬</span>
                  Talk to a Mentor
                </a>
              </div>

              {/* Social proof */}
              <div
                className="mt-7 flex flex-wrap items-center gap-3.5"
                aria-label="Rating and enrollment statistics"
              >
                <span
                  className="text-[0.95rem] tracking-[2px] text-yellow-400"
                  aria-label="4.8 out of 5 stars"
                >
                  ★★★★★
                </span>

                <span className="text-[0.88rem] font-semibold text-white/75">
                  4.8 / 5
                </span>

                <span
                  className="text-[0.9rem] text-white/15"
                  aria-hidden="true"
                >
                  |
                </span>

                <span className="text-[0.8rem] text-white/50">
                  15,234 verified reviews
                </span>

                <span
                  className="text-[0.9rem] text-white/15"
                  aria-hidden="true"
                >
                  |
                </span>

                <span className="text-[0.8rem] text-white/50">
                  10,000+ learners enrolled
                </span>
              </div>
            </div>

            {/* ==================== FORM ==================== */}
            <div
              id="enroll-form"
              role="complementary"
              aria-label="Enrollment and counselling form"
              className="relative rounded-[20px] bg-white p-[30px] shadow-[0_20px_60px_rgba(0,0,0,0.28)] lg:sticky lg:top-[86px]"
            >
              {/* Urgency */}
              <div className="mb-[18px] flex items-center gap-2 rounded-lg border border-yellow-300 bg-yellow-100 px-3 py-2 text-[0.78rem] font-bold text-yellow-800">
                <span
                  className="h-[7px] w-[7px] shrink-0 animate-[studentBlink_1.2s_infinite] rounded-full bg-yellow-500"
                  aria-hidden="true"
                />

                Next Batch: August 2026 — Limited Seats
              </div>

              {/* Form heading */}
              <h3 className="mb-[5px] text-[1.15rem] font-bold text-slate-900">
                Get a Free Counselling Session
              </h3>

              <p className="mb-[18px] text-[0.82rem] text-slate-500">
                A mentor will call you within 2 hours on working days.
              </p>

              <form
                onSubmit={handleStudentEnquiry}
                aria-label="Student Pro enrollment form"
              >
                {/* Full Name */}
                <div className="mb-[13px]">
                  <label
                    htmlFor="fname"
                    className="mb-[5px] block text-[0.78rem] font-semibold text-slate-900"
                  >
                    Full Name{" "}
                    <span className="text-red-500" aria-label="required">
                      *
                    </span>
                  </label>

                  <input
                    type="text"
                    id="fname"
                    name="full_name"
                    placeholder="Your full name"
                    required
                    autoComplete="name"
                    className="w-full rounded-lg border-[1.5px] border-slate-200 bg-[#FAFBFF] px-[13px] py-2.5 text-[0.88rem] text-slate-900 outline-none transition focus:border-blue-600 focus:bg-white"
                  />
                </div>

                {/* Email */}
                <div className="mb-[13px]">
                  <label
                    htmlFor="femail"
                    className="mb-[5px] block text-[0.78rem] font-semibold text-slate-900"
                  >
                    Email Address{" "}
                    <span className="text-red-500" aria-label="required">
                      *
                    </span>
                  </label>

                  <input
                    type="email"
                    id="femail"
                    name="email"
                    placeholder="your@email.com"
                    required
                    autoComplete="email"
                    className="w-full rounded-lg border-[1.5px] border-slate-200 bg-[#FAFBFF] px-[13px] py-2.5 text-[0.88rem] text-slate-900 outline-none transition focus:border-blue-600 focus:bg-white"
                  />
                </div>

                {/* Phone */}
                <div className="mb-[13px]">
                  <label
                    htmlFor="fphone"
                    className="mb-[5px] block text-[0.78rem] font-semibold text-slate-900"
                  >
                    Phone Number{" "}
                    <span className="text-red-500" aria-label="required">
                      *
                    </span>
                  </label>

                  <input
                    type="tel"
                    id="fphone"
                    name="phone"
                    placeholder="+91 98765 43210"
                    required
                    autoComplete="tel"
                    className="w-full rounded-lg border-[1.5px] border-slate-200 bg-[#FAFBFF] px-[13px] py-2.5 text-[0.88rem] text-slate-900 outline-none transition focus:border-blue-600 focus:bg-white"
                  />
                </div>

                {/* Current Year of Study */}
                <div className="mb-[13px]">
                  <label
                    htmlFor="fyear"
                    className="mb-[5px] block text-[0.78rem] font-semibold text-slate-900"
                  >
                    Current Year of Study{" "}
                    <span className="text-red-500" aria-label="required">
                      *
                    </span>
                  </label>

                  <select
                    id="fyear"
                    name="background"
                    defaultValue=""
                    required
                    className="w-full rounded-lg border-[1.5px] border-slate-200 bg-[#FAFBFF] px-[13px] py-2.5 text-[0.88rem] text-slate-900 outline-none transition focus:border-blue-600 focus:bg-white"
                  >
                    <option value="">Select your year</option>

                    <option value="post12th">
                      Post 12th / Pre-University
                    </option>

                    <option value="1st_year">
                      1st Year — Any Branch
                    </option>

                    <option value="2nd_year">
                      2nd Year — Any Branch
                    </option>

                    <option value="3rd_year">
                      3rd Year — Any Branch
                    </option>

                    <option value="final_year">
                      Final Year
                    </option>
                  </select>
                </div>

                {/* Error Message */}
                {formError && (
                  <div className="mb-[13px] rounded-lg bg-red-50 px-4 py-3 text-center text-sm font-medium text-red-600">
                    {formError}
                  </div>
                )}

                {/* Success Message */}
                {formSuccess && (
                  <div className="mb-[13px] rounded-lg border border-green-200 bg-green-50 px-4 py-4 text-center">
                    <div className="mb-1 text-lg font-bold text-green-700">
                      ✓ Application Submitted!
                    </div>

                    <p className="text-sm leading-6 text-green-600">
                      Thanks for applying for Student Pro! Our team will
                      contact you soon.
                    </p>
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={formLoading}
                  className="mt-[3px] w-full rounded-lg border-0 bg-blue-600 px-3 py-3 text-[0.95rem] font-bold text-white transition duration-200 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {formLoading
                    ? "Submitting..."
                    : "Request Free Counselling →"}
                </button>
              </form>

              {/* Privacy */}
              <p className="mt-[9px] text-center text-[0.72rem] text-slate-500">
                🔒 Your details are private. No spam, ever.
              </p>
            </div>
          </div>
        </div>

        {/* Blink animation */}
        <style jsx>{`
          @keyframes studentBlink {
            0%,
            100% {
              opacity: 1;
            }

            50% {
              opacity: 0.2;
            }
          }
        `}</style>
      </header>

      {/* Program Enquiry Popup */}
      {showProgramModal && (
        <ProgramEnquiryModal
          isOpen={showProgramModal}
          selectedProgram="student_pro"
          onClose={() => setShowProgramModal(false)}
        />
      )}
    </>
  );
}