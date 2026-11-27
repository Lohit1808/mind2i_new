const curriculum = [
  {
    icon: "🐍",
    title: "Programming & Core Foundations",
    topics: [
      "Python Core & Advanced",
      "Data Structures",
      "Algorithms (DSA)",
      "SQL Fundamentals",
    ],
  },
  {
    icon: "🖥️",
    title: "Frontend & Web Technologies",
    topics: [
      "HTML & CSS",
      "JavaScript",
      "Bootstrap",
      "React.js",
    ],
  },
  {
    icon: "⚙️",
    title: "Backend & Full Stack Development",
    topics: [
      "Django & Flask",
      "Node.js & Express",
      "REST API & FastAPI",
      "MongoDB",
      "PostgreSQL",
    ],
  },
  {
    icon: "📊",
    title: "Data Analytics & Science",
    topics: [
      "Pandas & NumPy",
      "Data Visualisation",
      "Power BI",
      "Statistical Analysis",
    ],
  },
  {
    icon: "🤖",
    title: "AI, Machine Learning & Deep Learning",
    topics: [
      "Machine Learning",
      "Deep Learning",
      "NLP",
      "Computer Vision",
    ],
  },
  {
    icon: "✨",
    title: "Generative AI & Agentic AI",
    topics: [
      "Generative AI",
      "LangChain",
      "Agentic AI",
      "Prompt Engineering",
    ],
  },
];

export default function StudentCurriculum() {
  return (
    <section
      id="curriculum"
      className="bg-white py-20 md:py-24"
      aria-labelledby="curr-h2"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mb-12 text-center">

          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-blue-600/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-blue-600">
            What You'll Learn
          </div>

          <h2
            id="curr-h2"
            className="mb-3 text-3xl font-bold leading-tight tracking-tight text-slate-900 md:text-4xl"
          >
            A Curriculum Built Around{" "}
            <span className="text-blue-600">
              What Companies Actually Hire For
            </span>
          </h2>

          <p className="mx-auto max-w-2xl text-base leading-7 text-slate-500">
            Every topic was chosen because it appears in job descriptions
            from TCS, Infosys, Wipro, Accenture, Deloitte, Amazon, and
            similar companies hiring Python developers and full stack
            engineers in 2026.
          </p>

        </div>

        {/* Curriculum Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {curriculum.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border-[1.5px] border-slate-200 bg-slate-50 p-6 transition-all duration-200 hover:border-blue-600 hover:bg-white hover:shadow-xl hover:shadow-blue-600/10"
            >

              {/* Icon */}
              <div className="mb-3 text-3xl">
                {item.icon}
              </div>

              {/* Title */}
              <h3 className="mb-3 text-base font-bold leading-snug text-slate-900">
                {item.title}
              </h3>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {item.topics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-full bg-blue-600/[0.07] px-2.5 py-1 text-[12px] font-semibold text-blue-600"
                  >
                    {topic}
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