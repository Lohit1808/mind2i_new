const curriculum = [
  {
    icon: "🐍",
    title: "Python Foundation to Advanced",
    tags: [
      "Core Python",
      "OOP & Advanced",
      "Data Structures",
      "DSA Essentials",
    ],
  },
  {
    icon: "🗄️",
    title: "Databases & SQL",
    tags: [
      "MySQL & SQLite",
      "PostgreSQL",
      "MongoDB",
      "ORM with Django",
    ],
  },
  {
    icon: "⚙️",
    title: "Backend Development",
    tags: [
      "Django",
      "Flask",
      "FastAPI",
      "REST API Design",
    ],
  },
  {
    icon: "🖥️",
    title: "Frontend Essentials",
    tags: [
      "HTML & CSS",
      "JavaScript",
      "React.js Basics",
      "API Integration",
    ],
  },
  {
    icon: "🤖",
    title: "AI & Machine Learning",
    tags: [
      "ML Fundamentals",
      "Pandas & NumPy",
      "Generative AI",
      "LangChain Basics",
    ],
  },
  {
    icon: "🚢",
    title: "Deployment & Career Prep",
    tags: [
      "Git & GitHub",
      "Live Deployment",
      "Resume Building",
      "Mock Interviews",
    ],
  },
];

export default function CorporateProCurriculum() {
  return (
    <section
      id="curriculum"
      aria-labelledby="curr-h2"
      className="bg-white py-20 sm:py-24"
    >
      {/* <div className="container mx-auto px-4 sm:px-6 lg:px-8"> */}
      <div className="mx-auto w-full max-w-[1200px] px-6">

        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="mb-3 text-sm font-bold uppercase tracking-[0.08em] text-[#F59E0B]">
            What You'll Learn
          </div>

          <h2
            id="curr-h2"
            className="mb-4 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl"
          >
            Built Around{" "}
            <em className="not-italic text-[#F59E0B]">
              What IT Interviews Actually Test
            </em>
          </h2>

          <p className="text-base leading-7 text-slate-600">
            The Corporate Pro curriculum is stripped of academic padding.
            Every module covers exactly what hiring managers at TCS, Infosys,
            Wipro, Accenture, Capgemini, and Deloitte are testing for in 2026
            Python developer and junior software engineer interviews.
          </p>
        </div>

        {/* Curriculum Cards */}
        <div className="grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-3">
          {curriculum.map((item) => (
            <article
              key={item.title}
              className="rounded-[var(--radius)] border-[1.5px] border-slate-200 bg-[#F8FAFC] p-[26px] transition-all duration-200 hover:border-[#F59E0B] hover:bg-white hover:shadow-[0_10px_30px_rgba(15,23,42,0.08)]"
            >
              {/* Icon */}
              <div
                className="mb-[11px] text-[1.75rem]"
                aria-hidden="true"
              >
                {item.icon}
              </div>

              {/* Title */}
              <h3 className="mb-[13px] text-[0.97rem] font-bold text-slate-900">
                {item.title}
              </h3>

              {/* Tags */}
              <div className="flex flex-wrap gap-[7px]">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[rgba(245,158,11,0.07)] px-[10px] py-1 text-[0.74rem] font-semibold text-[#92400E]"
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