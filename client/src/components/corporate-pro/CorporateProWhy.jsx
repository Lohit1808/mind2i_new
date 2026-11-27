const whyPoints = [
  {
    icon: "⚡",
    title: "Intensity Over Duration",
    description:
      "Regular courses spread content across 9–12 months to fit college schedules. Corporate Pro is designed for people who are fully available — it runs faster, builds deeper, and gets you placed sooner.",
  },
  {
    icon: "🚀",
    title: "Placement Preparation Begins at Week 1",
    description:
      "Resume structure, LinkedIn optimisation, and interview strategy aren't things we leave until the end. They're threaded through the entire program so you're ready long before the final mock round.",
  },
  {
    icon: "🏢",
    title: "Named Introductions, Not Job Board Links",
    description:
      "The placement team personally introduces you to hiring managers at partner companies. You arrive as a known candidate from Mind2i — not a cold CV in an inbox of hundreds.",
  },
  {
    icon: "🌐",
    title: "Non-IT Backgrounds Are Not a Disadvantage Here",
    description:
      "A BCA, B.Com, or arts graduate who completes Corporate Pro and can demonstrate real Python projects gets interviews. The portfolio is the differentiator — not the degree on the certificate.",
  },
];

const placementStats = [
  {
    number: "87%",
    label: "Students placed within 3 months of completion",
  },
  {
    number: "50+",
    label: "Active hiring company partners",
  },
  {
    number: "Any",
    label: "Degree or branch is eligible to join",
  },
  {
    number: "4 Mo",
    label: "Fast-track from zero to job-ready",
  },
];

export default function CorporateProWhy() {
  return (
    <section
      id="why"
      aria-labelledby="why-h2"
      className="bg-[#F8FAFC] py-20 sm:py-24"
    >
      {/* <div className="container mx-auto px-4 sm:px-6 lg:px-8"> */}
      <div className="mx-auto w-full max-w-[1200px] px-6">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-[60px]">
          
          {/* LEFT CONTENT */}
          <div>
            {/* Eyebrow */}
            <div className="mb-3 text-sm font-bold uppercase tracking-[0.08em] text-[#F59E0B]">
              Why Corporate Pro
            </div>

            {/* Heading */}
            <h2
              id="why-h2"
              className="mb-4 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl"
            >
              The Difference Between a Certificate and a Career
            </h2>

            {/* Sub heading */}
            <p className="mb-8 text-base leading-7 text-slate-600">
              Most training programs end with a certificate. Corporate Pro
              ends with a job offer. Here's what specifically makes that
              different.
            </p>

            {/* Why Points */}
            <div className="mt-2 flex flex-col gap-5">
              {whyPoints.map((point) => (
                <div
                  key={point.title}
                  className="flex items-start gap-[15px]"
                >
                  {/* Icon */}
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[rgba(245,158,11,0.1)] text-[1.3rem]"
                    aria-hidden="true"
                  >
                    {point.icon}
                  </div>

                  {/* Text */}
                  <div>
                    <h4 className="mb-1 font-sans text-[0.93rem] font-bold text-slate-900">
                      {point.title}
                    </h4>

                    <p className="text-[0.85rem] leading-[1.65] text-slate-600">
                      {point.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT STATISTICS */}
          <div
            className="relative overflow-hidden rounded-[20px] bg-[#0F172A] p-8"
            aria-label="Placement outcome statistics"
          >
            {/* Background Glow */}
            <div
              className="pointer-events-none absolute -right-[50px] -top-[50px] h-[200px] w-[200px] rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.15),transparent)]"
              aria-hidden="true"
            />

            <div className="relative z-10">
              {/* Salary Card */}
              <div className="mb-[14px] rounded-[14px] border border-white/[0.09] bg-white/[0.05] p-5">
                <div className="mb-[5px] text-[0.68rem] font-semibold uppercase tracking-[0.08em] text-white/[0.38]">
                  Entry Salary — Python & IT Roles 2026
                </div>

                <div className="font-sans text-[1.9rem] font-extrabold text-white">
                  ₹3 – 8 LPA{" "}
                  <span className="ml-2 text-[0.9rem] font-semibold text-[#10B981]">
                    ↑ Freshers
                  </span>
                </div>
              </div>

              {/* Placement Stats */}
              <div className="grid grid-cols-1 gap-[10px] sm:grid-cols-2">
                {placementStats.map((stat) => (
                  <div
                    key={stat.number}
                    className="rounded-[10px] border border-white/[0.06] bg-white/[0.03] p-[13px]"
                  >
                    <div className="mb-[2px] font-sans text-[1.45rem] font-extrabold text-[#FCD34D]">
                      {stat.number}
                    </div>

                    <div className="text-[0.72rem] leading-5 text-white/[0.4]">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}