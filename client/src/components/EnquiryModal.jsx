"use client";

import { useState } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { getApiUrl } from "@/services/api";

export default function EnquiryModal({
  isOpen,
  onClose,
  enquiryType,
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    preferred_date: "",
    preferred_time: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  // Don't render the modal when it is closed
  if (!isOpen) return null;

  // Handle normal inputs
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Submit enquiry
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      const response = await fetch(
        getApiUrl("/api/courses/enquiries/"),
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...formData,
            course: Number(formData.course),
            enquiry_type: enquiryType,
          }),
        }
      );

      /*
       * Safely handle the response.
       *
       * Django should normally return JSON.
       * If an HTML error page is returned instead,
       * we won't get:
       * Unexpected token '<'
       */
      const contentType = response.headers.get("content-type");

      let data;

      if (contentType && contentType.includes("application/json")) {
        data = await response.json();
      } else {
        data = await response.text();
      }

      console.log("Status:", response.status);
      console.log("Backend response:", data);

      // Handle API errors
      if (!response.ok) {
        let errorMessage = "Something went wrong. Please try again.";

        if (typeof data === "object") {
          errorMessage =
            data.detail ||
            data.message ||
            data.course?.[0] ||
            data.enquiry_type?.[0] ||
            data.non_field_errors?.[0] ||
            JSON.stringify(data);
        }
        

        throw new Error(errorMessage);
      }

      // Successful submission
      setSuccess(true);

      // Clear form
      setFormData({
        name: "",
        email: "",
        phone: "",
        course: "",
        preferred_date: "",
        preferred_time: "",
        message: "",
      });
    } catch (err) {
      console.error("Form submission error:", err);

      setError(
        err.message || "Unable to submit enquiry. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 px-4 py-6"
      onClick={onClose}
    >
      {/* POPUP BOX */}
      <div
        className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* CLOSE BUTTON */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-2xl text-slate-600 transition hover:bg-slate-200 hover:text-slate-900"
          aria-label="Close"
        >
          ×
        </button>

        {/* TITLE */}
        <div className="pr-10">
          <h2 className="mb-2 text-3xl font-bold text-slate-900">
            {enquiryType === "demo"
              ? "Book a Free Demo"
              : "Talk to a Counsellor"}
          </h2>

          <p className="mb-8 text-slate-500">
            Fill in your details and our team will get back to you.
          </p>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* NAME */}
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
          />

          {/* EMAIL */}
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
          />

          {/* PHONE */}
          <PhoneInput
            country="in"
            value={formData.phone}
            onChange={(phone) =>
              setFormData({
                ...formData,
                phone: phone,
              })
            }
            inputProps={{
              name: "phone",
              required: true,
            }}
            containerClass="w-full"
            inputClass="!w-full !h-[48px] !rounded-lg !border-slate-300 !pl-[48px] !text-base !text-slate-900"
            buttonClass="!rounded-l-lg !border-slate-300 !bg-white"
          />

          {/* COURSE */}
          <select
            name="course"
            value={formData.course}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
          >
            <option value="">Select Course</option>

            <option value="1">
              Python Full Stack
            </option>

            <option value="2">
              Artificial Intelligence
            </option>

            <option value="3">
              Data Analytics & Power BI
            </option>

            <option value="4">
              Machine Learning
            </option>

            <option value="5">
              React JS Full Stack
            </option>
          </select>

          {/* DATE */}
          <input
            type="date"
            name="preferred_date"
            value={formData.preferred_date}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
          />

          {/* TIME */}
          <input
            type="time"
            name="preferred_time"
            value={formData.preferred_time}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
          />

          {/* MESSAGE */}
          <textarea
            name="message"
            placeholder="Message"
            rows={4}
            value={formData.message}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
          />

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Submitting..." : "Submit"}
          </button>

          {/* SUCCESS MESSAGE */}
          {success && (
            <div className="rounded-lg bg-green-50 p-4 text-center text-green-700">
              <p className="font-semibold">
                Thank you!
              </p>

              <p className="mt-1 text-sm">
                Your enquiry has been submitted successfully.
                A confirmation email has been sent to your email address.
              </p>
            </div>
          )}

          {/* ERROR MESSAGE */}
          {error && (
            <div className="rounded-lg bg-red-50 p-4 text-center text-red-600">
              {error}
            </div>
          )}
        </form>
      </div>
    </div>
  );
}