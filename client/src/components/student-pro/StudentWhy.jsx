export default function StudentWhy() {
  const points = [
    {
      icon: "🏭",
      title: "Taught by Working Engineers, Not Just Instructors",
      description:
        "Your mentors have delivered production-grade systems. The problems they teach are the ones companies are actively solving today — not textbook examples from five years ago.",
    },
    {
      icon: "📋",
      title: "The Internship Is Real — Not Simulated",
      description:
        'Many programs call a solo capstone project an "internship." The Mind2i internship involves structured deliverables, team review cycles, and a formal certificate that holds up in real job interviews.',
    },
    {
      icon: "🏫",
      title: "Timed to Your Campus Placement Calendar",
      description:
        "The program timeline is designed with Indian college placement seasons in mind. You complete the 9 months precisely when your campus hiring cycle begins, not months before or after it.",
    },
    {
      icon: "🤝",
      title: "Active Relationships With 50+ Hiring Companies",
      description:
        "Our placement cell has active, working relationships with companies across software development, data, and AI. Students receive referrals and introductions — not just a job-portal link and good luck.",
    },
  ];

  const stats = [
    {
      number: "87%",
      label: "Students placed within 3 months of program completion",
    },
    {
      number: "50+",
      label: "Active hiring partners across India and abroad",
    },
    {
      number: "1,000+",
      label: "Career transitions completed by our alumni",
    },
    {
      number: "9 Mo",
      label: "From zero coding knowledge to placement-ready",
    },
  ];

  return (
    <section
      id="why"
      className="bg-slate-50 py-20 md:py-24"
      aria-labelledby="why-h2"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">

          {/* LEFT CONTENT */}
          <div>

            {/* Eyebrow */}
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-blue-600/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-blue-600">
              Why Mind2i
            </div>

            {/* Heading */}
            <h2
              id="why-h2"
              className="mb-3 text-3xl font-bold leading-tight tracking-tight text-slate-900 md:text-4xl"
            >
              What Separates This From Every Other Training Program
            </h2>

            {/* Description */}
            <p className="mb-8 max-w-2xl text-base leading-7 text-slate-500">
              There are plenty of Python courses available online. Here is
              what actually makes a difference to your placement outcome —
              versus what just looks good on a brochure.
            </p>

            {/* Points */}
            <div className="flex flex-col gap-5">

              {points.map((point) => (
                <div
                  key={point.title}
                  className="flex items-start gap-4"
                >
                  {/* Icon */}
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600/10 text-xl">
                    {point.icon}
                  </div>

                  {/* Text */}
                  <div>
                    <h4 className="mb-1 text-sm font-bold text-slate-900">
                      {point.title}
                    </h4>

                    <p className="text-sm leading-7 text-slate-500">
                      {point.description}
                    </p>
                  </div>
                </div>
              ))}

            </div>
          </div>

          {/* RIGHT STATISTICS */}
          <div
            className="relative overflow-hidden rounded-2xl bg-[#0B1736] p-7 md:p-8"
            aria-label="Placement outcome statistics"
          >

            {/* Background glow */}
            <div
              className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(37,99,235,.18), transparent)",
              }}
            />

            <div className="relative z-10">

              {/* Salary Card */}
              <div className="mb-3.5 rounded-xl border border-white/10 bg-white/5 p-5">
                <div className="mb-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-white/40">
                  Typical Starting Package — Python Roles
                </div>

                <div className="text-3xl font-extrabold text-white">
                  ₹3 – 8 LPA{" "}
                  <span className="ml-1 text-sm font-semibold text-emerald-400">
                    ↑ Entry Level
                  </span>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-2.5">

                {stats.map((stat) => (
                  <div
                    key={stat.number}
                    className="rounded-xl border border-white/5 bg-white/[0.03] p-3.5"
                  >
                    <div className="mb-0.5 text-2xl font-extrabold text-blue-300">
                      {stat.number}
                    </div>

                    <div className="text-xs leading-5 text-white/40">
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