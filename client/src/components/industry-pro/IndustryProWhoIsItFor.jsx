export default function IndustryProWhoIsItFor() {
  const personas = [
    {
      icon: "🔧",
      title: "IT Professionals in Support or Testing Roles",
      description:
        "You're already inside a tech company. You see the Python developers and AI engineers around you earning significantly more and moving faster. Industry Pro gives you the skills to make that internal shift — or to move to a company where your new stack is valued at a higher level.",
    },
    {
      icon: "🔄",
      title: "Non-IT Professionals Making a Career Switch",
      description:
        "Finance, HR, operations, marketing — you're analytically sharp but the field isn't moving the way you need it to. Python and data analytics can be your bridge. Industry Pro is designed for people who think clearly but haven't yet written code. That gap closes faster than most people expect.",
    },
    {
      icon: "🧠",
      title: "Developers Who Want to Move Into AI",
      description:
        "You already know Python basics — or another language — and you want to go deeper into machine learning, generative AI, and AI engineering. Industry Pro's advanced track is built specifically for people who already code and want to add AI capabilities to their professional profile.",
    },
    {
      icon: "↩️",
      title: "Professionals Returning After a Career Break",
      description:
        "Whether it was family, health, or circumstance — returning to work after a gap is harder than it should be. Industry Pro gives you a structured, dated portfolio of real Python and AI projects so your skills timeline speaks louder than the gap on your resume.",
    },
  ];

  return (
    <section
      id="about"
      aria-labelledby="persona-h2"
      className="bg-[#F8FAFC] py-20 sm:py-24"
    >
      {/* Same page-width structure with left/right spacing */}
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-violet-600">
            Who This Is For
          </div>

          <h2
            id="persona-h2"
            className="mb-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
          >
            Four Professionals.{" "}
            <em className="not-italic text-violet-600">
              One Program.
            </em>
          </h2>

          <p className="text-[0.95rem] leading-7 text-slate-500">
            Industry Pro is built for people who are already working — or
            returning to work — and need a structured, time-respecting way to
            move into Python and AI roles. Four profiles in particular join
            this program repeatedly.
          </p>
        </div>

        {/* Persona Cards */}
        <div className="grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-4">
          {personas.map((persona) => (
            <article
              key={persona.title}
              className="rounded-2xl border-[1.5px] border-slate-200 bg-white p-[26px] transition-all duration-200 hover:border-violet-600 hover:shadow-[0_10px_35px_rgba(15,23,42,0.08)]"
            >
              {/* Icon */}
              <div className="mb-[14px] flex h-[46px] w-[46px] items-center justify-center rounded-xl bg-violet-100 text-[1.4rem]">
                {persona.icon}
              </div>

              {/* Title */}
              <h3 className="mb-[7px] text-base font-bold leading-6 text-slate-900">
                {persona.title}
              </h3>

              {/* Description */}
              <p className="text-[0.86rem] leading-[1.65] text-slate-500">
                {persona.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}