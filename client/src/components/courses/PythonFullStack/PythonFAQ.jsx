"use client";

import { useState } from "react";

const faqs = [
  {
    question: "Do I need prior coding experience to join this course?",
    answer:
      "No. The course starts with Core Python from scratch — variables, how the language thinks, basic logic. Students from engineering, commerce, arts, and non-IT backgrounds all start at the same point in Module 1. Prior experience helps, but the absence of it has never stopped a Mind2i student from completing the course and getting placed.",
  },
  {
    question:
      "What salary can I expect as a Python full stack developer in Bangalore?",
    answer:
      "Entry-level Python developers in Bangalore typically start at ₹3–6 LPA, depending on the company, the specific stack, and how well-prepared you are. With a year of experience, this commonly moves to ₹6–10 LPA. Mind2i's placed students have received offers ranging from ₹[MINIMUM] to ₹[MAXIMUM] LPA.",
  },
  {
    question:
      "How long does the Python full stack course at Mind2i take?",
    answer:
      "The weekday batch covers the complete curriculum in [DURATION] weeks. The weekend batch runs for [WEEKEND DURATION] weeks to cover the same content across Saturday and Sunday sessions. Both batches include the internship and placement support phases.",
  },
  {
    question: "Will I get a job after finishing the course?",
    answer:
      "We don't make guarantees no institute can honestly keep. What we do is prepare you with real projects, a live internship, mock interview rounds, resume review, and direct introductions to our hiring partner companies. Students who complete all sessions and the internship project typically receive interview calls within [TIMEFRAME] of graduating. The effort you put in during the course shapes the outcome on the other end.",
  },
  {
    question: "Can I join if I'm currently employed full-time?",
    answer:
      "Yes. The weekend batch runs [TIMING — e.g. 9am to 1pm on Saturday and Sunday] and is designed specifically for people who can't attend weekday sessions. There's also a live online option for weeks where travel to the centre isn't possible. Several students in recent batches have completed the full program while holding down full-time jobs.",
  },
  {
    question:
      "Is the internship a real project or just a certificate?",
    answer:
      "It's a real project with real requirements and a real deadline. You'll receive a brief, build against it, and produce something that goes into your portfolio as demonstrable work. The completed project is shown to our hiring partners alongside your resume. There's a practical difference between a certificate that says 'internship' and a project URL an interviewer can open.",
  },
  {
    question: "What is the Python full stack course fee at Mind2i?",
    answer:
      "The fee is ₹[FEE RANGE]. Instalment options are available — contact us for a detailed breakup. We don't add hidden charges after enrolment. If the upfront amount is a concern, call us before you rule out the course.",
  },
  {
    question:
      "How does Mind2i compare to other Python institutes in Bangalore?",
    answer:
      "Before you decide, ask any institute you're comparing these three things: Do they offer a real internship with actual deliverables or a certificate of participation? Do their trainers have industry experience before teaching, or only teaching experience? Can they show you named placement examples with company names you can verify? At Mind2i, the answer to all three is yes. Attend a free demo class at either institute and make the comparison yourself.",
  },
];

export default function PythonFAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="bg-[#060c18] px-6 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1080px]">

        {/* Eyebrow */}
        <span className="mb-4 block font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--teal)]">
          Questions
        </span>

        {/* Heading */}
        <h2 className="mb-10 max-w-[900px] text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
          Frequently Asked Questions About the Python Full Stack Course
        </h2>

        {/* FAQ */}
        <div className="max-w-[800px]">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                className="border-b border-[var(--border)]"
              >
                {/* Question */}
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  className="
                    flex w-full
                    items-center
                    justify-between
                    gap-[18px]
                    py-[22px]
                    text-left
                    text-[15.5px]
                    font-semibold
                    text-white
                    transition-colors
                    hover:text-[var(--amber)]
                  "
                >
                  <span>{faq.question}</span>

                  {/* Icon */}
                  <span
                    className={`
                      flex h-6 w-6 min-w-6
                      items-center justify-center
                      rounded-full
                      border border-[var(--border)]
                      text-[18px]
                      leading-none
                      text-[var(--muted)]
                      transition-all duration-200
                      ${
                        isOpen
                          ? "rotate-45 border-[var(--amber-line)] bg-[var(--amber-dim)] text-[var(--amber)]"
                          : ""
                      }
                    `}
                  >
                    +
                  </span>
                </button>

                {/* Answer */}
                {isOpen && (
                  <div className="pb-[22px] text-[14.5px] leading-[1.76] text-[var(--sub)]">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}