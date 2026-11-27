"use client";

import { useState } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { getApiUrl } from "@/services/api";

export default function ProgramEnquiryModal({
  isOpen,
  onClose,
  selectedProgram = "",
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    background: "",
    program: selectedProgram,
    preferred_date: "",
    preferred_time: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handlePhoneChange = (phone) => {
    setFormData((prev) => ({
      ...prev,
      phone,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSuccess(false);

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
            "Something went wrong"
        );
      }

      setSuccess(true);

      setFormData({
        name: "",
        email: "",
        phone: "",
        background: "",
        program: "",
        preferred_date: "",
        preferred_time: "",
        message: "",
      });
    } catch (err) {
      console.error("Program enquiry error:", err);
      setError(err.message || "Failed to submit enquiry.");
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    if (!loading) {
      setError("");
      setSuccess(false);
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 px-4 py-6"
      onClick={handleClose}
    >
      {/* MODAL */}
      <div
        className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* CLOSE BUTTON */}
        <button
          type="button"
          onClick={handleClose}
          disabled={loading}
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-2xl text-slate-600 transition hover:bg-slate-200 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-50"
          aria-label="Close"
        >
          ×
        </button>

        {/* TITLE */}
        <div className="pr-10">
          <h2 className="mb-2 text-3xl font-bold text-slate-900">
            Apply for a Program
          </h2>

          <p className="mb-8 text-slate-500">
            Fill in your details and our team will get back to you.
          </p>
        </div>

        {/* SUCCESS MESSAGE */}
        {success ? (
          <div className="rounded-xl bg-green-50 p-6 text-center">
            <div className="mb-3 text-4xl">✓</div>

            <h3 className="mb-2 text-xl font-bold text-green-700">
              Application Submitted!
            </h3>

            <p className="mb-5 text-green-600">
              Thank you for your interest. Our team will contact you soon.
            </p>

            <button
              type="button"
              onClick={handleClose}
              className="rounded-lg bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
            >
              Close
            </button>
          </div>
        ) : (
          /* FORM */
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* NAME */}
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-blue-500"
            />

            {/* EMAIL */}
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-blue-500"
            />

            {/* PHONE */}
            <PhoneInput
              country="in"
              value={formData.phone}
              onChange={handlePhoneChange}
              inputProps={{
                name: "phone",
                required: true,
              }}
              containerClass="w-full"
              inputClass="!w-full !h-[48px] !rounded-lg !border-slate-300 !pl-[48px] !text-base !text-slate-900"
              buttonClass="!rounded-l-lg !border-slate-300 !bg-white"
            />

            {/* BACKGROUND */}
            <select
              name="background"
              value={formData.background}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-blue-500"
            >
              <option value="">Select Your Background</option>

              <option value="student">Student</option>

              <option value="working_professional">
                Working Professional
              </option>

              <option value="graduate">Graduate</option>

              <option value="career_switcher">
                Career Switcher
              </option>

              <option value="other">Other</option>
            </select>

            {/* PROGRAM */}
            <select
              name="program"
              value={formData.program}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-blue-500"
            >
              <option value="">Select Program</option>

              <option value="student_pro">
                Student Pro
              </option>

              <option value="corporate_pro">
                Corporate Pro
              </option>

              <option value="industry_pro">
                Industry Pro
              </option>
            </select>

            {/* DATE */}
            <input
              type="date"
              name="preferred_date"
              value={formData.preferred_date}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-blue-500"
            />

            {/* TIME */}
            <input
              type="time"
              name="preferred_time"
              value={formData.preferred_time}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-blue-500"
            />

            {/* MESSAGE */}
            <textarea
              name="message"
              placeholder="Message"
              rows={4}
              value={formData.message}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-blue-500"
            />

            {/* ERROR */}
            {error && (
              <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            )}

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Submitting..." : "Submit Application"}
            </button>

            <p className="text-center text-xs text-slate-400">
              Your information is safe with us. Our team will contact you
              regarding the selected program.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}