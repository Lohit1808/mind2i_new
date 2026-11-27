"use client";

import { useState } from "react";
import EnquiryModal from "../../EnquiryModal";
import { getApiUrl } from "@/services/api";

export default function AIHero() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);
    setError("");

    const form = e.currentTarget;

    const formData = {
      name: form.name.value,
      email: form.email.value,
      phone: form.phone.value,
      course: Number(form.course.value),
      message: "",
      enquiry_type: "demo",
    };

    try {
      const response = await fetch(
        getApiUrl("/api/courses/enquiries/"),
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const contentType = response.headers.get("content-type");

      let data;

      if (contentType && contentType.includes("application/json")) {
        data = await response.json();
      } else {
        data = await response.text();
      }

      console.log("Hero enquiry status:", response.status);
      console.log("Hero enquiry response:", data);

      if (!response.ok) {
        let errorMessage = "Something went wrong. Please try again.";

        if (typeof data === "object" && data !== null) {
          errorMessage = Object.entries(data)
            .map(([field, errors]) => {
              const messages = Array.isArray(errors)
                ? errors.join(", ")
                : String(errors);

              return `${field}: ${messages}`;
            })
            .join(" | ");
        }

        throw new Error(errorMessage);
      }

      setSuccess(true);
      form.reset();
    } catch (err) {
      console.error("Hero enquiry submission error:", err);

      setError(
        err.message || "Unable to submit enquiry. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      className="relative overflow-hidden bg-[#0B1739] py-[72px] pb-[64px]"
      aria-labelledby="ai-hero-heading"
    >
      {/* =========================================================
          BACKGROUND GLOW
      ========================================================= */}

      <div
        className="pointer-events-none absolute -right-20 -top-20 h-[500px] w-[500px]"
        style={{
          background:
            "radial-gradient(circle, rgba(37,99,235,.20) 0%, transparent 65%)",
        }}
      />

      <div
        className="pointer-events-none absolute bottom-[-100px] left-[5%] h-[420px] w-[420px]"
        style={{
          background:
            "radial-gradient(circle, rgba(34,211,238,.10) 0%, transparent 65%)",
        }}
      />

      {/* =========================================================
          CONTAINER
      ========================================================= */}

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-16">

          {/* =====================================================
              LEFT SIDE
          ===================================================== */}

          <div>

            {/* =================================================
                BADGE
            ================================================= */}

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-[14px] py-[7px] text-xs font-bold tracking-[0.5px] text-blue-300">
              <span className="inline-block h-[7px] w-[7px] animate-pulse rounded-full bg-cyan-400" />

              Bangalore's AI Training Institute — Est. 2020
            </div>

            {/* =================================================
                HEADING
            ================================================= */}

            <h1
              id="ai-hero-heading"
              className="mb-5 text-[38px] font-black leading-[1.06] tracking-[-1.5px] text-white sm:text-[44px] lg:text-[50px] lg:tracking-[-2px]"
            >
              Companies are hiring for AI. Most CVs don't make it past{" "}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                the first filter.
              </span>
            </h1>

            {/* =================================================
                SUBTITLE
            ================================================= */}

            <p className="mb-7 max-w-[500px] text-base leading-[1.7] text-slate-400">
              5-month live AI and ML course in Bangalore —{" "}
              <strong className="text-white">
                Python for AI, Deep Learning, NLP, Computer Vision and
                Generative AI.
              </strong>{" "}
              Real datasets, six deployed projects, a paid internship, and
              placement support at companies actively hiring AI engineers
              right now.
            </p>

            {/* =================================================
                FORM
            ================================================= */}

            <form
              onSubmit={handleFormSubmit}
              className="mb-6 rounded-xl border border-white/10 bg-white/5 p-5 shadow-[0_15px_40px_rgba(0,0,0,0.20)] backdrop-blur"
            >
              <p className="mb-[14px] text-sm font-semibold text-white">
                Get a free personalised AI learning plan — takes 60 seconds
              </p>

              {/* NAME + EMAIL */}

              <div className="mb-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">

                {/* NAME */}

                <input
                  type="text"
                  name="name"
                  placeholder="Your full name"
                  autoComplete="name"
                  required
                  className="w-full rounded-lg border border-white/10 bg-white/10 px-[14px] py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20"
                />

                {/* EMAIL */}

                <input
                  type="email"
                  name="email"
                  placeholder="Your Gmail address"
                  autoComplete="email"
                  required
                  className="w-full rounded-lg border border-white/10 bg-white/10 px-[14px] py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20"
                />

              </div>

              {/* PHONE */}

              <input
                type="tel"
                name="phone"
                placeholder="Phone number"
                autoComplete="tel"
                required
                pattern="[0-9]{10}"
                className="mb-2.5 w-full rounded-lg border border-white/10 bg-white/10 px-[14px] py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20"
              />

              {/* COURSE */}

              <select
                name="course"
                defaultValue="2"
                required
                className="mb-2.5 w-full rounded-lg border border-white/10 bg-white/10 px-[14px] py-3 text-sm text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20"
              >
                <option value="2" className="text-black">
                  Artificial Intelligence (5 months)
                </option>

                <option value="1" className="text-black">
                  Python Full Stack (6 months)
                </option>

                <option value="3" className="text-black">
                  Data Analytics and Power BI (4 months)
                </option>

                <option value="4" className="text-black">
                  Machine Learning (5 months)
                </option>

                <option value="5" className="text-black">
                  React JS Full Stack (4 months)
                </option>

                <option value="" className="text-black">
                  Not sure — help me decide
                </option>
              </select>

              {/* =================================================
                  SUCCESS
              ================================================= */}

              {success && (
                <div className="mb-2.5 rounded-lg border border-green-400/20 bg-green-500/10 px-4 py-3 text-center">
                  <p className="font-semibold text-green-400">
                    ✓ Enquiry Submitted!
                  </p>

                  <p className="mt-1 text-xs text-green-400">
                    Thanks for your interest! Our team will contact you soon.
                  </p>
                </div>
              )}

              {/* =================================================
                  ERROR
              ================================================= */}

              {error && (
                <div className="mb-2.5 rounded-lg border border-red-400/20 bg-red-500/10 px-4 py-3 text-center text-sm text-red-400">
                  {error}
                </div>
              )}

              {/* =================================================
                  SUBMIT BUTTON
              ================================================= */}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-3.5 text-[15px] font-bold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading
                  ? "Submitting..."
                  : "Get My Free AI Learning Plan →"}
              </button>

              {/* FORM NOTE */}

              <p className="mt-2 text-center text-[11px] text-slate-500">
                <span className="text-green-400">✓</span> No spam. We call
                back within the hour. Free — always.
              </p>
            </form>

            {/* =================================================
                TRUST / STUDENTS
            ================================================= */}

            <div className="flex items-center gap-[14px]">

              <div className="flex">
                {[
                  ["MK", "from-blue-600", "to-cyan-500"],
                  ["AK", "from-blue-600", "to-cyan-400"],
                  ["DR", "from-cyan-600", "to-blue-500"],
                  ["SR", "from-blue-500", "to-cyan-500"],
                ].map(([initials, from, to]) => (
                  <span
                    key={initials}
                    className={`mr-[-10px] flex h-[34px] w-[34px] items-center justify-center rounded-full border-2 border-[#0B1739] bg-gradient-to-br ${from} ${to} text-[11px] font-bold text-white shadow-sm`}
                  >
                    {initials}
                  </span>
                ))}
              </div>

              <p className="text-[13px] leading-[1.5] text-slate-400">
                <strong className="text-white">
                  480+ students
                </strong>{" "}
                placed in AI/ML roles since 2022
                <br />
                Google · Amazon · Mu Sigma · Juspay · Flipkart and 140+ more
              </p>
            </div>
          </div>

          {/* =====================================================
              RIGHT SIDE
          ===================================================== */}

          <div className="relative mt-8 lg:mt-0">

            {/* =================================================
                CODE CARD
            ================================================= */}

            <div className="rounded-xl border border-white/10 bg-slate-800 p-5 shadow-[0_20px_60px_rgba(15,23,42,0.35)]">

              {/* TOP BAR */}

              <div className="mb-[14px] flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-red-400" />
                <span className="h-2 w-2 rounded-full bg-yellow-400" />
                <span className="h-2 w-2 rounded-full bg-green-400" />

                <span className="ml-2 font-mono text-[11px] text-slate-400">
                  sentiment_classifier.py
                </span>
              </div>

              {/* CODE */}

              <div className="mb-[14px] overflow-x-auto rounded-lg bg-slate-950 p-[14px] font-mono text-[11px] leading-[1.8] sm:text-xs">

                <div>
                  <span className="text-pink-400">import</span>{" "}
                  <span className="text-blue-400">tensorflow</span>{" "}
                  <span className="text-pink-400">as</span>{" "}
                  <span className="text-white">tf</span>
                </div>

                <div>
                  <span className="text-pink-400">from</span>{" "}
                  <span className="text-blue-400">tensorflow</span>{" "}
                  <span className="text-pink-400">import</span>{" "}
                  <span className="text-white">keras</span>
                </div>

                <div>&nbsp;</div>

                <div className="text-green-400">
                  # Priya's capstone — AI batch Aug 2025
                </div>

                <div>
                  <span className="text-white">model</span>{" "}
                  <span className="text-blue-400">=</span>{" "}
                  <span className="text-yellow-300">keras</span>
                  <span className="text-white">
                    .Sequential([
                  </span>
                </div>

                <div className="text-white">
                  &nbsp;&nbsp;keras.layers.Embedding(10000, 128),
                </div>

                <div className="text-white">
                  &nbsp;&nbsp;keras.layers.Bidirectional(
                </div>

                <div className="text-white">
                  &nbsp;&nbsp;&nbsp;&nbsp;keras.layers.LSTM(64)),
                </div>

                <div className="text-white">
                  &nbsp;&nbsp;keras.layers.Dense(1, activation=
                  <span className="text-green-400">
                    'sigmoid'
                  </span>
                  )
                </div>

                <div>&nbsp;</div>

                <div className="text-green-400">
                  # Val Accuracy: 96.8% — Approved ✓
                </div>

                <div className="text-green-400">
                  # Placed at Amazon India — 19 days later
                </div>
              </div>

              {/* ACCURACY */}

              <div className="mb-1.5 flex justify-between">
                <span className="text-[11px] text-slate-400">
                  Model accuracy
                </span>

                <span className="text-[11px] font-bold text-cyan-400">
                  96.8%
                </span>
              </div>

              {/* PROGRESS BAR */}

              <div className="mb-2 h-1.5 overflow-hidden rounded bg-white/[0.08]">
                <div
                  className="h-full rounded bg-gradient-to-r from-blue-600 to-cyan-400"
                  style={{ width: "96.8%" }}
                />
              </div>

              {/* STATS */}

              <div className="mt-3 grid grid-cols-3 gap-2">

                <div className="rounded-lg bg-white/[0.06] p-2.5 text-center">
                  <strong className="block text-[15px] font-extrabold text-white">
                    6
                  </strong>

                  <span className="text-[10px] text-slate-400">
                    AI projects
                  </span>
                </div>

                <div className="rounded-lg bg-white/[0.06] p-2.5 text-center">
                  <strong className="block text-[15px] font-extrabold text-white">
                    20
                  </strong>

                  <span className="text-[10px] text-slate-400">
                    weeks live
                  </span>
                </div>

                <div className="rounded-lg bg-white/[0.06] p-2.5 text-center">
                  <strong className="block text-[15px] font-extrabold text-white">
                    ₹14L
                  </strong>

                  <span className="text-[10px] text-slate-400">
                    top package
                  </span>
                </div>

              </div>
            </div>

            {/* =================================================
                FLOATING CARD 1
            ================================================= */}

            <div className="absolute -top-[18px] right-4 hidden items-center gap-2.5 rounded-[10px] bg-white px-3.5 py-2.5 shadow-[0_8px_32px_rgba(0,0,0,.18)] sm:flex">

              <div className="flex h-[30px] w-[30px] items-center justify-center rounded-lg bg-blue-100">
                🤖
              </div>

              <div>
                <strong className="block text-[13px] font-extrabold text-[#0F172A]">
                  Placed at Google India
                </strong>

                <span className="text-[11px] text-slate-500">
                  AI Engineer · ₹12 LPA
                </span>
              </div>
            </div>

            {/* =================================================
                FLOATING CARD 2
            ================================================= */}

            <div className="absolute -bottom-5 -left-4 hidden items-center gap-2.5 rounded-[10px] bg-white px-3.5 py-2.5 shadow-[0_8px_32px_rgba(0,0,0,.18)] sm:flex">

              <div className="flex h-[30px] w-[30px] items-center justify-center rounded-lg bg-blue-50">
                🧠
              </div>

              <div>
                <strong className="block text-[13px] font-extrabold text-[#0F172A]">
                  Model Deployed Live
                </strong>

                <span className="text-[11px] text-slate-500">
                  AWS EC2 · 97.1% accuracy
                </span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}