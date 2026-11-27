const milestones = [
  {
    icon: "🐍",
    number: "1",
    week: "Week 1–2",
    title: "Foundation Sprint",
    description:
      "Python from scratch, fast. Core syntax, functions, data structures, and your first command-line tool — live, not just watched.",
    features: [
      "Python core & OOP",
      "Daily coding practice",
    ],
    color: "amber",
  },
  {
    icon: "⚙️",
    number: "2",
    week: "Weeks 3–6",
    title: "Build the Stack",
    description:
      "Django, REST APIs, React frontend, SQL databases. You build a full working web app by Week 6 — something you can actually show in an interview.",
    features: [
      "Full stack web app",
      "Deployed live online",
    ],
    color: "blue",
  },
  {
    icon: "🤖",
    number: "3",
    week: "Weeks 7–10",
    title: "AI Integration",
    description:
      "Machine learning basics, generative AI, and integrating an AI feature into your existing project. In 2026, this is what separates one portfolio from another.",
    features: [
      "ML fundamentals",
      "GenAI project feature",
    ],
    color: "blue",
  },
  {
    icon: "🏗️",
    number: "4",
    week: "Weeks 11–14",
    title: "Industry Internship",
    description:
      "Real project work — actual deliverables, team reviews, industry feedback. Not a simulation. The internship certificate you earn here holds up in real interviews.",
    features: [
      "Real project delivery",
      "Internship certificate",
    ],
    color: "blue",
  },
  {
    icon: "🎯",
    number: "5",
    week: "Month 4+",
    title: "Placement Drive",
    description:
      "Resume built around your real projects. Technical mock interviews. Named referrals to 50+ hiring companies. Active support until you receive an offer letter.",
    features: [
      "Direct company referrals",
      "Support until placed",
    ],
    color: "green",
  },
];

export default function CorporateProMilestones() {
  return (
    <section
      id="milestones"
      aria-labelledby="ms-h2"
      className="relative overflow-hidden bg-[#0F172A] py-20 sm:py-24 lg:py-24"
    >
      {/* Background glow */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(245,158,11,0.08)_0%,transparent_60%)]"
        aria-hidden="true"
      />

      {/* <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8"> */}
      <div className="mx-auto w-full max-w-[1200px] px-6">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-3 text-sm font-bold uppercase tracking-[0.08em] text-amber-300">
            The Fast-Track Path
          </div>

          <h2
            id="ms-h2"
            className="mb-4 text-3xl font-bold text-white sm:text-4xl lg:text-[42px]"
          >
            Five Milestones from{" "}
            <em className="not-italic text-amber-300">
              Graduate to IT Professional
            </em>
          </h2>

          <p className="text-base leading-7 text-white/60">
            Every phase is built for speed without cutting corners. You're not
            sitting through lectures — you're building, shipping, and
            presenting work from the very first week.
          </p>
        </div>

        {/* Milestones */}
        <div
          className="relative mt-[60px] grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0"
          role="list"
          aria-label="Program milestones"
        >
          {/* Connecting Line - Desktop */}
          <div
            className="absolute left-[10%] right-[10%] top-9 hidden h-0.5 bg-gradient-to-r from-amber-500 via-blue-600 to-green-500 lg:block"
            aria-hidden="true"
          />

          {milestones.map((milestone) => {
            const isBlue = milestone.color === "blue";
            const isGreen = milestone.color === "green";

            return (
              <div
                key={milestone.number}
                className="relative z-10 flex flex-col items-center px-3 text-center"
                role="listitem"
              >
                {/* Marker */}
                <div
                  className={`
                    relative mb-4 flex h-[72px] w-[72px] shrink-0 items-center
                    justify-center rounded-full border-[2.5px] bg-[#172033]
                    text-[1.6rem]
                    ${
                      isGreen
                        ? "border-green-500 shadow-[0_0_0_7px_rgba(16,185,129,0.08)]"
                        : isBlue
                        ? "border-blue-400 shadow-[0_0_0_7px_rgba(37,99,235,0.08)]"
                        : "border-amber-500 shadow-[0_0_0_7px_rgba(245,158,11,0.08)]"
                    }
                  `}
                  aria-hidden="true"
                >
                  {milestone.icon}

                  {/* Number */}
                  <span
                    className={`
                      absolute -right-[5px] -top-[5px] flex h-5 w-5
                      items-center justify-center rounded-full text-[0.62rem]
                      font-extrabold text-white
                      ${
                        isGreen
                          ? "bg-green-500"
                          : isBlue
                          ? "bg-blue-600"
                          : "bg-amber-500"
                      }
                    `}
                  >
                    {milestone.number}
                  </span>
                </div>

                {/* Week */}
                <span
                  className={`
                    mb-2.5 rounded-full border px-[9px] py-[3px]
                    text-[0.68rem] font-bold uppercase tracking-[0.07em]
                    ${
                      isGreen
                        ? "border-green-500/30 bg-green-500/10 text-green-300"
                        : isBlue
                        ? "border-blue-500/30 bg-blue-500/10 text-blue-300"
                        : "border-amber-500/30 bg-amber-500/[0.12] text-amber-300"
                    }
                  `}
                >
                  {milestone.week}
                </span>

                {/* Title */}
                <h3 className="mb-[7px] text-base font-bold text-white">
                  {milestone.title}
                </h3>

                {/* Description */}
                <p className="text-[0.78rem] leading-[1.6] text-white/50">
                  {milestone.description}
                </p>

                {/* Features */}
                <div className="mt-3 flex w-full flex-col gap-[6px]">
                  {milestone.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-[6px] rounded-md border border-white/[0.06] bg-white/[0.03] px-[9px] py-[5px] text-left text-[0.74rem] text-white/60"
                    >
                      <span
                        className="shrink-0 text-[0.8rem] text-green-500"
                        aria-hidden="true"
                      >
                        ✓
                      </span>

                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}