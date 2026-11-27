export default function IndustryProUrgency() {
  const stats = [
    {
      number: "3× faster",
      description:
        "AI and Python roles are growing three times faster than general IT roles in India — LinkedIn Workforce Report 2025",
    },
    {
      number: "₹4–14 LPA",
      description:
        "Salary range for Python and AI roles in Bangalore — significantly above IT support and testing averages",
    },
    {
      number: "6–9 months",
      description:
        "The realistic time to become interview-ready in Python and AI with structured mentoring — not years of self-study",
    },
  ];

  return (
    <section
      id="urgency"
      aria-labelledby="urgency-h2"
      className="relative overflow-hidden bg-[#0B1020] py-[72px]"
    >
      {/* Background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(124,58,237,0.1)_0%,transparent_60%)]"
      />

      {/* Page container */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Content */}
        <div className="mx-auto max-w-[820px] text-center">
          
          {/* Eyebrow */}
          <div className="mb-[18px] text-xs font-bold uppercase tracking-[0.12em] text-violet-300">
            Why This Matters Right Now
          </div>

          {/* Heading */}
          <h2
            id="urgency-h2"
            className="mb-[18px] text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl"
          >
            The Python and AI Skill Gap Is Widening — Every Quarter
          </h2>

          {/* Description */}
          <p className="mb-10 text-[1.05rem] leading-[1.78] text-white/60">
            Companies across India and globally are restructuring their teams
            around Python, data, and AI capabilities. Roles that existed five
            years ago are being replaced, consolidated, or automated. The
            professionals who move now are the ones who get to choose what
            comes next — rather than having it chosen for them.
          </p>

          {/* Stats */}
          <div
            role="list"
            aria-label="Market urgency statistics"
            className="grid grid-cols-1 gap-5 sm:grid-cols-3"
          >
            {stats.map((stat) => (
              <div
                key={stat.number}
                role="listitem"
                className="rounded-2xl border border-violet-500/25 bg-white/[0.04] p-6 text-center transition-all duration-200 hover:border-violet-400/40 hover:bg-white/[0.06]"
              >
                <div className="mb-1.5 text-[2rem] font-extrabold leading-none text-violet-300">
                  {stat.number}
                </div>

                <div className="text-[0.82rem] leading-[1.55] text-white/50">
                  {stat.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}