export default function AIStatsSalary() {
  const stats = [
    {
      number: "480+",
      label: "AI/ML students placed",
      note: "Since 2022",
    },
    {
      number: "92%",
      label: "Placement rate",
      note: "Last 3 AI batches",
    },
    {
      number: "₹14L",
      label: "Highest AI package",
      note: "Google India",
    },
    {
      number: "75",
      label: "Days avg. to offer",
      note: "From completion",
    },
    {
      number: "150+",
      label: "AI hiring partners",
      note: "Bangalore & remote",
    },
  ];

  const salaryLevels = [
    {
      level: "Entry Level · 0–1 yr",
      salary: "₹4–8 LPA",
      roles: "ML Analyst · Junior AI Engineer · Data Scientist",
      width: "35%",
    },
    {
      level: "Mid Level · 1–3 yrs",
      salary: "₹8–15 LPA",
      roles: "ML Engineer · NLP Engineer · CV Engineer",
      width: "60%",
    },
    {
      level: "Senior Level · 3+ yrs",
      salary: "₹15–30 LPA",
      roles: "Lead AI Engineer · Research Scientist",
      width: "88%",
    },
  ];

  return (
    <>
      {/* =========================
          AI PLACEMENT STATS
      ========================== */}
      <section
        id="stats"
        className="bg-[#0F172A] px-0 py-16"
      >
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-6 lg:px-8">

          {/* Heading */}
          <div className="mb-12 text-center">
            <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[2px] text-[#94A3B8]">
              AI Placement Numbers
            </p>

            <h2 className="text-[32px] font-black leading-[1.1] tracking-[-1.2px] text-white sm:text-[38px]">
              What happens after the course
            </h2>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 py-8 text-center"
              >
                {/* Number */}
                <div
                  className="
                    mb-2
                    bg-gradient-to-br
                    from-white
                    to-[#93C5FD]
                    bg-clip-text
                    text-[42px]
                    font-black
                    leading-none
                    tracking-[-1px]
                    text-transparent
                  "
                >
                  {stat.number}
                </div>

                {/* Label */}
                <div className="text-[13px] leading-[1.5] text-[#94A3B8]">
                  {stat.label}
                </div>

                {/* Note */}
                <div className="mt-1 text-[11px] text-[#475569]">
                  {stat.note}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================
          SALARY TRACK
      ========================== */}
      <section className="bg-[#0F172A] px-0 py-16">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-6 lg:px-8">

          {/* Heading */}
          <div className="mb-12 text-center">
            <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[2px] text-[#94A3B8]">
              What AI Engineers Earn
            </p>

            <h2 className="text-[32px] font-black leading-[1.1] tracking-[-1.2px] text-white sm:text-[38px]">
              AI/ML salary track in Bangalore — 2025
            </h2>
          </div>

          {/* Salary Cards */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {salaryLevels.map((item) => (
              <div
                key={item.level}
                className="
                  rounded-xl
                  border
                  border-white/[0.08]
                  bg-white/[0.04]
                  p-6
                  transition-all
                  duration-200
                  hover:-translate-y-1
                  hover:border-white/[0.15]
                  hover:bg-white/[0.06]
                "
              >
                {/* Level */}
                <div className="mb-3 text-xs font-semibold text-[#94A3B8]">
                  {item.level}
                </div>

                {/* Salary */}
                <div className="mb-3 text-[28px] font-black tracking-[-0.5px] text-white">
                  {item.salary}
                </div>

                {/* Roles */}
                <div className="mb-5 text-xs leading-[1.6] text-[#64748B]">
                  {item.roles}
                </div>

                {/* Salary Bar */}
                <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.08]">
                  <div
                    className="
                      h-full
                      rounded-full
                      bg-gradient-to-r
                      from-[#2563EB]
                      to-[#06B6D4]
                    "
                    style={{
                      width: item.width,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Disclaimer */}
          <p className="mt-6 text-center text-xs text-[#475569]">
            Based on Mind2i alumni outcomes and Bangalore market data, August
            2025.
          </p>
        </div>
      </section>
    </>
  );
}