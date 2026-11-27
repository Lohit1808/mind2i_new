"use client";

const comparisonData = [
  {
    feature: "Live instruction with real-time feedback",
    mind2i: {
      type: "success",
      text: "✓ Every session",
    },
    coursera: {
      type: "danger",
      text: "✗ Pre-recorded",
    },
    bootcamp: {
      type: "warning",
      text: "~ Varies",
    },
  },
  {
    feature: "Trainers with industry experience",
    mind2i: {
      type: "success",
      text: "✓ 7–12 yrs exp",
    },
    coursera: {
      type: "warning",
      text: "~ Academic focus",
    },
    bootcamp: {
      type: "danger",
      text: "✗ Often fresh grads",
    },
  },
  {
    feature: "Paid internship with real deliverables",
    mind2i: {
      type: "success",
      text: "✓ Included",
    },
    coursera: {
      type: "danger",
      text: "✗ Not offered",
    },
    bootcamp: {
      type: "danger",
      text: "✗ Certificate only",
    },
  },
  {
    feature: "Projects deployed to live URLs",
    mind2i: {
      type: "success",
      text: "✓ 6 projects",
    },
    coursera: {
      type: "warning",
      text: "~ Notebooks only",
    },
    bootcamp: {
      type: "warning",
      text: "~ 1–2 demos",
    },
  },
  {
    feature: "Placement support at named companies",
    mind2i: {
      type: "success",
      text: "✓ 150+ partners",
    },
    coursera: {
      type: "danger",
      text: "✗ None",
    },
    bootcamp: {
      type: "warning",
      text: "~ Job board access",
    },
  },
  {
    feature: "Generative AI in core curriculum",
    mind2i: {
      type: "success",
      text: "✓ 3 full modules",
    },
    coursera: {
      type: "warning",
      text: "~ Add-on courses",
    },
    bootcamp: {
      type: "danger",
      text: "✗ Not covered",
    },
  },
  {
    feature: "Small batch size — personal attention",
    mind2i: {
      type: "success",
      text: "✓ Max 20 students",
    },
    coursera: {
      type: "danger",
      text: "✗ Open enrolment",
    },
    bootcamp: {
      type: "warning",
      text: "~ 30–50 students",
    },
  },
];

const statusStyles = {
  success: "font-bold text-emerald-600",
  danger: "text-red-500",
  warning: "text-amber-500",
};

export default function AIComparison() {
  return (
    <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1260px]">
        {/* Section Heading */}
        <div className="text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-blue-600">
            Why Choose Mind2i
          </p>

          <h2 className="font-['Manrope'] text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px]">
            Mind2i vs other AI training options
          </h2>
        </div>

        {/* Desktop Table */}
        <div className="mt-10 hidden overflow-hidden rounded-xl border border-slate-200 md:block">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="border-b-2 border-slate-200 bg-slate-50 px-5 py-4 text-left text-[13px] font-bold tracking-wide text-slate-500">
                    What to compare
                  </th>

                  <th className="border-b-2 border-slate-200 bg-slate-900 px-5 py-4 text-left text-[13px] font-bold tracking-wide text-white">
                    Mind2i
                  </th>

                  <th className="border-b-2 border-slate-200 bg-slate-50 px-5 py-4 text-left text-[13px] font-bold tracking-wide text-slate-500">
                    Coursera / YouTube
                  </th>

                  <th className="border-b-2 border-slate-200 bg-slate-50 px-5 py-4 text-left text-[13px] font-bold tracking-wide text-slate-500">
                    Generic bootcamps
                  </th>
                </tr>
              </thead>

              <tbody>
                {comparisonData.map((row, index) => (
                  <tr
                    key={row.feature}
                    className="transition-colors hover:bg-slate-50"
                  >
                    {/* Feature */}
                    <td
                      className={`px-5 py-4 text-sm text-slate-700 ${
                        index !== comparisonData.length - 1
                          ? "border-b border-slate-200"
                          : ""
                      }`}
                    >
                      {row.feature}
                    </td>

                    {/* Mind2i */}
                    <td
                      className={`bg-blue-50 px-5 py-4 text-sm font-bold text-slate-900 ${
                        index !== comparisonData.length - 1
                          ? "border-b border-slate-200"
                          : ""
                      }`}
                    >
                      <span className={statusStyles[row.mind2i.type]}>
                        {row.mind2i.text}
                      </span>
                    </td>

                    {/* Coursera */}
                    <td
                      className={`px-5 py-4 text-sm ${
                        index !== comparisonData.length - 1
                          ? "border-b border-slate-200"
                          : ""
                      }`}
                    >
                      <span className={statusStyles[row.coursera.type]}>
                        {row.coursera.text}
                      </span>
                    </td>

                    {/* Bootcamp */}
                    <td
                      className={`px-5 py-4 text-sm ${
                        index !== comparisonData.length - 1
                          ? "border-b border-slate-200"
                          : ""
                      }`}
                    >
                      <span className={statusStyles[row.bootcamp.type]}>
                        {row.bootcamp.text}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile Version */}
        <div className="mt-10 space-y-4 md:hidden">
          {comparisonData.map((row) => (
            <div
              key={row.feature}
              className="overflow-hidden rounded-xl border border-slate-200"
            >
              {/* Feature */}
              <div className="bg-slate-50 px-4 py-3">
                <p className="text-sm font-bold text-slate-900">
                  {row.feature}
                </p>
              </div>

              <div className="grid grid-cols-1 divide-y divide-slate-200">
                {/* Mind2i */}
                <div className="flex items-center justify-between bg-blue-50 px-4 py-3">
                  <span className="text-sm font-bold text-slate-900">
                    Mind2i
                  </span>

                  <span className={statusStyles[row.mind2i.type]}>
                    {row.mind2i.text}
                  </span>
                </div>

                {/* Coursera */}
                <div className="flex items-center justify-between px-4 py-3">
                  <span className="text-sm font-medium text-slate-600">
                    Coursera / YouTube
                  </span>

                  <span className={statusStyles[row.coursera.type]}>
                    {row.coursera.text}
                  </span>
                </div>

                {/* Bootcamp */}
                <div className="flex items-center justify-between px-4 py-3">
                  <span className="text-sm font-medium text-slate-600">
                    Generic bootcamps
                  </span>

                  <span className={statusStyles[row.bootcamp.type]}>
                    {row.bootcamp.text}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}