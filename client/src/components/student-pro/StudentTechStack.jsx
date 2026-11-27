const technologies = [
  { icon: "🐍", name: "Python" },
  { icon: "⚛️", name: "React.js" },
  { icon: "🌐", name: "Django" },
  { icon: "🚀", name: "FastAPI" },
  { icon: "🔗", name: "Node.js" },
  { icon: "🗄️", name: "PostgreSQL" },
  { icon: "🍃", name: "MongoDB" },
  { icon: "📊", name: "Power BI" },
  { icon: "🧠", name: "Machine Learning" },
  { icon: "🔬", name: "Deep Learning" },
  { icon: "✨", name: "Generative AI" },
  { icon: "🔗", name: "LangChain" },
  { icon: "🌿", name: "Flask" },
  { icon: "🗃️", name: "SQL" },
  { icon: "📦", name: "Pandas" },
  { icon: "⚡", name: "Next.js" },
];

export default function StudentTechStack() {
  return (
    <section
      id="tech-stack"
      className="bg-slate-50 py-16 md:py-20"
      aria-labelledby="tech-h2"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}
        <div className="text-center">

          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-blue-600/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-blue-600">
            Tech Stack
          </div>

          <h2
            id="tech-h2"
            className="mb-3 text-3xl font-bold leading-tight tracking-tight text-slate-900 md:text-4xl"
          >
            Tools You Will Be{" "}
            <span className="text-blue-600">
              Proficient In
            </span>
          </h2>

          <p className="mx-auto max-w-2xl text-base leading-7 text-slate-500">
            Every tool below appears in current job descriptions for Python
            developer, full stack engineer, and data analyst roles at
            companies our alumni are now working at.
          </p>

        </div>

        {/* Technology Pills */}
        <div
          className="mt-9 flex flex-wrap justify-center gap-2.5"
          role="list"
          aria-label="Technologies covered in the program"
        >
          {technologies.map((technology) => (
            <div
              key={technology.name}
              role="listitem"
              className="flex items-center gap-1.5 rounded-full border-[1.5px] border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition-all duration-200 hover:border-blue-600 hover:bg-blue-600/[0.04] hover:text-blue-600"
            >
              <span aria-hidden="true">
                {technology.icon}
              </span>

              {technology.name}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}