"use client";

const mentors = [
  {
    initials: "PS",
    name: "Priya Sharma",
    role: "AI/ML Engineer",
    company: "Google India",
    experience: "9 years industry exp",
    quote:
      "I focus on making sure you can explain your model’s decisions to a non-technical stakeholder. That’s the skill that lands the job.",
    gradient: "linear-gradient(135deg, #7C3AED, #06B6D4)",
  },
  {
    initials: "RK",
    name: "Rajesh Kumar",
    role: "Senior Data Scientist",
    company: "Amazon Web Services",
    experience: "12 years industry exp",
    quote:
      "Most ML courses teach you to train a model. I teach you to deploy one, monitor it, and fix it when it starts drifting — that’s production.",
    gradient: "linear-gradient(135deg, #2563EB, #7C3AED)",
  },
  {
    initials: "VN",
    name: "Vikram Nair",
    role: "NLP Research Engineer",
    company: "Fractal Analytics",
    experience: "7 years industry exp",
    quote:
      "NLP is not about memorising BERT. It’s about understanding why attention works and when to use which architecture.",
    gradient: "linear-gradient(135deg, #059669, #06B6D4)",
  },
  {
    initials: "AT",
    name: "Anita Thomas",
    role: "Cloud Solutions Architect",
    company: "Microsoft India",
    experience: "8 years industry exp",
    quote:
      "MLOps is the bridge between research and production. I help you cross it — building pipelines that don’t break at 2am.",
    gradient: "linear-gradient(135deg, #DC2626, #F59E0B)",
  },
];

export default function Mentors() {
  return (
    <section id="mentors" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="text-center">
          <p className="mb-2 text-xs font-bold uppercase tracking-[2px] text-blue-600">
            Your Mentors
          </p>

          <h2 className="text-3xl font-black leading-tight tracking-tight text-slate-900 md:text-[38px]">
            The people who will teach you
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 md:text-base">
            Every Mind2i AI trainer worked in the industry before they
            started teaching. They know what hiring managers look for
            because they’ve run technical rounds themselves.
          </p>
        </div>

        {/* Mentors */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {mentors.map((mentor) => (
            <div
              key={mentor.name}
              className="rounded-xl border border-slate-200 bg-white p-6 text-center transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl"
            >
              {/* Avatar */}
              <div
                className="mx-auto mb-3.5 flex h-[68px] w-[68px] items-center justify-center rounded-full font-[Manrope] text-xl font-extrabold text-white"
                style={{
                  background: mentor.gradient,
                }}
              >
                {mentor.initials}
              </div>

              {/* Name */}
              <div className="mb-1 text-[15px] font-extrabold text-slate-900">
                {mentor.name}
              </div>

              {/* Role */}
              <div className="mb-1.5 text-xs text-slate-500">
                {mentor.role}
              </div>

              {/* Company */}
              <div className="mb-2 text-[13px] font-bold text-blue-600">
                {mentor.company}
              </div>

              {/* Experience */}
              <span className="mb-3.5 inline-block rounded-md bg-blue-50 px-2.5 py-1 text-[11px] font-bold text-blue-600">
                {mentor.experience}
              </span>

              {/* Quote */}
              <p className="mb-4 text-xs italic leading-[1.6] text-slate-500">
                “{mentor.quote}”
              </p>

              {/* Buttons */}
              <div className="grid grid-cols-2 gap-2">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-slate-200 bg-white px-2 py-2 text-xs font-semibold text-slate-900 transition-all duration-150 hover:border-[#0077B5] hover:text-[#0077B5]"
                >
                  LinkedIn
                </a>

                <button
                  type="button"
                  className="rounded-lg bg-blue-600 px-2 py-2 text-xs font-bold text-white transition-colors duration-150 hover:bg-blue-700"
                  onClick={() => {
                    // Connect this to your enquiry/modal function
                    console.log(
                      `Book session with ${mentor.name}`
                    );
                  }}
                >
                  Book a Session
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}