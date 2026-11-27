const placementStats = [
  {
    number: "50+",
    description: "Hiring Company Partners",
  },
  {
    number: "1,000+",
    description: "Career Transitions Completed",
  },
  {
    number: "10,000+",
    description: "Students Trained",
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
  "Capgemini",
  "Cognizant",
  "HCL",
  "IBM",
  "Amazon",
  "Google",
  "Microsoft",
  "Bosch",
  "Siemens",
  "Dell",
  "General Motors",
  "Standard Chartered",
  "Unilever",
  "Verizon",
  "NTT",
  "+ 30 More",
];

export default function CorporateProPlacement() {
  return (
    <section
      id="placement"
      aria-labelledby="place-h2"
      className="bg-[#F8FAFC] py-20 sm:py-24"
    >
      {/* <div className="container mx-auto px-4 sm:px-6 lg:px-8"> */}
      <div className="mx-auto w-full max-w-[1200px] px-6">

        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="mb-3 text-sm font-bold uppercase tracking-[0.08em] text-[#F59E0B]">
            Placement Record
          </div>

          <h2
            id="place-h2"
            className="mb-4 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl"
          >
            Companies That Hire{" "}
            <em className="not-italic text-[#F59E0B]">
              Our Graduates
            </em>
          </h2>

          <p className="text-base leading-7 text-slate-600">
            Mind2i alumni are working at these organisations in Python
            developer, junior software engineer, data analyst, and tech
            support roles — across Bangalore and beyond.
          </p>
        </div>

        {/* Placement Statistics */}
        <div
          className="mb-14 grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-4"
          role="list"
          aria-label="Placement statistics"
        >
          {placementStats.map((stat) => (
            <div
              key={stat.number}
              role="listitem"
              className="rounded-[var(--radius)] border-[1.5px] border-slate-200 bg-white p-[22px] text-center"
            >
              <div className="mb-[5px] font-sans text-[1.9rem] font-extrabold leading-none text-[#F59E0B]">
                {stat.number}
              </div>

              <div className="text-[0.83rem] text-slate-500">
                {stat.description}
              </div>
            </div>
          ))}
        </div>

        {/* Companies Label */}
        <p className="mb-6 text-center font-sans text-[0.74rem] font-bold uppercase tracking-[0.1em] text-slate-500">
          Our Alumni Are Currently Working At
        </p>

        {/* Company Pills */}
        <div
          className="flex flex-wrap justify-center gap-[11px]"
          role="list"
          aria-label="Hiring companies"
        >
          {companies.map((company) => (
            <span
              key={company}
              role="listitem"
              className="rounded-lg border-[1.5px] border-slate-200 bg-white px-[18px] py-[9px] text-[0.84rem] font-bold text-slate-500 transition-all duration-200 hover:border-[#F59E0B] hover:bg-[rgba(245,158,11,0.04)] hover:text-[#92400E]"
            >
              {company}
            </span>
          ))}
        </div>

      </div>
    </section>
  );
}