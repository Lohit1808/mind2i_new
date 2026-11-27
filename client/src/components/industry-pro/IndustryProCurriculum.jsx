export default function IndustryProCurriculum() {
  const modules = [
    {
      icon: "🐍",
      title: "Python — Core to Advanced",
      tags: [
        "Core & OOP",
        "Advanced Python",
        "Data Structures",
        "DSA Essentials",
      ],
    },
    {
      icon: "⚙️",
      title: "Backend & Full Stack Development",
      tags: [
        "Django & Flask",
        "FastAPI",
        "React.js",
        "REST APIs",
        "PostgreSQL & MongoDB",
      ],
    },
    {
      icon: "📊",
      title: "Data Analytics & Visualisation",
      tags: [
        "Pandas & NumPy",
        "Power BI",
        "Data Storytelling",
        "Statistical Analysis",
      ],
    },
    {
      icon: "🤖",
      title: "Machine Learning & Deep Learning",
      tags: [
        "ML Algorithms",
        "Deep Learning",
        "NLP",
        "Computer Vision",
      ],
    },
    {
      icon: "✨",
      title: "Generative AI & Agentic AI",
      tags: [
        "Generative AI",
        "LangChain",
        "Agentic AI",
        "Prompt Engineering",
        "RAG Systems",
      ],
    },
    {
      icon: "🚢",
      title: "Career Transition & Interview Prep",
      tags: [
        "Resume Rebuild",
        "LinkedIn Optimisation",
        "Technical Interviews",
        "Aptitude Training",
      ],
    },
  ];

  return (
    <section
      id="curriculum"
      aria-labelledby="curr-h2"
      className="bg-white py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-violet-600">
            Full Curriculum
          </div>

          <h2
            id="curr-h2"
            className="mb-4 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl"
          >
            Every Module Chosen for{" "}
            <em className="not-italic text-violet-600">
              One Reason — Hiring
            </em>
          </h2>

          <p className="text-[0.95rem] leading-7 text-slate-500">
            The topics in Industry Pro map directly to what companies are
            testing for in Python developer, data analyst, and AI engineer
            interviews in 2026. Nothing is taught because it's interesting.
            Everything is taught because it's evaluated.
          </p>
        </div>

        {/* Curriculum Grid */}
        <div className="grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((module) => (
            <article
              key={module.title}
              className="rounded-2xl border-[1.5px] border-slate-200 bg-[#F8FAFC] p-[26px] transition-all duration-200 hover:border-violet-600 hover:bg-white hover:shadow-[0_10px_35px_rgba(15,23,42,0.08)]"
            >
              {/* Icon */}
              <div
                aria-hidden="true"
                className="mb-[11px] text-[1.75rem]"
              >
                {module.icon}
              </div>

              {/* Title */}
              <h3 className="mb-[13px] text-[0.97rem] font-bold leading-6 text-slate-900">
                {module.title}
              </h3>

              {/* Tags */}
              <div className="flex flex-wrap gap-[7px]">
                {module.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-violet-600/[0.07] px-2.5 py-1 text-[0.74rem] font-semibold text-violet-800"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}