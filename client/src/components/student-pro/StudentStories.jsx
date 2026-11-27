const stories = [
  {
    initials: "LK",
    name: "Lakshman K.",
    role: "System Engineer — Infosys",
    review:
      "I joined at the end of 2nd year with no coding background. By the time my final year placement season started, I had three real Python projects and an internship certificate. That combination got me through Infosys campus recruitment in the very first round.",
  },
  {
    initials: "SR",
    name: "Spoorthi S.R.",
    role: "Oracle Technical Developer — NTT",
    review:
      "My college placed only 40% of our batch through campus. I was in that 40%. I genuinely believe Student Pro made the difference — the mock interviews here were harder than the actual placement tests. I walked in prepared, not nervous.",
  },
  {
    initials: "JU",
    name: "Jaya Sagar U.",
    role: "Associate Analyst — Deloitte",
    review:
      "I thought you needed some coding background to join a program like this. Mind2i really does start from zero. The mentor checks in even when you feel like you're falling behind. I went from no Python knowledge to building a Django project within three months.",
  },
  {
    initials: "RW",
    name: "Rawat S.",
    role: "Tech Support Analyst — Accenture",
    review:
      "I was in 3rd year CSE when I enrolled. The curriculum moves at a good pace — you build things as you go, not just watch videos. By the internship phase I was already comfortable enough to contribute to a backend API on day one. That is what got me noticed.",
  },
];

export default function StudentStories() {
  return (
    <section
      id="stories"
      className="bg-[#0B1736] py-20 md:py-24"
      aria-labelledby="stories-h2"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}
        <div className="mb-12 text-center">

          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-blue-500/20 bg-blue-600/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-blue-300">
            Student Reviews
          </div>

          <h2
            id="stories-h2"
            className="mb-3 text-3xl font-bold leading-tight tracking-tight text-white md:text-4xl"
          >
            What Students Say{" "}
            <span className="text-blue-400">
              After Student Pro
            </span>
          </h2>

          <p className="mx-auto max-w-2xl text-base leading-7 text-white/50">
            Real students, in their own words. We will let the outcomes
            speak for themselves.
          </p>

        </div>

        {/* Stories */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {stories.map((story) => (
            <article
              key={story.name}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-6 transition-all duration-200 hover:border-blue-500/35 hover:bg-white/[0.065]"
            >

              {/* Stars */}
              <div
                className="mb-3 text-sm tracking-[2px] text-yellow-400"
                aria-label="5 out of 5 stars"
              >
                ★★★★★
              </div>

              {/* Review */}
              <p className="mb-5 text-sm leading-7 text-white/70">
                "{story.review}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-emerald-500 text-sm font-bold text-white">
                  {story.initials}
                </div>

                <div>
                  <div className="text-sm font-bold text-white">
                    {story.name}
                  </div>

                  <div className="text-xs text-white/40">
                    {story.role}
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