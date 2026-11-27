export default function IndustryProTracks() {
  const tracks = [
    {
      label: "Track One",
      title: "Starter Track — Python & Full Stack",
      forText: "For: Non-tech professionals & complete beginners",
      topics: [
        "Python from zero to full stack",
        "Django, REST APIs, React basics",
        "SQL, databases, deployment",
        "Data analytics fundamentals",
        "AI & ML introduction",
      ],
      style: "starter",
    },
    {
      label: "Track Two",
      title: "Builder Track — Python + AI Integration",
      forText: "For: IT professionals & those with Python basics",
      topics: [
        "Advanced Python & system design",
        "Machine learning end-to-end",
        "Deep learning & NLP projects",
        "Generative AI & LangChain",
        "Production-grade AI systems",
      ],
      style: "builder",
    },
    {
      label: "Track Three",
      title: "Expert Track — AI Engineering & GenAI",
      forText: "For: Developers moving fully into AI roles",
      topics: [
        "Agentic AI & multi-model systems",
        "Fine-tuning & model deployment",
        "Vector databases & RAG architecture",
        "AI product development",
        "Senior AI engineer interview prep",
      ],
      style: "expert",
    },
  ];

  const topBorderStyles = {
    starter: "before:bg-gradient-to-r before:from-violet-600 before:to-violet-500",
    builder: "before:bg-gradient-to-r before:from-blue-600 before:to-blue-500",
    expert: "before:bg-gradient-to-r before:from-emerald-500 before:to-emerald-400",
  };

  return (
    <section
      id="tracks"
      aria-labelledby="tracks-h2"
      className="bg-[#F8FAFC] py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-violet-600">
            Learning Tracks
          </div>

          <h2
            id="tracks-h2"
            className="mb-4 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl"
          >
            Start From{" "}
            <em className="not-italic text-violet-600">
              Where You Actually Are
            </em>
          </h2>

          <p className="text-[0.95rem] leading-7 text-slate-500">
            Industry Pro doesn't force every student through the same starting
            point. Your current level is assessed at enrollment and your
            learning plan begins from there.
          </p>
        </div>

        {/* Tracks */}
        <div
          role="list"
          aria-label="Learning tracks"
          className="grid grid-cols-1 gap-[22px] md:grid-cols-2 lg:grid-cols-3"
        >
          {tracks.map((track) => (
            <article
              key={track.label}
              role="listitem"
              className={`relative overflow-hidden rounded-2xl border-[1.5px] border-slate-200 bg-white p-7 transition-all duration-200 hover:border-violet-600 hover:shadow-[0_10px_35px_rgba(15,23,42,0.08)] before:absolute before:left-0 before:right-0 before:top-0 before:h-1 ${topBorderStyles[track.style]}`}
            >
              {/* Track label */}
              <div className="mb-1.5 text-[0.68rem] font-bold uppercase tracking-[0.1em] text-slate-500">
                {track.label}
              </div>

              {/* Track title */}
              <h3 className="mb-3 text-[1.1rem] font-bold leading-6 text-slate-900">
                {track.title}
              </h3>

              {/* Who is this for */}
              <div className="mb-4 rounded-lg bg-violet-100 px-3 py-2.5 text-[0.82rem] font-semibold text-violet-800">
                {track.forText}
              </div>

              {/* Topics */}
              <div className="flex flex-col gap-[7px]">
                {track.topics.map((topic) => (
                  <div
                    key={topic}
                    className="flex items-center gap-2 text-[0.84rem] leading-5 text-slate-500"
                  >
                    <span className="shrink-0 font-bold text-violet-600">
                      →
                    </span>

                    <span>{topic}</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}