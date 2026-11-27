const placementStats = [
  {
    number: "50+",
    description: "Hiring Company Partners",
  },
  {
    number: "1,000+",
    description: "Successful Career Transitions",
  },
  {
    number: "10,000+",
    description: "Students Trained Globally",
  },
  {
    number: "24/7",
    description: "Post-Placement Support",
  },
];

const companies = [
  "TCS",
  "Infosys",
  "Wipro",
  "Accenture",
  "Deloitte",
  "Amazon",
  "Google",
  "IBM",
  "Capgemini",
  "Cognizant",
  "HCL",
  "Microsoft",
  "Bosch",
  "Siemens",
  "Dell",
  "General Motors",
  "Standard Chartered",
  "Unilever",
  "Verizon",
  "+ 30 More",
];

export default function StudentPlacement() {
  return (
    <section
      id="placement"
      className="bg-white py-20 md:py-24"
      aria-labelledby="place-h2"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}
        <div className="mb-12 text-center">

          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-blue-600/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-blue-600">
            Placement Record
          </div>

          <h2
            id="place-h2"
            className="mb-3 text-3xl font-bold leading-tight tracking-tight text-slate-900 md:text-4xl"
          >
            Our Alumni Work at Companies{" "}
            <span className="text-blue-600">
              You Recognise
            </span>
          </h2>

          <p className="mx-auto max-w-2xl text-base leading-7 text-slate-500">
            These are not aspirational logos on a slide. Mind2i alumni are
            actively employed at these organisations in Python developer,
            data analyst, and full stack engineering roles.
          </p>

        </div>

        {/* Placement Statistics */}
        <div
          className="mb-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          role="list"
          aria-label="Placement statistics"
        >
          {placementStats.map((stat) => (
            <div
              key={stat.description}
              role="listitem"
              className="rounded-2xl border-[1.5px] border-slate-200 bg-slate-50 p-6 text-center transition-all duration-200 hover:border-blue-600 hover:bg-white hover:shadow-lg hover:shadow-blue-600/10"
            >
              <div className="mb-1 text-3xl font-extrabold leading-none text-blue-600">
                {stat.number}
              </div>

              <div className="text-sm text-slate-500">
                {stat.description}
              </div>
            </div>
          ))}
        </div>

        {/* Companies Label */}
        <p className="mb-6 text-center text-xs font-bold uppercase tracking-[0.1em] text-slate-500">
          Our Alumni Are Currently Placed At
        </p>

        {/* Companies */}
        <div
          className="flex flex-wrap justify-center gap-2.5"
          role="list"
          aria-label="Hiring companies where alumni are placed"
        >
          {companies.map((company) => (
            <span
              key={company}
              role="listitem"
              className="rounded-lg border-[1.5px] border-slate-200 bg-slate-50 px-4 py-2 text-sm font-bold text-slate-500 transition-all duration-200 hover:border-blue-600 hover:bg-blue-600/[0.04] hover:text-blue-600"
            >
              {company}
            </span>
          ))}
        </div>

      </div>
    </section>
  );
}