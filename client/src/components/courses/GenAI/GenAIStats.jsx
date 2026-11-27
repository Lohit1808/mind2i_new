const GenAIStats = () => {
  const stats = [
    {
      number: "2,000+",
      label: "Students Trained",
      sub: "Since 2020, across India",
    },
    {
      number: "95%",
      label: "Placement Rate",
      sub: "Last 3 completed batches",
    },
    {
      number: "3",
      label: "Live AI APIs in Course",
      sub: "OpenAI · Claude · Gemini",
    },
    {
      number: "10 LPA",
      label: "Highest AI Package",
      sub: "Average 4.8 LPA freshers",
    },
  ];

  return (
    <section className="bg-[#0F172A] py-16">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.04] px-4 py-8 text-center"
            >
              {/* Number */}
              <div
                className="mb-2 bg-gradient-to-br from-white to-purple-300 bg-clip-text text-[40px] font-black leading-none tracking-[-1px] text-transparent"
              >
                {stat.number}
              </div>

              {/* Label */}
              <div className="text-[13px] leading-[1.5] text-slate-400">
                {stat.label}
              </div>

              {/* Sub Text */}
              <div className="mt-1 text-[11px] text-slate-600">
                {stat.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GenAIStats;