"use client";

import { useState } from "react";

const faqs = [
  {
    question: "Who can join the Mind2i Student Pro program?",
    answer:
      "Student Pro is built for college students from 1st year through to final year — and even post-12th students looking to start early. Any branch or degree is welcome: CSE, ECE, Mechanical, Commerce, general science. No prior coding experience is required to get started.",
  },
  {
    question: "What is the total duration of the Student Pro program?",
    answer:
      "The complete program runs for 9 months — 6 months of structured Python and full stack training, followed by a 3-month industry internship. After that, the placement cell actively supports you until you secure a role.",
  },
  {
    question: "Do I need prior programming experience to enroll?",
    answer:
      "No prior experience is needed. Training begins with Python fundamentals — variables, data types, loops — and progresses steadily through full stack development, data analytics, machine learning, and generative AI. Many of our placed alumni had zero programming background when they enrolled.",
  },
  {
    question: "Can I attend sessions alongside my current college schedule?",
    answer:
      "Yes — this is something we have deliberately designed for. Live sessions are scheduled around typical college timetables. Every class is also recorded and available through the LMS, so missing a session because of an exam or practical never means falling behind permanently.",
  },
  {
    question: "Is this a real internship or just a project simulation?",
    answer:
      "It is a real, structured internship — not a solo project you label as one. During the 3-month internship phase, you work on actual deliverables, collaborate in a team environment, receive feedback from industry professionals, and earn a formal internship certificate upon completion.",
  },
  {
    question: "What placement support do I receive after completing the program?",
    answer:
      "The placement cell provides resume building focused on your Python projects, technical and aptitude mock interviews, direct referrals to our network of 50+ hiring companies, and active follow-through until you land a role. This is ongoing support — not a one-time resume review.",
  },
  {
    question:
      "When does the August 2026 batch start, and are seats limited?",
    answer:
      "The August 2026 batch opens at the start of August. Cohort size is intentionally kept manageable to maintain the quality of 1:1 mentoring. Once the batch fills, enrollment for that intake closes. Early registration is strongly recommended.",
  },
  {
    question: "What Python job roles does Student Pro prepare me for?",
    answer:
      "Student Pro prepares you for Python developer, full stack developer, backend engineer, data analyst, junior data scientist, and AI/ML associate roles. The curriculum is specifically aligned to what appears in job descriptions from TCS, Infosys, Wipro, Accenture, Deloitte, Amazon, and similar organisations.",
  },
];

export default function StudentFAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="bg-white py-20 md:py-24"
      aria-labelledby="faq-h2"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}
        <div className="mb-12 text-center">

          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-blue-600/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-blue-600">
            Common Questions
          </div>

          <h2
            id="faq-h2"
            className="mb-3 text-3xl font-bold leading-tight tracking-tight text-slate-900 md:text-4xl"
          >
            Everything You Want to Know{" "}
            <span className="text-blue-600">
              Before Enrolling
            </span>
          </h2>

          <p className="mx-auto max-w-2xl text-base leading-7 text-slate-500">
            These are the questions students and their parents typically ask
            before making a decision. If yours is not here, a mentor will
            answer it — usually within two hours.
          </p>

        </div>

        {/* FAQ List */}
        <div
          className="mx-auto flex max-w-3xl flex-col gap-2.5"
          role="list"
        >
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                role="listitem"
                className={`overflow-hidden rounded-2xl border-[1.5px] bg-slate-50 transition-colors duration-200 ${
                  isOpen
                    ? "border-blue-600"
                    : "border-slate-200"
                }`}
              >
                {/* Question */}
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4.5 text-left text-sm font-semibold text-slate-900"
                >
                  <span>{faq.question}</span>

                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center text-xl font-bold text-blue-600 transition-transform duration-250 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>

                {/* Answer */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr]"
                      : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-5 text-sm leading-7 text-slate-500">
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