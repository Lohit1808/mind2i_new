const GenAIPlacement = () => {
  const students = [
    {
      initials: "PS",
      gradient: "from-purple-600 to-cyan-500",
      name: "Priya Sharma",
      role: "AI/ML Engineer — Bangalore",
      from: "Software Developer",
      to: "Google India",
      salary: "Before: ₹6.5 LPA → After: AI/ML Engineer",
      quote:
        "The students who get hired quickly are not the smartest ones — they are the most project-ready ones. That is exactly what this course focuses on. By Week 8 I had something deployable, and that changed every interview I walked into.",
    },
    {
      initials: "VM",
      gradient: "from-emerald-600 to-cyan-500",
      name: "Vijay Menon",
      role: "ML Engineer — Kochi",
      from: "IT Support · 3 yrs",
      to: "IBM",
      salary: "Before: ₹3.2 LPA → After: ₹10 LPA",
      quote:
        "I had been in IT support for 3 years watching ML engineers get paid 3× what I made. The AI course gave me the skills and the confidence to apply for those roles. IBM called within 2 weeks of me applying.",
    },
    {
      initials: "NP",
      gradient: "from-blue-600 to-purple-600",
      name: "Nandini Pillai",
      role: "AI Product Developer — Bangalore",
      from: "Product Manager",
      to: "AI Startup",
      salary:
        "Before: Managing teams → After: Building AI features",
      quote:
        "I came in as a non-developer product manager. By Week 6 I had built a RAG system over our company's internal documents. My employer noticed. I was moved to the AI product team within three months of completing the course.",
    },
  ];

  return (
    <section
      className="bg-white py-16 sm:py-20"
      aria-labelledby="genai-proof-h2"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="mb-3 text-xs font-bold uppercase tracking-[1px] text-purple-600">
            Real Students, Real Results
          </div>

          <h2
            id="genai-proof-h2"
            className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
          >
            AI Course Students Placed at Top Companies
          </h2>

          <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">
            Generative AI is a new enough field that every placement in it
            means something. Here are outcomes from students who came through
            Mind2i's AI programs.
          </p>
        </div>

        {/* Student Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {students.map((student) => (
            <article
              key={student.name}
              className="rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(124,58,237,0.08)]"
            >
              {/* Student Header */}
              <div className="mb-3.5 flex items-center gap-3">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${student.gradient} text-[15px] font-extrabold text-white`}
                >
                  {student.initials}
                </div>

                <div>
                  <div className="text-sm font-bold text-slate-900">
                    {student.name}
                  </div>

                  <div className="mt-0.5 text-xs text-slate-500">
                    {student.role}
                  </div>
                </div>
              </div>

              {/* Journey */}
              <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-md bg-slate-50 px-2.5 py-1 font-medium text-slate-500">
                  {student.from}
                </span>

                <span className="font-bold text-purple-600">→</span>

                <span className="rounded-md bg-purple-600 px-2.5 py-1 font-bold text-white">
                  {student.to}
                </span>
              </div>

              {/* Salary */}
              <div className="mb-2.5 text-[13px] font-bold text-purple-600">
                {student.salary}
              </div>

              {/* Quote */}
              <p className="text-[13px] leading-[1.65] text-slate-500 italic">
                "{student.quote}"
              </p>

              {/* Stars */}
              <div
                className="mt-3.5 text-[13px] tracking-[2px] text-amber-500"
                aria-label="5 star rating"
              >
                ★★★★★
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GenAIPlacement;