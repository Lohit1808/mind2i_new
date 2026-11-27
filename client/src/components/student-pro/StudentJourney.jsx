export default function StudentJourney() {
  const phases = [
    {
      number: "1",
      icon: "🐍",
      duration: "Months 1–6",
      title: "Python & Full Stack Training",
      description:
        "Industry engineers — people who've shipped production systems — take you from Python fundamentals through Django, React, APIs, and AI. Every week has a practical deliverable, not just a chapter summary.",
      features: [
        "Live sessions, flexible scheduling",
        "Full LMS access with recorded backups",
        "Weekly mentor feedback & code reviews",
        "Real-time project milestones every month",
      ],
      green: false,
    },
    {
      number: "2",
      icon: "🏗️",
      duration: "Months 7–9",
      title: "Real Industry Internship",
      description:
        "This is not a capstone project you complete alone. It is structured work — actual deliverables, team collaboration, backend system contribution — that earns you an internship certificate your resume can genuinely stand behind.",
      features: [
        "Company-grade real project work",
        "Team collaboration & peer review",
        "Technical mock interview sessions",
        "Formal internship certificate issued",
      ],
      green: false,
    },
    {
      number: "3",
      icon: "🎯",
      duration: "After Month 9",
      title: "Campus Placement Support",
      description:
        "Walk into your placement season with a Python portfolio, internship experience, and a dedicated team actively connecting you to hiring companies — not hoping your CV lands somewhere on its own.",
      features: [
        "Resume built around your actual projects",
        "Aptitude + technical interview coaching",
        "Direct referrals to 50+ hiring companies",
        "Placement cell support until you're placed",
      ],
      green: true,
    },
  ];

  return (
    <section
      id="journey"
      className="relative overflow-hidden bg-[#0B1736] py-20 md:py-24"
      aria-labelledby="journey-h2"
    >
      {/* Background glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% -10%, rgba(37,99,235,.13) 0%, transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}
        <div className="mb-12 text-center">
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-blue-500/20 bg-blue-600/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-blue-300">
            Your 9-Month Path
          </div>

          <h2
            id="journey-h2"
            className="mb-3 text-3xl font-bold tracking-tight text-white md:text-4xl"
          >
            From Student to Industry Professional —{" "}
            <span className="text-blue-400">
              in Three Phases
            </span>
          </h2>

          <p className="mx-auto max-w-2xl text-base leading-7 text-white/50">
            Three distinct stages, each building on the one before. By the
            end, you won't just hold a certificate — you'll have a track
            record that interviewers can evaluate.
          </p>
        </div>

        {/* Journey */}
        <div className="relative grid gap-14 lg:grid-cols-3 lg:gap-0">

          {/* Connecting line - desktop */}
          <div className="absolute left-[16%] right-[16%] top-[38px] hidden h-0.5 bg-gradient-to-r from-blue-600 via-blue-400 to-emerald-500 lg:block" />

          {phases.map((phase) => (
            <div
              key={phase.number}
              className="relative z-10 flex flex-col items-center px-4 text-center"
            >

              {/* Phase Icon */}
              <div
                className={`relative mb-5 flex h-[78px] w-[78px] items-center justify-center rounded-full border-2.5 bg-[#111F45] text-3xl
                  ${
                    phase.green
                      ? "border-emerald-500 shadow-[0_0_0_8px_rgba(16,185,129,.09)]"
                      : "border-blue-600 shadow-[0_0_0_8px_rgba(37,99,235,.09)]"
                  }`}
              >
                {phase.icon}

                {/* Number */}
                <span
                  className={`absolute -right-1.5 -top-1.5 flex h-[22px] w-[22px] items-center justify-center rounded-full text-[10px] font-extrabold text-white ${
                    phase.green ? "bg-emerald-500" : "bg-blue-600"
                  }`}
                >
                  {phase.number}
                </span>
              </div>

              {/* Duration */}
              <span
                className={`mb-3 rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                  phase.green
                    ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                    : "border-blue-500/30 bg-blue-600/15 text-blue-300"
                }`}
              >
                {phase.duration}
              </span>

              {/* Title */}
              <h3 className="mb-2 text-lg font-bold text-white">
                {phase.title}
              </h3>

              {/* Description */}
              <p className="text-sm leading-7 text-white/50">
                {phase.description}
              </p>

              {/* Features */}
              <div className="mt-4 flex w-full flex-col gap-2">
                {phase.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-2 rounded-lg border border-white/5 bg-white/[0.03] px-3 py-2 text-left text-xs text-white/65"
                  >
                    <span className="shrink-0 text-sm text-emerald-500">
                      ✓
                    </span>

                    <span>{feature}</span>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}