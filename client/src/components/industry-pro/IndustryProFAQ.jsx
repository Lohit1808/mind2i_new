"use client";

import { useState } from "react";

export default function IndustryProFAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "Who can join Mind2i Industry Pro?",
      answer:
        "Industry Pro is for working professionals from any domain — IT or non-IT — who want to upskill to Python and AI roles, switch careers into tech, or return to work after a career break. Any degree, any branch, and any current professional background is welcome. There are three learning tracks to match your starting level.",
    },
    {
      question: "Can I attend classes while working a full-time job?",
      answer:
        "Yes — this is the central design principle of Industry Pro. Live sessions run on weekends and select weekday evenings. Every session is recorded and uploaded to the LMS within hours. Your job schedule and your learning schedule never have to compete with each other.",
    },
    {
      question:
        "How is Industry Pro different from online courses or YouTube tutorials?",
      answer:
        "Three things make the real difference: live mentorship from engineers who've worked in production Python and AI environments — not pre-recorded course videos; real project work you build end-to-end that becomes your interview portfolio; and a career transition team that actively connects you to hiring companies rather than handing you a certificate and wishing you luck.",
    },
    {
      question:
        "Do I need existing Python knowledge to join Industry Pro?",
      answer:
        "No. The Starter Track begins with Python fundamentals and is designed for people with no coding background at all. Your current level is assessed at enrollment — if you already have Python experience, you'll be placed in the Builder or Expert Track where the pace and depth match what you already know.",
    },
    {
      question: "What is the duration of Industry Pro?",
      answer:
        "Industry Pro typically runs 6 to 8 months depending on your starting track and current background. This includes the training phase, the real project build phase, and the career transition support — which continues actively until you move into your target role.",
    },
    {
      question: "What Python and AI roles does Industry Pro target?",
      answer:
        "Industry Pro prepares you for Python developer, full stack developer, data analyst, machine learning associate, AI engineer, and generative AI developer roles. The exact target roles are discussed and refined in your career mapping session at enrollment based on your background and salary goals.",
    },
    {
      question: "How does the career transition support work?",
      answer:
        "The transition team reviews your existing experience and positions it alongside your new Python and AI skills. They rebuild your resume and LinkedIn profile to lead with your real projects, run technical and HR mock interview sessions specific to your target companies, and connect you as a named candidate — not a cold applicant — to hiring managers at 50+ partner organisations.",
    },
    {
      question: "When does the August 2026 Industry Pro batch start?",
      answer:
        "The August 2026 batch starts at the beginning of August. Industry Pro cohorts are kept deliberately small to maintain the quality of 1:1 mentoring and personalised career support. If you're considering August, early enrollment is recommended — the batch fills ahead of the start date.",
    },
  ];

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-h2"
      className="bg-white py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-violet-600">
            Common Questions
          </div>

          <h2
            id="faq-h2"
            className="mb-4 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl"
          >
            Questions Professionals{" "}
            <em className="not-italic text-violet-600">
              Ask Before Enrolling
            </em>
          </h2>

          <p className="text-[0.95rem] leading-7 text-slate-500">
            These are the specific questions working professionals and career
            changers ask most often. If yours isn't here, a counsellor will
            answer it within two hours — and tell you which track suits your
            situation.
          </p>
        </div>

        {/* FAQ List */}
        <div
          role="list"
          className="mx-auto flex max-w-[750px] flex-col gap-[11px]"
        >
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                role="listitem"
                className={`overflow-hidden rounded-2xl border-[1.5px] bg-[#F8FAFC] transition-colors duration-200 ${
                  isOpen
                    ? "border-violet-600"
                    : "border-slate-200"
                }`}
              >
                {/* Question */}
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 border-none bg-transparent px-[22px] py-[18px] text-left text-[0.92rem] font-semibold text-slate-900"
                >
                  <span>{faq.question}</span>

                  <span
                    aria-hidden="true"
                    className={`shrink-0 text-[1.1rem] font-bold text-violet-600 transition-transform duration-300 ${
                      isOpen ? "rotate-45" : "rotate-0"
                    }`}
                  >
                    +
                  </span>
                </button>

                {/* Answer */}
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr]"
                      : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="px-[22px] pb-[18px] text-[0.87rem] leading-[1.72] text-slate-500">
                      {faq.answer}
                    </div>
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