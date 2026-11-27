"use client";

const personas = [
  {
    icon: "👨‍💻",
    title: "Engineering Students",
    description:
      "Supplement your degree with real skills, live projects, and a paid internship that gives you an edge at campus placements.",
    fit: "Perfect fit",
  },
  {
    icon: "🎓",
    title: "Recent Graduates",
    description:
      "Stuck in the experience paradox? Our placement network directly connects you with 150+ hiring partners — no cold applying.",
    fit: "Perfect fit",
  },
  {
    icon: "🔄",
    title: "Career Switchers",
    description:
      "From banking, BPO, teaching, or any non-tech field — we start from absolute basics and take you to job-ready in 4–6 months.",
    fit: "Perfect fit",
  },
  {
    icon: "💼",
    title: "Working Professionals",
    description:
      "Upgrade your skills with weekend/evening batches. Add AI and cloud to your profile without leaving your current job.",
    fit: "Great fit",
  },
  {
    icon: "📚",
    title: "Non-Engineering Graduates",
    description:
      "Commerce, arts, science—it doesn't matter. Learn from scratch and become job-ready with practical training and placement support.",
    fit: "Great fit",
  },
  {
    icon: "🚀",
    title: "Entrepreneurs & Freelancers",
    description:
      "Build AI-powered products or add high-value tech skills to charge premium rates. Learn what the market is actually paying for.",
    fit: "Great fit",
  },
];

export default function WhoIsThisFor() {
  return (
    <section className="bg-slate-50 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-block bg-blue-100 text-blue-700 font-semibold px-4 py-2 rounded-full text-sm">
            Is This For Me?
          </span>

          <h2 className="mt-5 text-4xl font-bold text-slate-900">
            Mind2i is Built for People Like You
          </h2>

          <p className="mt-4 text-gray-600 text-lg">
            Whether you're starting from scratch or switching careers, we have
            a path that works.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
          {personas.map((item) => (
            <div
              key={item.title}
              className="group relative bg-white border border-slate-200 rounded-2xl p-6 hover:border-blue-600 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              <div className="absolute left-0 top-0 h-full w-1 bg-blue-600 scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-300" />

              <div className="text-3xl mb-4">{item.icon}</div>

              <h3 className="text-lg font-bold text-slate-900">
                {item.title}
              </h3>

              <p className="mt-3 text-gray-600 leading-7">
                {item.description}
              </p>

              <span className="inline-block mt-5 rounded-md bg-blue-50 text-blue-700 text-sm font-semibold px-3 py-1">
                ✓ {item.fit}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}