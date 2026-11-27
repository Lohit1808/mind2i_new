"use client";

import { useState } from "react";

const faqs = [
  {
    question: "Who can join the Mind2i Corporate Pro program?",
    answer:
      "Corporate Pro is built for final year students and fresh graduates from any branch or degree — B.Tech, B.E., BCA, B.Sc, BBA, B.Com, or arts. No prior coding experience is required. Many of our placed alumni had never written a line of code before joining.",
  },
  {
    question: "How long does the Corporate Pro program take?",
    answer:
      "Corporate Pro runs for approximately 4 to 5 months — intensive Python and full stack training, followed by the internship phase, then the placement drive. Because it's designed for graduates with full availability, it moves significantly faster than programs built around college timetables.",
  },
  {
    question: "I have a non-IT degree — does that hold me back?",
    answer:
      "No. A large share of Corporate Pro students come from commerce, arts, BBA, and non-CS engineering backgrounds. The training starts from Python fundamentals. Hiring companies that work with Mind2i actively recruit from non-IT backgrounds — what they care about is demonstrated skill, and that's exactly what the program builds.",
  },
  {
    question:
      "What makes Corporate Pro different from a regular Python course?",
    answer:
      "Three things: pace, internship, and placement access. Corporate Pro runs intensively — not stretched across a year. The internship is real work with actual deliverables, not a participation certificate. And the placement team doesn't point you to job portals — they introduce you by name to hiring managers at partner companies.",
  },
  {
    question: "What IT roles does Corporate Pro prepare me for?",
    answer:
      "Corporate Pro prepares you for Python developer, junior full stack developer, backend associate, junior software engineer, and data analyst roles at companies like TCS, Infosys, Wipro, Accenture, Capgemini, Cognizant, Deloitte, and 45+ additional hiring partners.",
  },
  {
    question: "Is the internship real work or just a certificate?",
    answer:
      "It is real, structured project work — not a participation certificate. During the internship phase you receive an actual project brief, work against real requirements and a deadline, collaborate with a team, and produce a deliverable that goes into your portfolio and is presented to hiring partners. You also receive a formal internship certificate upon completion.",
  },
  {
    question: "How does the placement support work in Corporate Pro?",
    answer:
      "The placement team builds your resume around your real Python projects, runs technical and aptitude mock interview sessions, and introduces you as a named candidate to hiring managers at 50+ partner companies. This is active, ongoing support — not a one-time resume review and a link to a job board.",
  },
  {
    question: "When does the August 2026 Corporate Pro batch start?",
    answer:
      "The August 2026 batch opens at the start of August. Cohort size is deliberately kept small to maintain the quality of 1:1 mentoring and placement support. The batch fills before the start date — early enrollment is strongly recommended if you're targeting August.",
  },
];

export default function CorporateProFAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      className="bg-[#F8FAFC] py-20 sm:py-24"
      id="faq"
      aria-labelledby="faq-h2"
    >
      {/* SAME LEFT/RIGHT SPACING */}
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12 xl:px-16">

        {/* Section Heading */}
        <div className="mb-12 text-center">
          <div className="mb-3 text-sm font-bold uppercase tracking-[0.08em] text-[#F59E0B]">
            Common Questions
          </div>

          <h2
            id="faq-h2"
            className="mb-4 text-3xl font-bold leading-tight text-[#0F172A] sm:text-4xl"
          >
            Questions Before You{" "}
            <em className="not-italic text-[#F59E0B]">
              Decide to Enroll
            </em>
          </h2>

          <p className="mx-auto max-w-2xl text-base leading-7 text-[#64748B]">
            These are the questions we hear most often from fresh graduates
            and their families. If yours isn't here, a counsellor will answer
            it within two hours.
          </p>
        </div>

        {/* FAQ LIST */}
        <div
          className="mx-auto flex max-w-[750px] flex-col gap-[11px]"
          role="list"
        >
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                role="listitem"
                className={`overflow-hidden rounded-[var(--radius)] border-[1.5px] bg-white transition-colors duration-200 ${
                  isOpen
                    ? "border-[#F59E0B]"
                    : "border-slate-200"
                }`}
              >
                {/* QUESTION */}
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-3 border-none bg-transparent px-[22px] py-[18px] text-left font-sans text-[0.92rem] font-semibold text-[#0F172A] outline-none"
                >
                  <span>{faq.question}</span>

                  {/* Plus Icon */}
                  <span
                    aria-hidden="true"
                    className={`shrink-0 text-[1.1rem] font-bold text-[#F59E0B] transition-transform duration-200 ${
                      isOpen ? "rotate-45" : "rotate-0"
                    }`}
                  >
                    +
                  </span>
                </button>

                {/* ANSWER */}
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-[260px]" : "max-h-0"
                  }`}
                >
                  <div className="px-[22px] pb-[18px] text-[0.87rem] leading-[1.72] text-[#64748B]">
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}