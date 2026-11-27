"use client";

const batches = [
  {
    batch: "Weekday Batch",
    startDate: "August 5, 2025",
    timings: "7:00 PM – 9:30 PM · Mon–Fri",
    mode: "Hybrid",
    duration: "5 months",
    seats: "4 left",
    seatClass: "bg-red-100 text-red-600",
    fee: "₹55,000",
  },
  {
    batch: "Weekend Batch",
    startDate: "September 6, 2025",
    timings: "9:00 AM – 1:00 PM · Sat & Sun",
    mode: "Hybrid",
    duration: "6 months",
    seats: "8 left",
    seatClass: "bg-amber-100 text-amber-700",
    fee: "₹55,000",
  },
  {
    batch: "Online Only",
    startDate: "October 1, 2025",
    timings: "8:00 PM – 10:00 PM · Mon / Wed / Fri",
    mode: "Online Live",
    duration: "5 months",
    seats: "12 left",
    seatClass: "bg-green-100 text-green-700",
    fee: "₹50,000",
  },
];

export default function AIBatches({ onEnquire }) {
  return (
    <section
      id="batches"
      className="bg-white px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-[1260px]">
        {/* Heading */}
        <div className="mb-12">
          <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-blue-600">
            Upcoming Batches
          </p>

          <h2 className="max-w-4xl font-['Manrope'] text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px]">
            AI &amp; ML course — batch timings and fees
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-500">
            All batches are live, not recorded. Classroom and online options
            available every batch.
          </p>
        </div>

        {/* Desktop Table */}
        <div className="hidden overflow-hidden rounded-xl border border-slate-200 md:block">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-slate-50">
                  <th className="border-b-2 border-slate-200 px-5 py-4 text-left text-xs font-bold tracking-wide text-slate-500">
                    Batch
                  </th>
                  <th className="border-b-2 border-slate-200 px-5 py-4 text-left text-xs font-bold tracking-wide text-slate-500">
                    Start Date
                  </th>
                  <th className="border-b-2 border-slate-200 px-5 py-4 text-left text-xs font-bold tracking-wide text-slate-500">
                    Timings
                  </th>
                  <th className="border-b-2 border-slate-200 px-5 py-4 text-left text-xs font-bold tracking-wide text-slate-500">
                    Mode
                  </th>
                  <th className="border-b-2 border-slate-200 px-5 py-4 text-left text-xs font-bold tracking-wide text-slate-500">
                    Duration
                  </th>
                  <th className="border-b-2 border-slate-200 px-5 py-4 text-left text-xs font-bold tracking-wide text-slate-500">
                    Seats
                  </th>
                  <th className="border-b-2 border-slate-200 px-5 py-4 text-left text-xs font-bold tracking-wide text-slate-500">
                    Fee
                  </th>
                  <th className="border-b-2 border-slate-200 px-5 py-4 text-left text-xs font-bold tracking-wide text-slate-500">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>
                {batches.map((item, index) => (
                  <tr
                    key={item.batch}
                    className="transition-colors hover:bg-slate-50"
                  >
                    <td className="border-b border-slate-200 px-5 py-5 text-sm text-slate-700">
                      <strong className="font-bold text-slate-900">
                        {item.batch}
                      </strong>
                    </td>

                    <td className="border-b border-slate-200 px-5 py-5 text-sm text-slate-600">
                      <span
                        className={
                          index === 0
                            ? "rounded-md bg-red-50 px-2 py-1 font-semibold text-red-600"
                            : ""
                        }
                      >
                        {item.startDate}
                      </span>
                    </td>

                    <td className="border-b border-slate-200 px-5 py-5 text-sm text-slate-600">
                      {item.timings}
                    </td>

                    <td className="border-b border-slate-200 px-5 py-5 text-sm text-slate-600">
                      {item.mode}
                    </td>

                    <td className="border-b border-slate-200 px-5 py-5 text-sm text-slate-600">
                      {item.duration}
                    </td>

                    <td className="border-b border-slate-200 px-5 py-5">
                      <span
                        className={`inline-block rounded-md px-2.5 py-1 text-xs font-bold ${item.seatClass}`}
                      >
                        {item.seats}
                      </span>
                    </td>

                    <td className="border-b border-slate-200 px-5 py-5 text-sm text-slate-900">
                      <strong>{item.fee}</strong>
                    </td>

                    <td className="border-b border-slate-200 px-5 py-5">
                      <button
                        onClick={() =>
                          onEnquire?.(
                            "Artificial Intelligence (5 months)",
                            "AI & Machine Learning"
                          )
                        }
                        className="whitespace-nowrap rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-blue-700"
                      >
                        Enrol Now
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile Cards */}
        <div className="space-y-4 md:hidden">
          {batches.map((item) => (
            <div
              key={item.batch}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="mb-4 flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    {item.batch}
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    {item.startDate}
                  </p>
                </div>

                <span
                  className={`rounded-md px-2.5 py-1 text-xs font-bold ${item.seatClass}`}
                >
                  {item.seats}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wide text-slate-400">
                    Timings
                  </p>
                  <p className="mt-1 text-sm text-slate-700">
                    {item.timings}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wide text-slate-400">
                    Mode
                  </p>
                  <p className="mt-1 text-sm text-slate-700">{item.mode}</p>
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wide text-slate-400">
                    Duration
                  </p>
                  <p className="mt-1 text-sm text-slate-700">
                    {item.duration}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wide text-slate-400">
                    Fee
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-900">
                    {item.fee}
                  </p>
                </div>
              </div>

              <button
                onClick={() =>
                  onEnquire?.(
                    "Artificial Intelligence (5 months)",
                    "AI & Machine Learning"
                  )
                }
                className="mt-5 w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
              >
                Enrol Now
              </button>
            </div>
          ))}
        </div>

        {/* Bottom Note */}
        <p className="mt-5 text-sm leading-6 text-slate-500">
          Zero-cost EMI up to 12 months
          <span className="mx-2">·</span>
          No hidden charges after enrolment
          <span className="mx-2">·</span>
          Call{" "}
          <strong className="font-bold text-slate-700">9606561789</strong>{" "}
          to discuss instalment plans
        </p>
      </div>
    </section>
  );
}