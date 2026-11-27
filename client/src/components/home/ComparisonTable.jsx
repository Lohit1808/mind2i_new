export default function ComparisonTable() {
  const rows = [
    {
      feature: "Live instructor-led classes",
      mind2i: "✓ Daily live",
      scaler: "✓ Live",
      great: "✓ Live",
      self: "✗",
    },
    {
      feature: "Paid internship included",
      mind2i: "✓ ₹5–15K/mo",
      scaler: "✗",
      great: "✗",
      self: "✗",
    },
    {
      feature: "Placement rate",
      mind2i: "95%",
      scaler: "~85%",
      great: "~80%",
      self: "—",
    },
    {
      feature: "Real projects (GitHub)",
      mind2i: "✓ 25+ projects",
      scaler: "✓",
      great: "Partial",
      self: "Self-managed",
    },
    {
      feature: "Industry mentors (working pros)",
      mind2i: "✓ Amazon, IBM, Google",
      scaler: "✓",
      great: "Partial",
      self: "✗",
    },
    {
      feature: "0% EMI available",
      mind2i: "✓ Up to 12 mo",
      scaler: "✓",
      great: "✓",
      self: "—",
    },
    {
      feature: "Batch size (personal attention)",
      mind2i: "✓ Max 20 students",
      scaler: "30–40",
      great: "40–60",
      self: "—",
    },
    {
      feature: "Offline centre in Bangalore",
      mind2i: "✓ Yes",
      scaler: "✗",
      great: "Limited",
      self: "✗",
    },
  ];

  const renderCell = (value) => {
    if (value.startsWith("✓")) {
      return (
        <>
          <span className="mr-1 text-base font-bold text-green-600">✓</span>
          {value.replace("✓", "").trim()}
        </>
      );
    }

    if (value === "✗") {
      return <span className="text-base text-slate-300">✗</span>;
    }

    return value;
  };

  return (
    <section
      className="bg-gray-100 py-20"
      aria-labelledby="comp-heading"
    >
      <div className="mx-auto max-w-7xl px-5">
        <div className="text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-blue-600">
            How We Compare
          </p>

          <h2
            id="comp-heading"
            className="text-3xl font-bold text-slate-900"
          >
            Mind2i vs. Other Options
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-500">
            Don't just take our word for it — see the facts side by side.
          </p>
        </div>

        <div className="mt-12 overflow-x-auto">
          <table className="min-w-[700px] w-full border-separate border-spacing-0 text-sm">
            <thead>
              <tr>
                <th className="rounded-tl-xl border-b-2 border-gray-200 px-5 py-4 text-left font-bold text-slate-900">
                  Feature
                </th>

                <th className="rounded-t-xl border-x-2 border-t-2 border-blue-600 bg-blue-600 px-5 py-4 text-left font-bold text-white">
                  ⭐ Mind2i
                </th>

                <th className="border-b-2 border-gray-200 px-5 py-4 text-left font-bold text-slate-900">
                  Scaler
                </th>

                <th className="border-b-2 border-gray-200 px-5 py-4 text-left font-bold text-slate-900">
                  Great Learning
                </th>

                <th className="border-b-2 border-gray-200 px-5 py-4 text-left font-bold text-slate-900">
                  Self-Study
                </th>
              </tr>
            </thead>

            <tbody>
              {rows.map((row) => (
                <tr key={row.feature}>
                  <td className="border-b border-gray-200 bg-white px-5 py-4 font-semibold text-slate-900">
                    {row.feature}
                  </td>

                  <td className="border-x-2 border-blue-600 bg-blue-50 px-5 py-4 font-semibold text-slate-900">
                    {renderCell(row.mind2i)}
                  </td>

                  <td className="border-b border-gray-200 px-5 py-4 text-slate-500">
                    {renderCell(row.scaler)}
                  </td>

                  <td className="border-b border-gray-200 px-5 py-4 text-slate-500">
                    {renderCell(row.great)}
                  </td>

                  <td className="border-b border-gray-200 px-5 py-4 text-slate-500">
                    {renderCell(row.self)}
                  </td>
                </tr>
              ))}
            </tbody>

            <tfoot>
              <tr>
                <td className="border-t-2 border-gray-200 px-5 py-4 font-bold">
                  Typical fee range
                </td>

                <td className="rounded-b-xl border-x-2 border-b-2 border-blue-600 bg-blue-100 px-5 py-4 font-bold text-blue-600">
                  ₹40K–75K
                </td>

                <td className="border-t-2 border-gray-200 px-5 py-4">
                  ₹3.5L+
                </td>

                <td className="border-t-2 border-gray-200 px-5 py-4">
                  ₹1L–2L
                </td>

                <td className="border-t-2 border-gray-200 px-5 py-4">
                  ₹0–₹20K
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </section>
  );
}