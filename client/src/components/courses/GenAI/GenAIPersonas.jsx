"use client";

import React from "react";

const GenAIPersonas = () => {
  const personas = [
    {
      icon: "⚡",
      head:
        "If you already know Python and want to move into AI engineering roles",
      body: (
        <>
          You're working as a developer or analyst. You can write Python.
          You've watched the GenAI wave arrive and you know your current
          skills alone won't move you into the ₹10–15 LPA AI engineer roles
          you're looking at.
          <br />
          <br />
          This course picks up where your Python knowledge stops. We skip what
          you already know and go directly into LLMs, APIs, RAG systems, and
          deployable AI applications. You're not starting over — you're
          adding the layer that changes your salary bracket.
        </>
      ),
      outcome:
        "From Python developer to AI engineer — without starting over",
    },
    {
      icon: "💼",
      head:
        "If you work in product, marketing or operations and want hands-on AI skills",
      body: (
        <>
          You're not a deep programmer, but AI is showing up in every meeting
          and every job description. You want to understand it properly — not
          just buzzwords, but how to actually build something with it.
          <br />
          <br />
          This course is not developer-only. If you can run a basic Python
          script, you can build AI features with the APIs and frameworks we
          teach. The GenAI layer is more accessible than most people realise.
          The limiting factor is not math — it's knowing where to start.
        </>
      ),
      outcome: "Build AI tools without being a full-stack developer",
    },
    {
      icon: "🎓",
      head:
        "If you're a CS or IT fresher who wants to stand out from thousands of Python developers",
      body: (
        <>
          Every second resume says "Python developer." You want a skill that
          puts you in a smaller, more employable pool.
          <br />
          <br />
          Generative AI is a field where demand is outrunning supply right
          now. Companies are hiring people who can build with LLMs — not just
          people who know Python. Getting this skill before most of your
          graduating class does is a timing advantage that won't last forever.
        </>
      ),
      outcome:
        "Early mover advantage — GenAI demand exceeds supply in 2026",
    },
    {
      icon: "🔭",
      head:
        "If you have years of experience and can see AI reshaping your field",
      body: (
        <>
          You have 5+ years in IT, finance, healthcare, or any data-heavy
          industry. You can see that AI is going to change what your role
          looks like in the next three years. You want to be ahead of it, not
          behind it.
          <br />
          <br />
          Domain expertise plus GenAI skills is a specific combination that
          companies are actively searching for and struggling to find. You're
          not starting over — you're adding a layer that makes everything you
          already know significantly more valuable.
        </>
      ),
      outcome:
        "Experience + GenAI = a combination most companies can't find",
    },
  ];

  return (
    <section
      className="bg-slate-50 py-16 sm:py-20"
      aria-labelledby="genai-persona-h2"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="mb-3 text-xs font-bold uppercase tracking-[1px] text-purple-600">
            Find Yourself Here
          </div>

          <h2
            id="genai-persona-h2"
            className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
          >
            Is This Generative AI Course Right for You?
          </h2>

          <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">
            GenAI attracts a specific mix of people — working developers,
            curious professionals, fresh graduates, and experienced specialists
            all at once. Here are the four profiles that describe most of our
            students.
          </p>
        </div>

        {/* Persona Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {personas.map((persona, index) => (
            <div
              key={persona.head}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(124,58,237,0.1)]"
            >
              {/* Top Gradient Line */}
              <div
                className={`absolute left-0 right-0 top-0 h-[3px] ${
                  index === 0
                    ? "bg-gradient-to-r from-purple-600 to-cyan-500"
                    : index === 1
                    ? "bg-gradient-to-r from-blue-600 to-purple-600"
                    : index === 2
                    ? "bg-gradient-to-r from-emerald-600 to-purple-600"
                    : "bg-gradient-to-r from-red-600 to-purple-600"
                }`}
              />

              {/* Icon */}
              <div className="mb-3.5 text-[28px]">{persona.icon}</div>

              {/* Heading */}
              <div className="mb-2.5 text-base font-extrabold leading-6 text-slate-900">
                {persona.head}
              </div>

              {/* Body */}
              <p className="mb-3.5 text-sm leading-[1.7] text-slate-500">
                {persona.body}
              </p>

              {/* Outcome */}
              <div className="flex items-start gap-1.5 border-t border-slate-200 pt-3.5 text-[13px] font-bold text-purple-600">
                <span className="mt-px flex-shrink-0">→</span>
                <span>{persona.outcome}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GenAIPersonas;