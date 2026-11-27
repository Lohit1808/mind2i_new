"use client";

import { useState } from "react";
import { getApiUrl } from "@/services/api";

export default function IndustryProHero() {
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSubmitting(true);
    setSuccess("");
    setError("");

    const form = e.currentTarget;

    const formData = {
      name: form.full_name.value,
      email: form.email.value,
      phone: form.phone.value,
      background: form.background.value,

      // This Hero belongs to Industry Pro
      program: "industry_pro",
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

      console.log("Status:", response.status);
      console.log("Backend response:", data);

      if (!response.ok) {
        throw new Error(
          data.detail ||
            data.message ||
            JSON.stringify(data) ||
            "Something went wrong"
        );
      }

      setSuccess(
        "Thank you! Your counselling request has been submitted successfully."
      );

      form.reset();
    } catch (err) {
      console.error("Program enquiry error:", err);

      setError(
        err.message ||
          "Unable to submit your enquiry. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      className="relative overflow-hidden bg-[#0F172A] py-20 lg:py-24"
      aria-labelledby="industry-pro-hero-title"
    >
      {/* Background Glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-[-180px] h-[600px] w-[600px] -translate-x-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(124,58,237,0.16) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* Background Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,.8) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
        aria-hidden="true"
      />

      {/* Main Container */}
      <div className="relative mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">

          {/* ===================================================== */}
          {/* LEFT CONTENT */}
          {/* ===================================================== */}

          <div className="text-white">

            {/* Eyebrow */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-violet-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-violet-400" />
              Mind2i · Industry Pro · 2026
            </div>

            {/* Heading */}
            <h1
              id="industry-pro-hero-title"
              className="mb-6 text-[clamp(34px,5vw,60px)] font-bold leading-[1.08] tracking-[-0.025em] text-white"
            >
              Stop Being Just a Developer.
              <br />

              <span className="text-violet-400">
                Become an AI-Powered Developer.
              </span>
            </h1>

            {/* Description */}
            <p className="mb-8 max-w-[650px] text-[clamp(15px,1.8vw,18px)] leading-[1.75] text-white/60">
              Industry Pro is an intensive career acceleration program
              designed for professionals who want to move beyond traditional
              development and build real-world AI-powered applications.
            </p>

            {/* Highlights */}
            <div className="mb-9 flex flex-wrap gap-3">

              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 font-mono text-xs text-white/70">
                <span className="h-2 w-2 rounded-full bg-violet-400" />
                AI Engineering
              </div>

              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 font-mono text-xs text-white/70">
                <span className="h-2 w-2 rounded-full bg-blue-400" />
                Real Projects
              </div>

              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 font-mono text-xs text-white/70">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Career Acceleration
              </div>

            </div>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-3">

              {/* IMPORTANT:
                  This should open your Program Enquiry Modal.
                  If your parent component handles the modal,
                  replace this button's onClick accordingly.
              */}
              <a
                href="#enroll-form"
                className="inline-flex items-center gap-2 rounded-full bg-violet-600 px-6 py-3 font-bold text-white no-underline shadow-[0_8px_30px_rgba(124,58,237,0.25)] transition hover:-translate-y-0.5 hover:bg-violet-700 hover:shadow-[0_12px_40px_rgba(124,58,237,0.35)]"
              >
                Apply for Industry Pro →
              </a>

              <a
                href="tel:+919606561789"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-6 py-3 font-semibold text-white/80 no-underline transition hover:border-white/40 hover:text-white"
              >
                📞 Call Us
              </a>

            </div>

            <p className="mt-4 text-xs text-white/40">
              No pressure to enrol. Get clarity before you decide.
            </p>
          </div>


          {/* ===================================================== */}
          {/* RIGHT FORM */}
          {/* ===================================================== */}

          <div
            id="enroll-form"
            role="complementary"
            aria-label="Industry Pro enrollment form"
            className="rounded-[20px] bg-white p-6 shadow-[0_20px_60px_rgba(0,0,0,0.28)] sm:p-[30px] lg:sticky lg:top-[86px]"
          >

            {/* Urgency */}
            <div className="mb-[18px] flex items-center gap-2 rounded-lg border border-violet-300 bg-violet-100 px-3 py-2 text-[0.78rem] font-bold text-violet-800">
              <span className="h-[7px] w-[7px] shrink-0 animate-pulse rounded-full bg-violet-600" />

              August 2026 Batch — Weekend & Evening Options
            </div>

            {/* Title */}
            <h3 className="mb-1 text-[1.15rem] font-bold text-slate-900">
              Get a Free Counselling Session
            </h3>

            {/* Description */}
            <p className="mb-[18px] text-[0.82rem] text-slate-500">
              A mentor maps your career path and calls back within 2 hours.
            </p>

            {/* FORM */}
            <form
              onSubmit={handleSubmit}
              aria-label="Industry Pro enrollment form"
            >

              {/* ================================================= */}
              {/* FULL NAME */}
              {/* ================================================= */}

              <div className="mb-[13px]">
                <label
                  htmlFor="fname"
                  className="mb-1 block text-[0.78rem] font-semibold text-slate-900"
                >
                  Full Name{" "}
                  <span
                    className="text-red-500"
                    aria-label="required"
                  >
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
                  className="w-full rounded-lg border-[1.5px] border-slate-200 bg-[#FAFBFF] px-[13px] py-2.5 text-[0.88rem] text-slate-900 outline-none transition focus:border-violet-600 focus:bg-white"
                />
              </div>


              {/* ================================================= */}
              {/* EMAIL */}
              {/* ================================================= */}

              <div className="mb-[13px]">
                <label
                  htmlFor="femail"
                  className="mb-1 block text-[0.78rem] font-semibold text-slate-900"
                >
                  Email Address{" "}
                  <span
                    className="text-red-500"
                    aria-label="required"
                  >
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
                  className="w-full rounded-lg border-[1.5px] border-slate-200 bg-[#FAFBFF] px-[13px] py-2.5 text-[0.88rem] text-slate-900 outline-none transition focus:border-violet-600 focus:bg-white"
                />
              </div>


              {/* ================================================= */}
              {/* PHONE */}
              {/* ================================================= */}

              <div className="mb-[13px]">
                <label
                  htmlFor="fphone"
                  className="mb-1 block text-[0.78rem] font-semibold text-slate-900"
                >
                  Phone Number{" "}
                  <span
                    className="text-red-500"
                    aria-label="required"
                  >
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
                  className="w-full rounded-lg border-[1.5px] border-slate-200 bg-[#FAFBFF] px-[13px] py-2.5 text-[0.88rem] text-slate-900 outline-none transition focus:border-violet-600 focus:bg-white"
                />
              </div>


              {/* ================================================= */}
              {/* SELECTED PROGRAM */}
              {/* ================================================= */}

              <div className="mb-[13px]">
                <label
                  htmlFor="program"
                  className="mb-1 block text-[0.78rem] font-semibold text-slate-900"
                >
                  Selected Program
                </label>

                <select
                  id="program"
                  name="program"
                  value="industry_pro"
                  disabled
                  className="w-full rounded-lg border-[1.5px] border-slate-200 bg-slate-100 px-[13px] py-2.5 text-[0.88rem] text-slate-700 outline-none"
                >
                  <option value="industry_pro">
                    Industry Pro
                  </option>
                </select>
              </div>


              {/* ================================================= */}
              {/* BACKGROUND */}
              {/* ================================================= */}

              <div className="mb-[13px]">
                <label
                  htmlFor="fbg"
                  className="mb-1 block text-[0.78rem] font-semibold text-slate-900"
                >
                  Current Background{" "}
                  <span
                    className="text-red-500"
                    aria-label="required"
                  >
                    *
                  </span>
                </label>

                <select
                  id="fbg"
                  name="background"
                  required
                  className="w-full rounded-lg border-[1.5px] border-slate-200 bg-[#FAFBFF] px-[13px] py-2.5 text-[0.88rem] text-slate-900 outline-none transition focus:border-violet-600 focus:bg-white"
                >
                  <option value="">
                    Select your field
                  </option>

                  <option value="it_support">
                    IT — Support / Testing / Operations
                  </option>

                  <option value="it_dev">
                    IT — Developer (looking to upskill to AI)
                  </option>

                  <option value="non_it">
                    Non-IT Professional (finance, HR, marketing etc.)
                  </option>

                  <option value="career_break">
                    Career Break / Returning to work
                  </option>

                  <option value="other">
                    Other
                  </option>
                </select>
              </div>


              {/* ================================================= */}
              {/* SUBMIT */}
              {/* ================================================= */}

              <button
                type="submit"
                disabled={submitting}
                className="mt-1 w-full rounded-lg border-0 bg-violet-600 px-3 py-3 text-[0.95rem] font-bold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {submitting
                  ? "Submitting..."
                  : "Request Free Counselling →"}
              </button>


              {/* ================================================= */}
              {/* SUCCESS */}
              {/* ================================================= */}

              {success && (
                <p className="mt-4 text-center text-sm font-medium text-green-600">
                  {success}
                </p>
              )}


              {/* ================================================= */}
              {/* ERROR */}
              {/* ================================================= */}

              {error && (
                <p className="mt-4 text-center text-sm font-medium text-red-600">
                  {error}
                </p>
              )}

            </form>
          </div>
        </div>
      </div>
    </section>
  );
}