export default function HowItWorks() {
  const steps = [
    {
      step: 1,
      title: "Programming Fundamentals",
      duration: "Weeks 1–3",
      color: "bg-blue-600",
    },
    {
      step: 2,
      title: "Core Technologies",
      duration: "Weeks 4–8",
      color: "bg-blue-500",
    },
    {
      step: 3,
      title: "Advanced Development",
      duration: "Weeks 9–14",
      color: "bg-violet-600",
    },
    {
      step: 4,
      title: "Industry Projects (25+)",
      duration: "Weeks 15–18",
      color: "bg-cyan-500",
    },
    {
      step: 5,
      title: "Paid Internship",
      duration: "Weeks 19–22",
      color: "bg-emerald-600",
    },
    {
      step: 6,
      title: "Capstone Project",
      duration: "Weeks 23–24",
      color: "bg-amber-600",
    },
    {
      step: 7,
      title: "Placement Preparation",
      duration: "Until Placed",
      color: "bg-red-600",
    },
  ];

  return (
    <section aria-labelledby="timeline-heading" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center">
          <div className="inline-block text-sm font-semibold uppercase tracking-wider text-blue-600">
            How It Works
          </div>

          <h2
            id="timeline-heading"
            className="mt-3 text-4xl font-extrabold text-slate-900"
          >
            From your first line of Python to your first offer letter
          </h2>

          <p className="mt-4 max-w-3xl mx-auto text-slate-500">
            Every step is sequenced so the next one builds directly on the
            last.<br /> Nothing is random, nothing is filler.
          </p>
        </div>

        {/* Timeline */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
          {steps.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-slate-200 bg-white p-6 text-center transition duration-200 hover:-translate-y-1 hover:shadow-xl"
            >
              <div
                className={`mx-auto flex h-12 w-12 items-center justify-center rounded-full text-white font-bold ${item.color}`}
              >
                {item.step}
              </div>

              <h3 className="mt-4 text-base font-bold text-slate-900">
                {item.title}
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                {item.duration}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}