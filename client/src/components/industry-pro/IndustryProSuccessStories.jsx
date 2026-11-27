export default function IndustryProSuccessStories() {
  const stories = [
    {
      initials: "RK",
      name: "Rahul K.",
      role: "Python Developer — Standard Chartered",
      transition: "IT Support → Developer",
      text: "I spent four years in IT support at a major bank. I watched Python developers around me get promotions while I was stuck. Industry Pro took me from knowing nothing about Python to building a REST API project within three months. My manager noticed — and I moved to a developer role internally.",
    },
    {
      initials: "MP",
      name: "Meghna P.",
      role: "Data Analyst — Deloitte",
      transition: "Accountant → Data Analyst",
      text: "I was an accountant who kept hearing about data analytics jobs paying double what I was earning. Industry Pro's weekend schedule was the only reason I could do this alongside work. Six months later I had a data analyst offer from Deloitte. I never thought I'd say that as an accountant.",
    },
    {
      initials: "SA",
      name: "Sunita A.",
      role: "AI Associate — IBM",
      transition: "Career Break → AI Role",
      text: "I took a two-year career break and was terrified about returning. My resume had a gap and outdated skills. Industry Pro gave me three real Python and generative AI projects to show. When I interviewed at IBM, the projects were all they asked about. The gap never came up.",
    },
    {
      initials: "DV",
      name: "Dinesh V.",
      role: "AI Engineer — Bosch",
      transition: "Java Developer → AI Engineer",
      text: "I was a mid-level Java developer who wanted to move into AI before the market made me obsolete. The Expert Track at Industry Pro is genuinely challenging — it's not padded. Six months in I was building a RAG-based AI system, and now I'm an AI engineer at Bosch. The salary jump was 60%.",
    },
  ];

  return (
    <section
      id="stories"
      aria-labelledby="stories-h2"
      className="bg-[#0B1120] py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-violet-300">
            Career Transition Stories
          </div>

          <h2
            id="stories-h2"
            className="mb-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl"
          >
            Real Professionals.{" "}
            <em className="not-italic text-violet-300">
              Real Transitions.
            </em>
          </h2>

          <p className="text-[0.95rem] leading-7 text-white/60">
            These were working people with real jobs, real schedules, and real
            doubts about whether a career switch was possible. Here is what
            happened.
          </p>
        </div>

        {/* Stories */}
        <div className="grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-4">
          {stories.map((story) => (
            <article
              key={story.initials}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-[26px] transition-all duration-200 hover:border-violet-500/35 hover:bg-white/[0.065]"
            >
              {/* Stars */}
              <div
                className="mb-[13px] text-[0.88rem] tracking-[2px] text-violet-300"
                aria-label="5 out of 5 stars"
              >
                ★★★★★
              </div>

              {/* Testimonial */}
              <p className="mb-[18px] text-[0.87rem] leading-[1.72] text-white/[0.72]">
                "{story.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-[11px]">
                <div
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-emerald-500 text-[0.95rem] font-bold text-white"
                >
                  {story.initials}
                </div>

                <div>
                  <div className="text-[0.88rem] font-bold text-white">
                    {story.name}
                  </div>

                  <div className="text-[0.75rem] text-white/40">
                    {story.role}
                  </div>

                  {/* Role Change */}
                  <div className="mt-1.5 inline-flex items-center rounded-full border border-violet-500/25 bg-violet-500/15 px-2 py-[3px] text-[0.68rem] font-semibold text-violet-300">
                    {story.transition}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}