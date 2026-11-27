"use client";

import { useState } from "react";
import { getApiUrl } from "@/services/api";

export default function CorporateProHero() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // --------------------------------------------------
  // OPEN / CLOSE PROGRAM MODAL
  // --------------------------------------------------

  const openProgramModal = () => {
    setIsModalOpen(true);
  };

  const closeProgramModal = () => {
    setIsModalOpen(false);
  };

  // --------------------------------------------------
  // BACKEND SUBMIT FUNCTION
  // --------------------------------------------------

  const submitProgramEnquiry = async (formData) => {
    const response = await fetch(
      getApiUrl("/api/programs/enquiries/"),
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          background: formData.background,
          program: "corporate_pro",
          preferred_date: formData.preferred_date || null,
          preferred_time: formData.preferred_time || null,
          message: formData.message || "",
        }),
      }
    );

    // Safely handle JSON / HTML responses
    const contentType = response.headers.get("content-type") || "";

    let data;

    if (contentType.includes("application/json")) {
      data = await response.json();
    } else {
      const text = await response.text();

      throw new Error(
        `Server returned an unexpected response (${response.status}). ${text.substring(
          0,
          200
        )}`
      );
    }

    console.log("Status:", response.status);
    console.log("Backend response:", data);

    if (!response.ok) {
      let errorMessage = "Unable to submit enquiry.";

      if (data.detail) {
        errorMessage = data.detail;
      } else if (data.message) {
        errorMessage = data.message;
      } else if (typeof data === "object") {
        errorMessage = Object.entries(data)
          .map(([field, errors]) => {
            const errorText = Array.isArray(errors)
              ? errors.join(", ")
              : String(errors);

            return `${field}: ${errorText}`;
          })
          .join(" | ");
      }

      throw new Error(errorMessage);
    }

    return data;
  };

  // --------------------------------------------------
  // HERO FORM SUBMIT
  // --------------------------------------------------

  const handleHeroSubmit = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;

    const formData = {
      name: form.full_name.value,
      email: form.email.value,
      phone: form.phone.value,
      background: form.degree.value,
      program: "corporate_pro",
      preferred_date: "",
      preferred_time: "",
      message: "",
    };

    const submitButton = form.querySelector('button[type="submit"]');

    try {
      submitButton.disabled = true;
      submitButton.textContent = "Submitting...";

      await submitProgramEnquiry(formData);

      alert(
        "Thank you! Your Corporate Pro counselling request has been submitted successfully."
      );

      form.reset();
    } catch (error) {
      console.error("Corporate Pro enquiry error:", error);

      alert(
        error.message ||
          "Unable to submit your enquiry. Please try again."
      );
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = "Request Free Counselling →";
    }
  };

  // --------------------------------------------------
  // POPUP FORM
  // --------------------------------------------------

  const ProgramEnquiryModal = () => {
    const [formData, setFormData] = useState({
      name: "",
      email: "",
      phone: "",
      background: "",
      preferred_date: "",
      preferred_time: "",
      message: "",
    });

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value,
      });
    };

    const handleSubmit = async (e) => {
      e.preventDefault();

      setLoading(true);
      setSuccess(false);
      setError("");

      try {
        await submitProgramEnquiry({
          ...formData,
          program: "corporate_pro",
        });

        setSuccess(true);

        setFormData({
          name: "",
          email: "",
          phone: "",
          background: "",
          preferred_date: "",
          preferred_time: "",
          message: "",
        });
      } catch (err) {
        console.error("Program enquiry error:", err);

        setError(
          err.message ||
            "Unable to submit your enquiry. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    if (!isModalOpen) {
      return null;
    }

    return (
      <div
        className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/70 px-4 py-6"
        onClick={closeProgramModal}
      >
        <div
          className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
          onClick={(e) => e.stopPropagation()}
        >
          {/* CLOSE BUTTON */}
          <button
            type="button"
            onClick={closeProgramModal}
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-2xl text-slate-600 transition hover:bg-slate-200 hover:text-slate-900"
            aria-label="Close"
          >
            ×
          </button>

          {/* HEADER */}
          <div className="pr-10">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-100 px-3 py-2 text-xs font-bold text-amber-800">
              <span className="h-2 w-2 animate-pulse rounded-full bg-amber-500" />
              Corporate Pro — August 2026
            </div>

            <h2 className="mb-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              Apply for Corporate Pro
            </h2>

            <p className="mb-6 text-sm leading-6 text-slate-500">
              Fill in your details and our team will contact you for a
              free counselling session.
            </p>
          </div>

          {/* FORM */}
          <form onSubmit={handleSubmit} className="space-y-4">

            {/* NAME */}
            <div>
              <label
                htmlFor="corporate-modal-name"
                className="mb-1 block text-sm font-semibold text-slate-900"
              >
                Full Name <span className="text-red-500">*</span>
              </label>

              <input
                id="corporate-modal-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your full name"
                required
                autoComplete="name"
                className="w-full rounded-lg border border-slate-300 bg-[#FAFBFF] px-4 py-3 text-sm outline-none transition focus:border-amber-500 focus:bg-white"
              />
            </div>

            {/* EMAIL */}
            <div>
              <label
                htmlFor="corporate-modal-email"
                className="mb-1 block text-sm font-semibold text-slate-900"
              >
                Email Address <span className="text-red-500">*</span>
              </label>

              <input
                id="corporate-modal-email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                required
                autoComplete="email"
                className="w-full rounded-lg border border-slate-300 bg-[#FAFBFF] px-4 py-3 text-sm outline-none transition focus:border-amber-500 focus:bg-white"
              />
            </div>

            {/* PHONE */}
            <div>
              <label
                htmlFor="corporate-modal-phone"
                className="mb-1 block text-sm font-semibold text-slate-900"
              >
                Phone Number <span className="text-red-500">*</span>
              </label>

              <input
                id="corporate-modal-phone"
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                required
                autoComplete="tel"
                className="w-full rounded-lg border border-slate-300 bg-[#FAFBFF] px-4 py-3 text-sm outline-none transition focus:border-amber-500 focus:bg-white"
              />
            </div>

            {/* PROGRAM */}
            <div>
              <label
                htmlFor="corporate-modal-program"
                className="mb-1 block text-sm font-semibold text-slate-900"
              >
                Selected Program
              </label>

              <select
                id="corporate-modal-program"
                value="corporate_pro"
                disabled
                className="w-full rounded-lg border border-slate-300 bg-slate-100 px-4 py-3 text-sm text-slate-700 outline-none"
              >
                <option value="corporate_pro">
                  Corporate Pro
                </option>
              </select>
            </div>

            {/* BACKGROUND */}
            <div>
              <label
                htmlFor="corporate-modal-background"
                className="mb-1 block text-sm font-semibold text-slate-900"
              >
                Your Degree / Branch{" "}
                <span className="text-red-500">*</span>
              </label>

              <select
                id="corporate-modal-background"
                name="background"
                value={formData.background}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-300 bg-[#FAFBFF] px-4 py-3 text-sm outline-none transition focus:border-amber-500 focus:bg-white"
              >
                <option value="">
                  Select your background
                </option>

                <option value="btech_cs_it">
                  B.Tech / B.E. — CS / IT
                </option>

                <option value="btech_other">
                  B.Tech / B.E. — Other Branch
                </option>

                <option value="bca">
                  BCA
                </option>

                <option value="bsc">
                  B.Sc (Math / Physics / Stats)
                </option>

                <option value="bba_bcom_arts">
                  BBA / B.Com / Arts
                </option>

                <option value="other_degree">
                  Other Degree
                </option>
              </select>
            </div>

            {/* PREFERRED DATE */}
            <div>
              <label
                htmlFor="corporate-modal-date"
                className="mb-1 block text-sm font-semibold text-slate-900"
              >
                Preferred Date
              </label>

              <input
                id="corporate-modal-date"
                type="date"
                name="preferred_date"
                value={formData.preferred_date}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 bg-[#FAFBFF] px-4 py-3 text-sm outline-none transition focus:border-amber-500 focus:bg-white"
              />
            </div>

            {/* PREFERRED TIME */}
            <div>
              <label
                htmlFor="corporate-modal-time"
                className="mb-1 block text-sm font-semibold text-slate-900"
              >
                Preferred Time
              </label>

              <input
                id="corporate-modal-time"
                type="time"
                name="preferred_time"
                value={formData.preferred_time}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 bg-[#FAFBFF] px-4 py-3 text-sm outline-none transition focus:border-amber-500 focus:bg-white"
              />
            </div>

            {/* MESSAGE */}
            <div>
              <label
                htmlFor="corporate-modal-message"
                className="mb-1 block text-sm font-semibold text-slate-900"
              >
                Message
              </label>

              <textarea
                id="corporate-modal-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={3}
                placeholder="Tell us anything you'd like us to know..."
                className="w-full resize-none rounded-lg border border-slate-300 bg-[#FAFBFF] px-4 py-3 text-sm outline-none transition focus:border-amber-500 focus:bg-white"
              />
            </div>

            {/* ERROR */}
            {error && (
              <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {error}
              </div>
            )}

            {/* SUCCESS */}
            {success && (
              <div className="rounded-lg bg-green-50 p-3 text-center text-sm font-medium text-green-600">
                Thank you! Your Corporate Pro application has been
                submitted successfully.
              </div>
            )}

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-amber-500 px-4 py-3 font-bold text-white transition hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "Submitting..."
                : "Request Free Counselling →"}
            </button>

            <p className="text-center text-xs text-slate-500">
              🔒 Your details are private. No spam, ever.
            </p>
          </form>
        </div>
      </div>
    );
  };

  // --------------------------------------------------
  // MAIN HERO
  // --------------------------------------------------

  return (
    <>
      <header
        id="enroll"
        aria-labelledby="hero-h1"
        className="relative overflow-hidden bg-[#0F172A] py-20 sm:py-24 lg:py-24"
      >

        {/* BACKGROUND GLOW */}
        <div
          className="pointer-events-none absolute -right-36 -top-36 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.1)_0%,transparent_70%)]"
          aria-hidden="true"
        />

        <div
          className="pointer-events-none absolute -bottom-20 -left-20 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.08)_0%,transparent_70%)]"
          aria-hidden="true"
        />

        {/* MAIN CONTAINER */}
        <div className="mx-auto w-full max-w-[1200px] px-6">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_390px] lg:gap-14">

            {/* ================================================= */}
            {/* LEFT CONTENT */}
            {/* ================================================= */}

            <div className="hero-copy">

              {/* BADGE */}
              <div
                className="mb-[22px] inline-flex items-center gap-[7px] rounded-full border border-amber-400/35 bg-amber-500/[0.12] px-[13px] py-[5px] text-xs font-bold uppercase tracking-[0.06em] text-amber-200"
                role="note"
              >
                <span aria-hidden="true">⚡</span>
                Corporate Pro — Fast Track — August 2026
              </div>

              {/* HEADING */}
              <h1
                id="hero-h1"
                className="mb-[18px] text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-[52px]"
              >
                From Graduate to Hired —
                <br />
                The{" "}
                <em className="not-italic text-amber-300">
                  Fast-Track Path
                </em>{" "}
                Into IT
              </h1>

              {/* DESCRIPTION */}
              <p className="mb-7 max-w-[540px] text-[1.05rem] leading-[1.8] text-white/60">
                You've finished your degree. Now the real challenge starts —
                how do you get an IT job without IT experience? Corporate Pro
                answers that directly. An intensive Python training program, a
                real industry internship, and a placement team that connects
                you to hiring companies by name. Not by application. By
                introduction.
              </p>

              {/* PILLS */}
              <div
                className="mb-8 flex flex-wrap gap-[9px]"
                role="list"
                aria-label="Program highlights"
              >
                <span
                  className="flex items-center gap-[7px] rounded-full border border-white/10 bg-white/[0.06] px-[13px] py-[7px] text-[0.82rem] font-medium text-white/80"
                  role="listitem"
                >
                  <span className="h-[7px] w-[7px] shrink-0 rounded-full bg-amber-500" />
                  Fast-Track Intensive Training
                </span>

                <span
                  className="flex items-center gap-[7px] rounded-full border border-white/10 bg-white/[0.06] px-[13px] py-[7px] text-[0.82rem] font-medium text-white/80"
                  role="listitem"
                >
                  <span className="h-[7px] w-[7px] shrink-0 rounded-full bg-green-500" />
                  Real Industry Internship
                </span>

                <span
                  className="flex items-center gap-[7px] rounded-full border border-white/10 bg-white/[0.06] px-[13px] py-[7px] text-[0.82rem] font-medium text-white/80"
                  role="listitem"
                >
                  <span className="h-[7px] w-[7px] shrink-0 rounded-full bg-blue-400" />
                  Direct Corporate Placement
                </span>

                <span
                  className="flex items-center gap-[7px] rounded-full border border-white/10 bg-white/[0.06] px-[13px] py-[7px] text-[0.82rem] font-medium text-white/80"
                  role="listitem"
                >
                  <span className="h-[7px] w-[7px] shrink-0 rounded-full bg-amber-500" />
                  Any Branch or Degree Welcome
                </span>
              </div>

              {/* CTA BUTTONS */}
              <div className="flex flex-wrap gap-3">

                {/* APPLY → POPUP */}
                <button
                  type="button"
                  onClick={openProgramModal}
                  className="inline-flex items-center gap-[7px] rounded-full bg-amber-500 px-[26px] py-[13px] text-[0.95rem] font-bold text-white shadow-[0_8px_30px_rgba(245,158,11,0.25)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(245,158,11,0.35)]"
                >
                  Apply for Corporate Pro →
                </button>

                {/* WHATSAPP */}
                <a
                  href="https://wa.me/919741982589?text=Hi%20Mind2i%2C%20I%27d%20like%20to%20know%20more%20about%20Corporate%20Pro"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat on WhatsApp"
                  className="inline-flex items-center gap-[7px] rounded-full bg-[#25D366] px-[22px] py-3 text-[0.9rem] font-semibold text-white no-underline transition duration-200 hover:-translate-y-px hover:bg-[#128C7E]"
                >
                  <span aria-hidden="true">💬</span>
                  Talk to a Counsellor
                </a>
              </div>

              {/* SOCIAL PROOF */}
              <div
                className="mt-7 flex flex-wrap items-center gap-[14px]"
                aria-label="Program statistics"
              >
                <span
                  className="tracking-[2px] text-[0.95rem] text-amber-500"
                  aria-label="4.8 out of 5 stars"
                >
                  ★★★★★
                </span>

                <span className="text-[0.88rem] font-semibold text-white/75">
                  4.8 / 5
                </span>

                <span className="text-white/20">|</span>

                <span className="text-xs text-white/50">
                  15,234 verified reviews
                </span>

                <span className="text-white/20">|</span>

                <span className="text-xs text-white/50">
                  10,000+ learners enrolled
                </span>
              </div>
            </div>

            {/* ================================================= */}
            {/* RIGHT SIDE FORM */}
            {/* ================================================= */}

            <div
              id="enroll-form"
              role="complementary"
              aria-label="Corporate Pro counselling form"
              className="relative rounded-[20px] bg-white p-6 shadow-[0_20px_60px_rgba(0,0,0,0.28)] sm:p-[30px] lg:sticky lg:top-[86px]"
            >

              {/* URGENCY */}
              <div className="mb-[18px] flex items-center gap-2 rounded-lg border border-amber-300 bg-amber-100 px-3 py-2 text-[0.78rem] font-bold text-amber-800">
                <span className="h-[7px] w-[7px] shrink-0 animate-pulse rounded-full bg-amber-500" />
                Fast Track Batch: August 2026 — Limited Seats
              </div>

              {/* HEADING */}
              <h3 className="mb-[5px] text-[1.15rem] font-bold text-slate-900">
                Get a Free Counselling Session
              </h3>

              <p className="mb-[18px] text-[0.82rem] text-slate-500">
                Fill in your details and our team will get back to you.
              </p>

              {/* HERO FORM */}
              <form
                onSubmit={handleHeroSubmit}
                aria-label="Corporate Pro enrollment form"
              >

                {/* FULL NAME */}
                <div className="mb-[13px]">
                  <label
                    htmlFor="corporate-hero-name"
                    className="mb-[5px] block text-[0.78rem] font-semibold text-slate-900"
                  >
                    Full Name{" "}
                    <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="text"
                    id="corporate-hero-name"
                    name="full_name"
                    placeholder="Your full name"
                    required
                    autoComplete="name"
                    className="w-full rounded-lg border-[1.5px] border-slate-200 bg-[#FAFBFF] px-[13px] py-2.5 text-[0.88rem] text-slate-900 outline-none transition focus:border-amber-500 focus:bg-white"
                  />
                </div>

                {/* EMAIL */}
                <div className="mb-[13px]">
                  <label
                    htmlFor="corporate-hero-email"
                    className="mb-[5px] block text-[0.78rem] font-semibold text-slate-900"
                  >
                    Email Address{" "}
                    <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="email"
                    id="corporate-hero-email"
                    name="email"
                    placeholder="your@email.com"
                    required
                    autoComplete="email"
                    className="w-full rounded-lg border-[1.5px] border-slate-200 bg-[#FAFBFF] px-[13px] py-2.5 text-[0.88rem] text-slate-900 outline-none transition focus:border-amber-500 focus:bg-white"
                  />
                </div>

                {/* PHONE */}
                <div className="mb-[13px]">
                  <label
                    htmlFor="corporate-hero-phone"
                    className="mb-[5px] block text-[0.78rem] font-semibold text-slate-900"
                  >
                    Phone Number{" "}
                    <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="tel"
                    id="corporate-hero-phone"
                    name="phone"
                    placeholder="+91 98765 43210"
                    required
                    autoComplete="tel"
                    className="w-full rounded-lg border-[1.5px] border-slate-200 bg-[#FAFBFF] px-[13px] py-2.5 text-[0.88rem] text-slate-900 outline-none transition focus:border-amber-500 focus:bg-white"
                  />
                </div>

                {/* PROGRAM */}
                <div className="mb-[13px]">
                  <label
                    htmlFor="corporate-hero-program"
                    className="mb-[5px] block text-[0.78rem] font-semibold text-slate-900"
                  >
                    Selected Program
                  </label>

                  <select
                    id="corporate-hero-program"
                    value="corporate_pro"
                    disabled
                    className="w-full rounded-lg border-[1.5px] border-slate-200 bg-slate-100 px-[13px] py-2.5 text-[0.88rem] text-slate-700 outline-none"
                  >
                    <option value="corporate_pro">
                      Corporate Pro
                    </option>
                  </select>
                </div>

                {/* DEGREE */}
                <div className="mb-[13px]">
                  <label
                    htmlFor="corporate-hero-degree"
                    className="mb-[5px] block text-[0.78rem] font-semibold text-slate-900"
                  >
                    Your Degree / Branch{" "}
                    <span className="text-red-500">*</span>
                  </label>

                  <select
                    id="corporate-hero-degree"
                    name="degree"
                    required
                    className="w-full rounded-lg border-[1.5px] border-slate-200 bg-[#FAFBFF] px-[13px] py-2.5 text-[0.88rem] text-slate-900 outline-none transition focus:border-amber-500 focus:bg-white"
                  >
                    <option value="">
                      Select your background
                    </option>

                    <option value="btech_cs_it">
                      B.Tech / B.E. — CS / IT
                    </option>

                    <option value="btech_other">
                      B.Tech / B.E. — Other Branch
                    </option>

                    <option value="bca">
                      BCA
                    </option>

                    <option value="bsc">
                      B.Sc (Math / Physics / Stats)
                    </option>

                    <option value="bba_bcom_arts">
                      BBA / B.Com / Arts
                    </option>

                    <option value="other_degree">
                      Other Degree
                    </option>
                  </select>
                </div>

                {/* SUBMIT */}
                <button
                  type="submit"
                  className="mt-[3px] w-full rounded-lg border-0 bg-amber-500 px-3 py-3 text-[0.95rem] font-bold text-white transition duration-200 hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Request Free Counselling →
                </button>
              </form>

              {/* PRIVACY */}
              <p className="mt-[9px] text-center text-[0.72rem] text-slate-500">
                🔒 Your details are private. No spam, ever.
              </p>
            </div>
          </div>
        </div>

        {/* BLINK ANIMATION */}
        <style jsx>{`
          @keyframes blink {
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

      {/* ===================================================== */}
      {/* CORPORATE PRO PROGRAM POPUP */}
      {/* ===================================================== */}

      <ProgramEnquiryModal />
    </>
  );
}