const personas = [
  {
    icon: "🎓",
    title: "Fresh Graduates Who Didn't Get Campus Placement",
    description:
      "Your campus placement season is over and the numbers didn't go the way you expected. Corporate Pro gives you a structured way to build real skills, earn an internship certificate, and reach companies through a placement team — not through cold applications alone.",
  },
  {
    icon: "🔄",
    title: "Non-IT Graduates Wanting to Enter Tech",
    description:
      "You studied commerce, arts, or a non-CS engineering branch and everyone around you is pivoting to tech. The good news: roughly half the students who join Mind2i programs come from non-IT backgrounds. The curriculum starts from zero. Your degree matters less than your commitment to learn.",
  },
  {
    icon: "⏱️",
    title: "Final Year Students Who Want a Head-Start",
    description:
      "You're still in college but you can already see placement season coming. Starting Corporate Pro now means you'll arrive at interviews with a working portfolio and internship experience while your peers are still preparing their resumes.",
  },
  {
    icon: "📋",
    title: "Graduates Who've Been Job-Hunting Without Results",
    description:
      "You've sent applications. You've had a few interviews that didn't convert. The pattern is usually the same: companies want evidence of skills, not just a degree. Corporate Pro gives you that evidence — three real projects, an internship record, and mock interview preparation against actual company patterns.",
  },
];

export default function CorporateProPersona() {
  return (
    <section
      id="about"
      aria-labelledby="persona-h2"
      className="bg-[var(--offwhite)] py-20 sm:py-24"
    >
      {/* <div className="container mx-auto px-4"> */}
      <div className="mx-auto w-full max-w-[1200px] px-6">
        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="mb-3 text-sm font-bold uppercase tracking-wider text-[var(--amber)]">
            Who This Is For
          </div>

          <h2
            id="persona-h2"
            className="mb-4 text-3xl font-bold text-black sm:text-4xl"
          >
            You've Graduated.{" "}
            <em className="not-italic text-[var(--amber)]">
              Now What?
            </em>
          </h2>

          <p className="text-base leading-7 text-slate-600">
            Corporate Pro was built for one specific moment — the gap between
            holding a degree and landing the job that justifies it. If any of
            the four profiles below sounds familiar, this program was designed
            around your situation.
          </p>
        </div>

        {/* Persona Grid */}
        <div className="grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-4">
          {personas.map((persona) => (
            <article
              key={persona.title}
              className="rounded-[var(--radius)] border-[1.5px] border-[var(--border-light)] bg-white p-[26px] transition-[border-color,box-shadow] duration-200 hover:border-[var(--amber)] hover:shadow-[var(--shadow-card)]"
            >
              {/* Icon */}
              <div
                className="mb-[14px] flex h-[46px] w-[46px] items-center justify-center rounded-xl bg-[var(--amber-pale)] text-[1.4rem]"
                aria-hidden="true"
              >
                {persona.icon}
              </div>

              {/* Title */}
              <h3 className="mb-[7px] text-base font-bold text-slate-900">
                {persona.title}
              </h3>

              {/* Description */}
              <p className="text-[0.86rem] leading-[1.65] text-slate-600">
                {persona.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}