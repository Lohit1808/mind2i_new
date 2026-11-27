"use client";

export default function IndustryProBottomCTA() {
  return (
    <section
      aria-labelledby="cta-h2"
      className="relative overflow-hidden bg-[#0B1120] py-20 text-center sm:py-24"
    >
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-80px] h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.12)_0%,transparent_70%)]"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Intake Note */}
        <div
          role="note"
          className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-[7px] text-[0.78rem] font-bold text-violet-300"
        >
          <span
            aria-hidden="true"
            className="h-[7px] w-[7px] shrink-0 animate-pulse rounded-full bg-violet-600"
          />

          August 2026 Batch — Weekend & Evening Options Available
        </div>

        {/* Heading */}
        <h2
          id="cta-h2"
          className="relative mx-auto mb-[14px] max-w-4xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.5rem]"
        >
          The Best Time to Make This Move Was Last Year.
          <br className="hidden sm:block" />
          The Second Best Time Is{" "}
          <em className="not-italic text-violet-300">
            Right Now.
          </em>
        </h2>

        {/* Description */}
        <p className="relative mx-auto mb-9 max-w-[600px] text-[1.05rem] leading-[1.75] text-white/55">
          Every quarter you spend in a role that's not growing is a quarter
          where the Python and AI skill gap between you and the market widens.
          Industry Pro closes that gap in months — without asking you to quit
          your job to do it.
        </p>

        {/* CTA Buttons */}
        <div className="relative flex flex-wrap justify-center gap-[14px]">

          {/* Apply */}
          <a
            href="#enroll-form"
            className="inline-flex items-center gap-[7px] rounded-full bg-violet-600 px-[26px] py-[13px] text-[0.95rem] font-bold text-white no-underline shadow-[0_8px_30px_rgba(124,58,237,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-violet-700 hover:shadow-[0_12px_40px_rgba(124,58,237,0.35)]"
          >
            Apply for Industry Pro →
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/919741982589?text=Hi%20Mind2i%2C%20I%27d%20like%20to%20know%20more%20about%20Industry%20Pro"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-[7px] rounded-full bg-[#25D366] px-[22px] py-3 text-[0.9rem] font-semibold text-white no-underline transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#128C7E]"
          >
            <span aria-hidden="true">💬</span>
            Chat with a Counsellor
          </a>

          {/* Phone */}
          <a
            href="tel:+919606561789"
            className="inline-flex items-center gap-[7px] rounded-full border-[1.5px] border-white/20 bg-transparent px-[22px] py-3 text-[0.9rem] font-semibold text-white/70 no-underline transition-all duration-200 hover:border-white/50 hover:text-white"
          >
            <span aria-hidden="true">📞</span>
            +91 96065 61789
          </a>
        </div>
      </div>
    </section>
  );
}