"use client";

import Link from "next/link";
import { useState } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { getApiUrl } from "@/services/api";

export default function Hero() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    course: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Remove messages when user starts editing again
    setSubmitted(false);
    setError("");
  };

  // Submit enquiry
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setSubmitted(false);
    setError("");

    try {
      const response = await fetch(
        getApiUrl("/api/courses/enquiries/"),
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            course: formData.course,
            enquiry_type: "demo",
          }),
        }
      );

      const data = await response.json();

      console.log("API Response:", data);

      if (!response.ok) {
        console.error("API Error:", data);

        throw new Error(
          data?.detail ||
            data?.course?.[0] ||
            data?.non_field_errors?.[0] ||
            "Failed to submit enquiry"
        );
      }

      // Success
      setSubmitted(true);

      // Clear form
      setFormData({
        name: "",
        phone: "",
        email: "",
        course: "",
      });
    } catch (err) {
      console.error("Enquiry submission error:", err);

      setError(
        err.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#0B1739] px-[5%] pt-16 pb-2 lg:pt-20 lg:pb-2">

      {/* Background Effects */}
      <div className="absolute -right-24 -top-24 h-[600px] w-[600px] rounded-full bg-blue-600/20 blur-3xl"></div>

      <div className="absolute bottom-[-120px] left-[15%] h-[400px] w-[400px] rounded-full bg-cyan-400/10 blur-3xl"></div>

      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.2fr_420px]">

        {/* =========================================================
            LEFT SIDE
        ========================================================== */}

        <div className="relative lg:-translate-y-[50px]">

          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-xs font-semibold tracking-wide text-blue-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400"></span>

            #1 EdTech Platform in Bangalore · Since 2020
          </div>


          {/* Heading */}
          <h1 className="mb-3 text-4xl font-extrabold leading-tight tracking-tight text-white md:text-5xl lg:text-5xl">

            Best Python Course with{" "}

            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Internship &
            </span>{" "}

            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Placement
            </span>{" "}

            in Bangalore

          </h1>


          {/* Subtitle */}
          <p className="mb-6 max-w-xl text-base leading-8 text-slate-400">

            Live classes, 25+ real projects, a paid internship — and 95% of our
            students land jobs at companies like TCS, IBM, Infosys within 3
            months of completing.

          </p>


          {/* Urgency */}
          <div className="mb-4 inline-flex items-center gap-3 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2">

            <span className="h-2 w-2 animate-pulse rounded-full bg-red-500"></span>

            <span className="text-sm font-semibold text-red-300">
              🔥 Python Full Stack batch starts November 20 · Only 5 seats remaining
            </span>

          </div>


          {/* =========================================================
              ENQUIRY FORM
          ========================================================== */}

          <div className="mb-6 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">

            <h3 className="mb-4 text-sm font-semibold tracking-wide text-white">
              Book your FREE Demo Class — no commitment needed
            </h3>


            <form
              onSubmit={handleSubmit}
              className="space-y-2"
            >

              {/* NAME + PHONE */}
              <div className="grid gap-3 md:grid-cols-2">

                {/* NAME */}
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  required
                  className="rounded-lg border border-white/10 bg-white/10 px-4 py-2.5 text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                />


                {/* PHONE */}
              
                <PhoneInput
  country="in"
  value={formData.phone}
  onChange={(phone) =>
    setFormData({
      ...formData,
      phone,
    })
  }
  inputProps={{
    name: "phone",
    required: true,
  }}
  containerClass="!w-full"
  inputClass="!w-full !h-[42px] !rounded-lg !bg-white/10 !border !border-white/10 !text-white !pl-[58px]"
  buttonClass="!h-[42px] !w-[50px] !bg-white/10 !border !border-white/10 !rounded-l-lg hover:!bg-white/20"
  dropdownClass="!bg-white !text-black"
  countryCodeEditable={false}
/>

              </div>


              {/* EMAIL */}
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email address"
                required
                className="w-full rounded-lg border border-white/10 bg-white/10 px-4 py-2.5 text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
              />


              {/* COURSE */}
              <select
                name="course"
                value={formData.course}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-white/10 bg-white/10 px-4 py-2.5 text-white focus:border-blue-500 focus:outline-none"
              >

                <option value="" className="text-black">
                  Select a course you're interested in
                </option>


                {/* ID 1 */}
                <option value="1" className="text-black">
                  Python Full Stack
                </option>


                {/* ID 2 */}
                <option value="2" className="text-black">
                  Artificial Intelligence
                </option>


                {/* ID 3 */}
                <option value="3" className="text-black">
                  Data Analytics & Power BI
                </option>


                {/* ID 4 */}
                <option value="4" className="text-black">
                  Machine Learning
                </option>


                {/* ID 5 */}
                <option value="5" className="text-black">
                  React JS Full Stack
                </option>

              </select>


              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 font-bold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
              >

                {loading
                  ? "Submitting..."
                  : "Book Free Demo Class — It's Free →"}

              </button>


              {/* Privacy text */}
              <p className="text-center text-xs text-slate-500">
                🔒 No spam. We'll call within 30 minutes. Free, no obligation.
              </p>


              {/* SUCCESS MESSAGE */}
              {submitted && (
                <p className="pt-2 text-center text-sm font-semibold text-green-400">
                  ✅ Thank you! Your enquiry has been submitted successfully.
                </p>
              )}


              {/* ERROR MESSAGE */}
              {error && (
                <p className="pt-2 text-center text-sm font-semibold text-red-400">
                  ❌ {error}
                </p>
              )}

            </form>

          </div>


          {/* =========================================================
              EXTRA BUTTONS
          ========================================================== */}

          <div className="flex flex-wrap gap-3">

            <Link
              href="https://wa.me/919606561789"
              target="_blank"
              className="flex items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 font-semibold text-white transition hover:bg-[#1fb958]"
            >
              💬 Chat on WhatsApp
            </Link>


            <button
              type="button"
              className="rounded-xl border border-white/20 bg-white/10 px-6 py-3 font-semibold text-white transition hover:bg-white/20"
            >
              Download Brochure
            </button>

          </div>


          {/* =========================================================
              TRUST
          ========================================================== */}

          <div className="mt-8 flex items-center gap-4 border-t border-white/10 pt-6">

            <div className="flex -space-x-2">

              {["AK", "SR", "VM", "NR"].map((item) => (

                <div
                  key={item}
                  className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-slate-900 bg-gradient-to-r from-blue-600 to-cyan-500 text-xs font-bold text-white"
                >
                  {item}
                </div>

              ))}

            </div>


            <p className="text-sm text-slate-400">

              <span className="font-bold text-white">
                2,000+ Students
              </span>{" "}

              trained since 2020 · avg package{" "}

              <span className="font-bold text-white">
                6.8 LPA
              </span>

            </p>

          </div>

        </div>


        {/* =========================================================
            RIGHT SIDE
        ========================================================== */}

        <div className="relative lg:-translate-y-[140px]">

          {/* Dashboard */}
          <div className="rounded-2xl border border-white/10 bg-slate-800 p-6 shadow-2xl">

            {/* Header */}
            <div className="mb-5 flex items-center gap-2">

              <div className="h-3 w-3 rounded-full bg-red-400"></div>

              <div className="h-3 w-3 rounded-full bg-yellow-400"></div>

              <div className="h-3 w-3 rounded-full bg-green-400"></div>

              <span className="ml-2 text-xs text-slate-400">
                student_project.py
              </span>

            </div>


            {/* Code */}
            <div className="rounded-xl bg-slate-950 p-5 font-mono text-[13px] leading-7">

              <p>
                <span className="text-pink-400">import</span>{" "}
                <span className="text-blue-400">pandas</span>{" "}
                <span className="text-pink-400">as</span>{" "}
                <span className="text-white">pd</span>
              </p>


              <p>
                <span className="text-pink-400">from</span>{" "}
                <span className="text-blue-400">
                  sklearn.model_selection
                </span>{" "}
                <span className="text-pink-400">import</span>{" "}
                <span className="text-white">
                  train_test_split
                </span>
              </p>


              <br />


              <p className="text-green-400">
                # Load and prepare dataset
              </p>


              <p>
                <span className="text-white">df</span>{" "}
                <span className="text-blue-400">=</span>{" "}
                <span className="text-yellow-300">
                  pd.read_csv
                </span>

                <span className="text-white">(</span>

                <span className="text-green-400">
                  'jobs_data.csv'
                </span>

                <span className="text-white">)</span>
              </p>


              <p>
                <span className="text-white">
                  X_train, X_test
                </span>{" "}

                <span className="text-blue-400">=</span>{" "}

                <span className="text-yellow-300">
                  train_test_split
                </span>

                <span className="text-white">(df)</span>
              </p>


              <br />


              <p className="text-green-400">
                # Train AI salary predictor ✓
              </p>


              <p>
                <span className="text-white">
                  accuracy
                </span>{" "}

                <span className="text-blue-400">=</span>{" "}

                <span className="text-yellow-300">
                  model.score
                </span>

                <span className="text-white">
                  (X_test)
                </span>{" "}

                <span className="text-green-400">
                  # 94.7%
                </span>
              </p>

            </div>


            {/* Progress */}
            <div className="mt-6">

              <div className="mb-2 flex justify-between text-xs">

                <span className="text-slate-400">
                  Project Progress
                </span>

                <span className="font-semibold text-cyan-400">
                  78%
                </span>

              </div>


              <div className="h-2 overflow-hidden rounded-full bg-slate-700">

                <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-blue-600 to-cyan-400"></div>

              </div>

            </div>

          </div>


          {/* Floating Badge 1 */}
          <div className="absolute -top-4 right-4 flex animate-bounce items-center gap-3 rounded-xl bg-white p-3 shadow-xl">

            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">
              🎯
            </div>

            <div>

              <p className="text-xs text-slate-500">
                Placement Rate
              </p>

              <p className="text-lg font-extrabold text-blue-600">
                95%
              </p>

            </div>

          </div>


          {/* Floating Badge 2 */}
          <div className="absolute bottom-8 -left-6 flex animate-bounce items-center gap-3 rounded-xl bg-white p-3 shadow-xl [animation-delay:1.5s]">

            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100">
              💼
            </div>

            <div>

              <p className="text-xs text-slate-500">
                Highest Package
              </p>

              <p className="text-lg font-extrabold text-green-600">
                10 LPA
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}