export default function IndustryProPlacement() {
  const stats = [
    {
      number: "50+",
      description: "Hiring Company Partners",
    },
    {
      number: "1,000+",
      description: "Career Transitions Completed",
    },
    {
      number: "₹4–14L",
      description: "Salary Range — Python & AI Roles",
    },
    {
      number: "6–9 Mo",
      description: "Avg. Time to Career Transition",
    },
  ];

  const companies = [
    "TCS",
    "Infosys",
    "Wipro",
    "Accenture",
    "IBM",
    "Deloitte",
    "Capgemini",
    "HCL",
    "Cognizant",
    "Microsoft",
    "Amazon",
    "Google",
    "Bosch",
    "Siemens",
    "Standard Chartered",
    "Verizon",
    "General Motors",
    "Dell",
    "Unilever",
    "+ 30 More",
  ];

  return (
    <section
      id="placement"
      aria-labelledby="place-h2"
      className="bg-[#F8FAFC] py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-violet-600">
            Career Outcomes
          </div>

          <h2
            id="place-h2"
            className="mb-4 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl"
          >
            Where Industry Pro Professionals{" "}
            <em className="not-italic text-violet-600">
              Move To
            </em>
          </h2>

          <p className="text-[0.95rem] leading-7 text-slate-500">
            Our alumni have made career transitions from support to
            development, from non-IT to AI analytics, and from manual testing
            to full stack engineering — at companies across Bangalore and
            beyond.
          </p>
        </div>

        {/* Placement Stats */}
        <div
          role="list"
          aria-label="Career outcome statistics"
          className="mb-14 grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-4"
        >
          {stats.map((stat) => (
            <div
              key={stat.number}
              role="listitem"
              className="rounded-2xl border-[1.5px] border-slate-200 bg-white p-[22px] text-center"
            >
              <div className="mb-1.5 text-[1.9rem] font-extrabold leading-none text-violet-600">
                {stat.number}
              </div>

              <div className="text-[0.83rem] text-slate-500">
                {stat.description}
              </div>
            </div>
          ))}
        </div>

        {/* Companies Label */}
        <p className="mb-6 text-center text-[0.74rem] font-bold uppercase tracking-[0.1em] text-slate-500">
          Our Alumni Have Transitioned Into Roles At
        </p>

        {/* Companies */}
        <div
          role="list"
          aria-label="Companies hiring Mind2i alumni"
          className="flex flex-wrap justify-center gap-[11px]"
        >
          {companies.map((company) => (
            <span
              key={company}
              role="listitem"
              className="rounded-lg border-[1.5px] border-slate-200 bg-white px-[18px] py-2 text-[0.84rem] font-bold text-slate-500 transition-all duration-200 hover:border-violet-600 hover:bg-violet-600/[0.04] hover:text-violet-800"
            >
              {company}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}