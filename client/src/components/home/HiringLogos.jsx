export default function HiringLogos() {
  const companies = [
    "Infosys",
    "Cognizant",
    "Accenture",
    "IBM",
    "TCS",
    "Wipro",
    "Capgemini",
    "EY",
  ];

  return (
    <section
      className="bg-gray-100 border-b border-gray-200 py-6 px-[5%]"
      role="complementary"
      aria-label="Companies hiring Mind2i students"
    >
      <p className="text-center text-[11px] font-bold tracking-[1.5px] uppercase text-slate-500 mb-4">
        Our students work at
      </p>

      <div className="flex flex-wrap items-center justify-center gap-9">
        {companies.map((company) => (
          <div
            key={company}
            className="font-bold text-sm tracking-[0.5px] text-slate-400"
          >
            {company}
          </div>
        ))}
      </div>
    </section>
  );
}