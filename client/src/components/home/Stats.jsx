export default function Stats() {
  const stats = [
    {
      number: "2,000+",
      title: "Students Trained",
      subtitle: "Since 2020",
    },
    {
      number: "300+",
      title: "Active Learners",
      subtitle: "Right Now",
    },
    {
      number: "95%",
      title: "Placement Rate",
      subtitle: "Across All Courses",
    },
    {
      number: "150+",
      title: "Hiring Partners",
      subtitle: "Nationwide",
    },
    {
      number: "10 LPA",
      title: "Highest Package",
      subtitle: "Achieved",
    },
  ];

  return (
    <section
      id="placements"
      aria-label="Key statistics"
      className="bg-slate-900 py-16"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="rounded-2xl border border-white/10 bg-white/5 p-7 text-center backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:bg-white/10"
            >
              <h2 className="bg-gradient-to-r from-white to-blue-300 bg-clip-text text-4xl font-extrabold text-transparent">
                {stat.number}
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-300">
                <span className="font-semibold text-white">
                  {stat.title}
                </span>
                <br />
                {stat.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}