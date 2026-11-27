export default function Projects() {
  const projects = [
    {
      title: "Hospital Management System",
      icon: "🏥",
      tech: ["Python", "Django", "PostgreSQL", "React"],
      gradient: "from-slate-900 to-slate-700",
      github: "#",
      demo: "#",
    },
    {
      title: "AI Resume Analyser",
      icon: "🤖",
      tech: ["Python", "NLP", "Streamlit", "OpenAI API"],
      gradient: "from-indigo-950 to-indigo-700",
      github: "#",
      demo: "#",
    },
    {
      title: "Sales Analytics Dashboard",
      icon: "📊",
      tech: ["Power BI", "Python", "SQL", "Pandas"],
      gradient: "from-green-900 to-green-700",
      github: "#",
      demo: "#",
    },
    {
      title: "AI Chatbot Assistant",
      icon: "💬",
      tech: ["Python", "Flask", "NLP", "React"],
      gradient: "from-stone-900 to-stone-700",
      github: "#",
      demo: "#",
    },
    {
      title: "Food Delivery App",
      icon: "🍕",
      tech: ["React", "Node.js", "MongoDB", "Redux"],
      gradient: "from-red-950 to-red-800",
      github: "#",
      demo: "#",
    },
    {
      title: "Movie Recommendation Engine",
      icon: "🎬",
      tech: ["Python", "ML", "Scikit-learn", "FastAPI"],
      gradient: "from-sky-900 to-sky-700",
      github: "#",
      demo: "#",
    },
  ];

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="bg-slate-100 py-20"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center">
          <div className="inline-block text-sm font-semibold uppercase tracking-wider text-blue-600">
            What You Will Build
          </div>

          <h2
            id="projects-heading"
            className="mt-3 text-4xl font-extrabold text-slate-900"
          >
            Projects your interviewer will actually open
          </h2>

          <p className="mt-4 max-w-3xl mx-auto text-slate-500">
            Every project goes on your GitHub. These six are the ones our
            placed students mention most when asked what got them the call-back.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <article
              key={index}
              className="overflow-hidden rounded-2xl bg-white shadow-sm border border-slate-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Icon Header */}
              <div
                className={`flex h-36 items-center justify-center bg-gradient-to-br ${project.gradient} text-6xl`}
              >
                {project.icon}
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900">
                  {project.title}
                </h3>

                {/* Tech Stack */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="mt-6 flex gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1"
                  >
                    <button className="w-full rounded-lg border border-slate-300 py-2 font-medium text-slate-700 transition hover:border-blue-600 hover:text-blue-600">
                      GitHub
                    </button>
                  </a>

                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1"
                  >
                    <button className="w-full rounded-lg bg-blue-600 py-2 font-medium text-white transition hover:bg-blue-700">
                      Live Demo
                    </button>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}