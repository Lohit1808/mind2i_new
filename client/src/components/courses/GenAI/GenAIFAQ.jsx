"use client";

import { useState } from "react";
import Link from "next/link";

const GenAIFAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question:
        "Do I need a machine learning background to join this course?",
      answer: (
        <>
          No. The course includes Module 2 on machine learning fundamentals —
          enough to understand what LLMs are doing without requiring you to be
          an ML engineer. Basic Python knowledge is required. If you're not
          comfortable with Python basics, join our{" "}
          <Link
            href="/python-full-stack-course-bangalore/"
            className="font-medium text-purple-600 hover:underline"
          >
            Python Full Stack course
          </Link>{" "}
          first and then move to GenAI.
        </>
      ),
    },
    {
      question:
        "What is the difference between Generative AI and regular machine learning?",
      answer:
        "Traditional ML models make predictions from labelled data — classify this email as spam, predict this price, detect this object. Generative AI models — large language models specifically — create new content: text, code, structured data, and more. The tools, frameworks, and job roles are different. This course focuses specifically on building with large language models and generative systems.",
    },
    {
      question:
        "Which companies in Bangalore are hiring Generative AI engineers?",
      answer:
        "Product companies building internal AI tools, AI-first startups, and large IT firms adding GenAI capabilities to their service lines are all actively hiring. Roles include AI engineer, ML engineer, prompt engineer, LLM application developer, and AI product developer. Mind2i's hiring partners span all three categories across Bangalore's tech corridors.",
    },
    {
      question:
        "What programming language does the Generative AI course use?",
      answer:
        "Python throughout. The course assumes you're comfortable with Python basics — variables, functions, loops, and basic data structures. If you're not at that level yet, join our Python Full Stack course first. If you can read and write basic Python, you're ready to start the GenAI course.",
    },
    {
      question:
        "Is prompt engineering a standalone career option in 2026?",
      answer:
        "Prompt engineering is a valuable skill, but the most employable AI professionals in 2026 can do more than write prompts — they can integrate APIs, build RAG systems, and deploy AI applications. This course teaches prompt engineering as one component of a fuller AI engineering skill set. Employers are looking for people who can build end-to-end AI features, not just people who can write clever prompts.",
    },
    {
      question:
        "Will I work with GPT-4, Claude and Gemini in this course?",
      answer:
        "Yes. The course uses live API access to current models throughout Module 5 onwards. The specific models and versions may update between batches as new releases happen — which is exactly why Mind2i reviews the curriculum before every batch rather than running the same content for two years straight.",
    },
    {
      question:
        "What salary can I expect as a Generative AI engineer in Bangalore?",
      answer:
        "GenAI engineering roles in Bangalore currently range from ₹6–10 LPA for freshers with demonstrable project skills to ₹12–20 LPA for engineers with prior development experience who add GenAI capabilities. The field is new enough that employers are paying a premium for people who can build production AI features — not just describe the concepts.",
    },
    {
      question:
        "How is this different from free GenAI courses on YouTube or Coursera?",
      answer:
        "Free courses teach concepts. Mind2i produces a deployed AI application. The gap between understanding LLMs and building a RAG system that works reliably in production is not covered by any YouTube playlist. What this course provides that free content doesn't: a trainer who answers your specific questions in real time, structured progression from foundations to deployment, an internship project with real requirements, and a placement team that introduces you to hiring managers by name.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      className="bg-white py-16 sm:py-20"
      aria-labelledby="genai-faq-h2"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center">
          <div className="mb-3 text-xs font-bold uppercase tracking-[1px] text-purple-600">
            FAQ
          </div>

          <h2
            id="genai-faq-h2"
            className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
          >
            Frequently Asked Questions
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
            Answers to the questions we hear before every AI batch enrolment.
            Anything else — call{" "}
            <strong className="font-bold text-slate-700">
              9606561789
            </strong>
            .
          </p>
        </div>

        {/* FAQ */}
        <div className="mx-auto mt-10 max-w-[740px]">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                className={`mb-2.5 overflow-hidden rounded-xl border bg-white transition-colors ${
                  isOpen
                    ? "border-purple-600"
                    : "border-slate-200"
                }`}
              >
                {/* Question */}
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-[18px] text-left transition-colors hover:bg-slate-50"
                  aria-expanded={isOpen}
                >
                  <span className="font-['Manrope'] text-[15px] font-bold text-slate-900">
                    {faq.question}
                  </span>

                  <span
                    className={`shrink-0 text-[22px] font-light leading-none text-purple-600 transition-transform duration-200 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>

                {/* Answer */}
                {isOpen && (
                  <div className="px-5 pb-[18px] text-sm leading-[1.7] text-slate-500">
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
};

export default GenAIFAQ;