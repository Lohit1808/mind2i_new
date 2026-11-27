const stories = [
  {
    initials: "PK",
    name: "Priya K.",
    role: "Associate Developer — Cognizant",
    text: `"I was a B.Com graduate who wanted to switch to IT but couldn't get a single callback. After Corporate Pro I had three real Python projects and an internship certificate. That changed everything — I got placed at Cognizant within six weeks of finishing the program."`,
  },
  {
    initials: "VN",
    name: "Vinay N.",
    role: "Junior Python Developer — HCL",
    text: `"I had a B.E. in Mechanical but zero IT exposure. The instructors here genuinely understand that students like me start from scratch. By Month 3 I was building a Django application from memory. The mock interviews were harder than any real interview I've faced since."`,
  },
  {
    initials: "AS",
    name: "Arjun S.",
    role: "Systems Engineer — TCS",
    text: `"My campus season ended without an offer. A friend who joined Mind2i got placed within two months of completing the program — I enrolled the next day. The placement team here actually knows people at companies. My interview at TCS came through a direct referral from Mind2i, not a job portal."`,
  },
  {
    initials: "NM",
    name: "Neha M.",
    role: "Technology Analyst — Deloitte",
    text: `"I was a BCA graduate who'd been applying for four months with no results. What I was missing wasn't the degree — it was actual project work to show. Corporate Pro fixed that. I went from zero projects to three, plus an internship. Deloitte interviewed me and offered within the same week."`,
  },
];

export default function CorporateProStories() {
  return (
    <section
      id="stories"
      aria-labelledby="stories-h2"
      className="bg-[#0F172A] py-20 sm:py-24"
    >
      {/* <div className="container mx-auto px-4 sm:px-6 lg:px-8"> */}
      <div className="mx-auto w-full max-w-[1200px] px-6">

        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center">

          <div className="mb-3 text-sm font-bold uppercase tracking-[0.08em] text-[#FCD34D]">
            What Graduates Say
          </div>

          <h2
            id="stories-h2"
            className="mb-4 text-3xl font-bold leading-tight text-white sm:text-4xl"
          >
            Results from Graduates{" "}
            <em className="not-italic text-[#FCD34D]">
              Like You
            </em>
          </h2>

          <p className="text-base leading-7 text-white/[0.48]">
            These students came in as fresh graduates with no IT job
            experience. Here's what changed.
          </p>
        </div>

        {/* Stories Grid */}
        <div className="grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-4">
          {stories.map((story) => (
            <article
              key={story.name}
              className="rounded-[var(--radius)] border border-white/[0.08] bg-white/[0.04] p-[26px] transition-all duration-200 hover:border-[rgba(245,158,11,0.3)] hover:bg-white/[0.065]"
            >
              {/* Stars */}
              <div
                className="mb-[13px] text-[0.88rem] tracking-[2px] text-[#F59E0B]"
                aria-label="5 out of 5 stars"
              >
                ★★★★★
              </div>

              {/* Testimonial */}
              <p className="mb-[18px] text-[0.87rem] leading-[1.72] text-white/[0.72]">
                {story.text}
              </p>

              {/* Author */}
              <div className="flex items-center gap-[11px]">

                {/* Avatar */}
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#F59E0B] to-[#2563EB] text-[0.95rem] font-bold text-white"
                  aria-hidden="true"
                >
                  {story.initials}
                </div>

                {/* Author Info */}
                <div>
                  <div className="font-sans text-[0.88rem] font-bold text-white">
                    {story.name}
                  </div>

                  <div className="text-[0.75rem] text-white/[0.4]">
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