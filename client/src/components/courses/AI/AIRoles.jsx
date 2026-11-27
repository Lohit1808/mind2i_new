export default function AIRoles() {
  const roles = [
    {
      icon: "🧠",
      title: "Machine Learning Engineer",
      salary: "₹6–15 LPA",
      description:
        "Build and productionise ML models. The most common AI hiring role in Bangalore.",
    },
    {
      icon: "💬",
      title: "NLP Engineer",
      salary: "₹7–18 LPA",
      description:
        "Chatbots, sentiment analysis, document AI. Fastest-growing AI specialisation in India.",
    },
    {
      icon: "👁️",
      title: "Computer Vision Engineer",
      salary: "₹8–16 LPA",
      description:
        "Image recognition, medical imaging, quality inspection, autonomous systems.",
    },
    {
      icon: "🤖",
      title: "AI/ML Analyst",
      salary: "₹4–8 LPA",
      description:
        "The entry point. Run experiments, evaluate models, translate business needs into ML problems.",
    },
    {
      icon: "📊",
      title: "Data Scientist",
      salary: "₹6–14 LPA",
      description:
        "Statistical modelling, A/B testing, ML-backed decisions. High demand in fintech and e-commerce.",
    },
    {
      icon: "⚙️",
      title: "MLOps Engineer",
      salary: "₹8–18 LPA",
      description:
        "Deploy, monitor, and scale ML systems. Sits at the intersection of ML and DevOps — rare and well-paid.",
    },
  ];

  return (
    <section className="bg-white py-20">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-6 lg:px-8">

        {/* Heading */}
        <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[2px] text-blue-600">
          What You Can Become
        </p>

        <h2 className="mb-3.5 max-w-[850px] text-[32px] font-black leading-[1.1] tracking-[-1.2px] text-[#0F172A] sm:text-[38px]">
          6 AI/ML roles companies are actively hiring for in Bangalore
        </h2>

        <p className="max-w-[560px] text-base leading-[1.7] text-slate-500">
          The AI job market is not a future prediction — it&apos;s happening
          now. These are the specific roles our students are landing.
        </p>

        {/* AI Roles Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {roles.map((role) => (
            <div
              key={role.title}
              className="group rounded-xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-blue-600 hover:shadow-[0_8px_32px_rgba(37,99,235,.10)]"
            >
              {/* Icon */}
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl">
                {role.icon}
              </div>

              {/* Role Title */}
              <div className="mb-2 text-base font-bold text-[#0F172A]">
                {role.title}
              </div>

              {/* Salary */}
              <div className="mb-3 text-sm font-bold text-blue-600">
                {role.salary}
              </div>

              {/* Description */}
              <p className="text-[13px] leading-[1.65] text-slate-500">
                {role.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}