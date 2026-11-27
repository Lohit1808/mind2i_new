"use client";

const features = [
  {
    icon: "🧑‍💼",
    title: "Industry Expert Mentors",
    description:
      "Learn from working professionals with 5–15 years at Amazon, Google, IBM, and Microsoft — not full-time teachers.",
  },
  {
    icon: "🎥",
    title: "Live Interactive Classes",
    description:
      "Real-time doubt clearing, code reviews, and hands-on sessions every week — not pre-recorded videos you'll never finish.",
  },
  {
    icon: "🚀",
    title: "25+ Real-World Projects",
    description:
      "Every project goes on your GitHub and resume. Interview panels have hired our students based on projects alone.",
  },
  {
    icon: "🏢",
    title: "Paid Internship Included",
    description:
      "Earn ₹5,000–15,000/month while training. Real work experience before your first job interview.",
  },
  {
    icon: "💼",
    title: "Dedicated Placement Cell",
    description:
      "Resume, mock interviews, HR coaching, and direct referrals. We don't stop until you're placed.",
  },
  {
    icon: "🎓",
    title: "Industry Certifications",
    description:
      "Google, AWS, Microsoft, and Mind2i certificates recognized by hiring managers.",
  },
];

export default function WhyMind2i() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-block bg-blue-100 text-blue-700 font-semibold px-4 py-2 rounded-full text-sm">
            Why Mind2i
          </span>

          <h2 className="mt-5 text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
            Not Just a Course.
            <br />
            A Career Transformation.
          </h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white border border-slate-200 rounded-2xl p-7 transition-all duration-300 hover:border-blue-600 hover:shadow-xl hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-2xl mb-5">
                {feature.icon}
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {feature.title}
              </h3>

              <p className="text-gray-600 leading-7">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}