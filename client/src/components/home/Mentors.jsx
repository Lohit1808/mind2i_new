export default function Mentors({ openLeadModal }) {
  const mentors = [
    {
      name: "Rajesh Kumar",
      title: "Senior Data Scientist",
      company: "Amazon",
      experience: "12 Years Experience",
      initials: "RK",
      gradient: "from-slate-900 to-blue-600",
      linkedin: "https://linkedin.com/in/mind2i",
      image: "",
    },
    {
      name: "Priya Sharma",
      title: "AI/ML Engineer",
      company: "Google",
      experience: "9 Years Experience",
      initials: "PS",
      gradient: "from-violet-600 to-blue-600",
      linkedin: "https://linkedin.com/in/mind2i",
      image: "",
    },
    {
      name: "Mohammed Nasser",
      title: "Full Stack Architect",
      company: "Infosys",
      experience: "11 Years Experience",
      initials: "MN",
      gradient: "from-emerald-600 to-cyan-500",
      linkedin: "https://linkedin.com/in/mind2i",
      image: "",
    },
    {
      name: "Anita Thomas",
      title: "Cloud Solutions Architect",
      company: "Microsoft",
      experience: "8 Years Experience",
      initials: "AT",
      gradient: "from-red-600 to-amber-500",
      linkedin: "https://linkedin.com/in/mind2i",
      image: "",
    },
  ];

  return (
    <section
      id="mentors"
      aria-labelledby="mentors-heading"
      className="bg-white py-20"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center">
          <div className="inline-block text-sm font-semibold text-blue-600 uppercase tracking-wider">
            Meet Our Mentors
          </div>

          <h2
            id="mentors-heading"
            className="mt-3 text-4xl font-extrabold text-slate-900"
          >
            Learn from People Doing the Work
          </h2>

          <p className="mt-4 max-w-2xl mx-auto text-slate-500">
            Not full-time teachers. Practitioners with live careers at top
            companies who teach because they care.
          </p>
        </div>

        {/* Mentors Grid */}
        <div className="grid gap-6 mt-14 sm:grid-cols-2 lg:grid-cols-4">
          {mentors.map((mentor, index) => (
            <div
              key={index}
              className="bg-white border border-slate-200 rounded-2xl p-6 text-center transition duration-200 hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Avatar */}
              <div
                className={`w-18 h-18 mx-auto mb-4 rounded-full bg-gradient-to-br ${mentor.gradient} flex items-center justify-center text-white font-extrabold text-xl overflow-hidden`}
              >
                {mentor.image ? (
                  <img
                    src={mentor.image}
                    alt={mentor.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  mentor.initials
                )}
              </div>

              {/* Info */}
              <h3 className="text-[15px] font-bold text-slate-900">
                {mentor.name}
              </h3>

              <p className="text-sm text-slate-500 mt-1">
                {mentor.title}
              </p>

              <p className="text-sm font-semibold text-blue-600 mt-1">
                @ {mentor.company}
              </p>

              <span className="inline-block mt-3 px-3 py-1 text-xs font-medium rounded-md bg-blue-50 text-blue-600">
                {mentor.experience}
              </span>

              {/* Buttons */}
              <div className="flex gap-2 mt-5">
                <a
                  href={mentor.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1"
                >
                  <button className="w-full rounded-lg border border-slate-200 py-2 text-sm font-semibold text-slate-800 hover:border-blue-600 hover:text-blue-600 transition">
                    LinkedIn
                  </button>
                </a>

                <button
                  onClick={openLeadModal}
                  className="flex-1 rounded-lg bg-blue-600 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition"
                >
                  Book Session
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}