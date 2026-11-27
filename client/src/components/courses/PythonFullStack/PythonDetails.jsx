const batchDetails = [
  {
    label: "Duration",
    value: (
      <>
        [NUMBER] weeks
      </>
    ),
  },
  {
    label: "Mode",
    value: <>Classroom · Live Online · Hybrid</>,
  },
  {
    label: "Weekday batch",
    value: (
      <>
        [TIME e.g. 7:00 PM – 9:30 PM]
        <br />
        Monday to Friday
      </>
    ),
  },
  {
    label: "Weekend batch",
    value: (
      <>
        [TIME e.g. 9:00 AM – 1:00 PM]
        <br />
        Saturday & Sunday
      </>
    ),
  },
  {
    label: "Online batch",
    value: (
      <>
        [TIME] · [DAYS]
      </>
    ),
  },
  {
    label: "Location",
    value: <>BTM Layout, Bangalore</>,
  },
  {
    label: "Next batch starts",
    value: <>[DATE]</>,
  },
];

const inclusions = [
  "Course material & resources",
  "Live internship project",
  "Resume review",
  "Mock interview rounds",
  "Placement support until hired",
  "Course completion certificate",
];

export default function PythonDetails() {
  return (
    <section
      id="details"
      className="bg-[#060c18] px-6 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1080px]">

        {/* Eyebrow */}
        <span className="mb-4 block font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--teal)]">
          Fees & Batches
        </span>

        {/* Heading */}
        <h2 className="mb-10 max-w-[900px] text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
          Python Full Stack Course — Fees, Duration & Batch Timings
        </h2>

        {/* Details Grid */}
        <div className="grid gap-7 lg:grid-cols-2">

          {/* Batch Timings */}
          <div
            className="
              rounded-[var(--r)]
              border border-[var(--border)]
              bg-[var(--card)]
              p-7
              md:p-[34px]
            "
          >
            <h3 className="mb-[22px] text-[17px] font-bold text-white">
              Batch Timings
            </h3>

            <div>
              {batchDetails.map((item) => (
                <div
                  key={item.label}
                  className="
                    flex items-baseline
                    justify-between
                    gap-3
                    border-b border-[var(--border)]
                    py-[11px]
                    text-[13.5px]
                    last:border-b-0
                  "
                >
                  <span className="text-[var(--muted)]">
                    {item.label}
                  </span>

                  <span className="text-right font-medium text-white">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Fee & What's Included */}
          <div
            className="
              rounded-[var(--r)]
              border border-[var(--border)]
              bg-[var(--card)]
              p-7
              md:p-[34px]
            "
          >
            <h3 className="mb-[22px] text-[17px] font-bold text-white">
              Fee & What's Included
            </h3>

            {/* Fee */}
            <div className="my-3.5 text-[30px] font-bold text-[var(--amber)]">
              ₹[FEE RANGE]
            </div>

            <p className="mb-3.5 text-[12.5px] text-[var(--muted)]">
              Instalment options available · Contact us for a detailed
              breakup
            </p>

            {/* Inclusions */}
            <ul className="mt-3.5 list-none">
              {inclusions.map((item) => (
                <li
                  key={item}
                  className="
                    flex items-center
                    gap-2.5
                    border-b border-[var(--border)]
                    py-2
                    text-[13.5px]
                    text-[var(--sub)]
                  "
                >
                  <span className="font-bold text-[var(--teal)]">
                    ✓
                  </span>

                  {item}
                </li>
              ))}
            </ul>

            {/* Bottom Note */}
            <p className="mt-3.5 text-[12.5px] leading-[1.65] text-[var(--muted)]">
              If the fee range looks like a stretch right now, call us before
              you rule it out. We have instalment plans and we'd rather find a
              way to make it work than lose a serious candidate over the
              number.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}