export default function IndustryProHowItWorks() {
  const steps = [
    {
      icon: "🎯",
      title: "Step 1 — Free Career Mapping Session",
      description:
        "A senior mentor reviews your current background, skills, and goals, then maps the fastest realistic path from where you are to the Python or AI role you want. No generic advice — a specific plan for your situation.",
    },
    {
      icon: "📚",
      title: "Step 2 — Structured Learning (Weekend + Evening Batches)",
      description:
        "Live sessions on weekends and select weekday evenings, recorded and available on the LMS within hours of each class. You never fall behind because of a late night at work or a Friday deadline.",
    },
    {
      icon: "🏗️",
      title: "Step 3 — Real Project Build",
      description:
        "You build actual Python and AI systems — not assignments — that go into a portfolio. These projects become the centrepiece of your updated resume and are the first things interviewers ask about.",
    },
    {
      icon: "🚀",
      title: "Step 4 — Career Transition Support",
      description:
        "The transition team rebuilds your resume and LinkedIn to lead with your new Python skills and real projects, runs technical mock interviews, and connects you to hiring managers by name at partner companies actively looking for Python and AI talent.",
      green: true,
    },
  ];

  return (
    <section
      id="how"
      aria-labelledby="how-h2"
      className="bg-white py-20 sm:py-24 lg:py-24"
    >
      {/* Same page width / left-right spacing */}
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-[60px]">

          {/* LEFT — HOW IT WORKS */}
          <div>
            <div className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-violet-600">
              How It Works
            </div>

            <h2
              id="how-h2"
              className="mb-4 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl"
            >
              Designed Around Your Schedule —{" "}
              <em className="not-italic text-violet-600">
                Not the Other Way Around
              </em>
            </h2>

            <p className="mb-9 max-w-2xl text-[0.95rem] leading-7 text-slate-500">
              Every element of Industry Pro is built with a working
              professional's constraints in mind. You don't need to take a
              career break to upskill. You need a program that genuinely fits
              around your job.
            </p>

            {/* Steps */}
            <div
              role="list"
              aria-label="Program steps"
              className="relative flex flex-col"
            >
              {/* Connecting line */}
              <div
                aria-hidden="true"
                className="absolute bottom-14 left-[21px] top-14 w-0.5 bg-gradient-to-b from-violet-600 to-emerald-500"
              />

              {steps.map((step, index) => (
                <div
                  key={step.title}
                  role="listitem"
                  className={`relative flex items-start gap-5 ${
                    index === steps.length - 1 ? "" : "pb-8"
                  }`}
                >
                  {/* Step icon */}
                  <div
                    className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-[2.5px] bg-white text-[1.1rem] shadow-[0_0_0_6px_rgba(124,58,237,0.07)] ${
                      step.green
                        ? "border-emerald-500 shadow-[0_0_0_6px_rgba(16,185,129,0.07)]"
                        : "border-violet-600"
                    }`}
                    aria-hidden="true"
                  >
                    {step.icon}
                  </div>

                  {/* Step content */}
                  <div className="min-w-0">
                    <h4 className="mb-1.5 mt-1.5 text-base font-bold text-slate-900">
                      {step.title}
                    </h4>

                    <p className="text-[0.86rem] leading-[1.65] text-slate-500">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — SCHEDULE VISUAL */}
          <div className="relative overflow-hidden rounded-[20px] bg-[#0B1020] p-6 sm:p-8">
            {/* Background glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-[200px] w-[200px] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.18),transparent)]"
            />

            <div className="relative z-10">
              {/* Schedule block */}
              <div className="mb-3.5 rounded-[14px] border border-white/[0.09] bg-white/[0.05] p-5">
                <div className="mb-3 text-xs font-bold uppercase tracking-[0.08em] text-white/40">
                  Your Flexible Schedule
                </div>

                {/* Monday */}
                <div className="flex items-center justify-between border-b border-white/[0.05] py-2">
                  <span className="text-[0.83rem] font-semibold text-white">
                    Monday
                  </span>

                  <span className="text-[0.8rem] text-white/45">
                    7:00 PM – 9:00 PM
                  </span>
                </div>

                {/* Wednesday */}
                <div className="flex items-center justify-between border-b border-white/[0.05] py-2">
                  <span className="text-[0.83rem] font-semibold text-white">
                    Wednesday
                  </span>

                  <span className="text-[0.8rem] text-white/45">
                    7:00 PM – 9:00 PM
                  </span>
                </div>

                {/* Saturday */}
                <div className="flex items-center justify-between border-b border-white/[0.05] py-2">
                  <span className="text-[0.83rem] font-semibold text-white">
                    Saturday
                  </span>

                  <span className="text-[0.8rem] text-white/45">
                    10:00 AM – 1:00 PM
                  </span>
                </div>

                {/* Sunday */}
                <div className="flex items-center justify-between py-2">
                  <span className="text-[0.83rem] font-semibold text-white">
                    Sunday
                  </span>

                  <span className="rounded-full bg-violet-500/20 px-2 py-0.5 text-[0.68rem] font-bold text-violet-300">
                    PROJECT DAY
                  </span>
                </div>
              </div>

              {/* LMS note */}
              <div className="flex items-start gap-2.5 rounded-lg border border-emerald-500/20 bg-emerald-500/[0.08] p-3.5">
                <span className="shrink-0 text-xl">📱</span>

                <p className="m-0 text-[0.82rem] leading-[1.6] text-white/60">
                  Every live session is recorded and uploaded to the LMS within
                  hours. Missed a class because of work? Catch up whenever your
                  schedule allows.
                </p>
              </div>

              {/* Additional info */}
              <div className="mt-5">
                <div className="mb-2 text-xs font-bold uppercase tracking-[0.08em] text-white/40">
                  Built For Working Professionals
                </div>

                <p className="text-sm leading-6 text-white/55">
                  No career break. No rigid weekday schedule. Learn,
                  practice, build projects and transition into Python and AI
                  roles while continuing your current job.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}