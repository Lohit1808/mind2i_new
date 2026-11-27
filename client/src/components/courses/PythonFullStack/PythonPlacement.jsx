const students = [
  {
    name: "[STUDENT 1 FULL NAME]",
    background: "[PRIOR BACKGROUND e.g. B.E. Mechanical, no prior coding]",
    role: "Python Developer",
    salary: "[SALARY]",
    company: "[COMPANY NAME]",
    quote:
      "[2–3 sentence quote — what they were struggling with, what changed, how quickly they got placed]",
  },
  {
    name: "[STUDENT 2 FULL NAME]",
    background: "[PRIOR BACKGROUND e.g. B.Com, worked in BPO for 2 years]",
    role: "[ROLE]",
    salary: "[SALARY]",
    company: "[COMPANY NAME]",
    quote: "[2–3 sentence quote]",
  },
  {
    name: "[STUDENT 3 FULL NAME]",
    background:
      "[PRIOR BACKGROUND e.g. BBA graduate, career switcher from retail]",
    role: "Junior Python Developer",
    salary: "[SALARY]",
    company: "[COMPANY NAME]",
    quote: "[2–3 sentence quote]",
  },
];

export default function PythonPlacement() {
  return (
    <section
      id="placement"
      className="bg-[#060c18] px-6 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1080px]">

        {/* Eyebrow */}
        <span className="mb-4 block font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--teal)]">
          Student Outcomes
        </span>

        {/* Heading */}
        <h2 className="mb-4 max-w-[900px] text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
          Our Students Are Working as Python Developers — Here's the Proof
        </h2>

        {/* Description */}
        <p className="max-w-[800px] text-[15px] leading-[1.72] text-slate-300 sm:text-base">
          We don't put vague placement numbers on a banner. Here are real
          outcomes from students who came through Mind2i's Python full stack
          course.
        </p>

        {/* Student cards */}
        <div className="mt-12 grid gap-[18px] md:grid-cols-2 lg:grid-cols-3">
          {students.map((student) => (
            <div
              key={student.name}
              className="
                rounded-[var(--r)]
                border border-[var(--border)]
                bg-[var(--card)]
                p-[26px]
              "
            >
              {/* Student name */}
              <h3 className="mb-[3px] text-[15px] font-semibold text-white">
                {student.name}
              </h3>

              {/* Background */}
              <p className="mb-3.5 text-xs text-[var(--muted)]">
                {student.background}
              </p>

              {/* Role */}
              <span
                className="
                  mb-3 inline-block rounded-[4px]
                  bg-[var(--teal-dim)]
                  px-[9px] py-[3px]
                  font-mono text-[10.5px]
                  text-[var(--teal)]
                "
              >
                {student.role}
              </span>

              {/* Package */}
              <div className="mb-3.5 text-[22px] font-bold text-[var(--amber)]">
                ₹{student.salary} LPA{" "}
                <span className="text-xs font-normal text-[var(--muted)]">
                  · {student.company}
                </span>
              </div>

              {/* Quote */}
              <p
                className="
                  border-l-2 border-[var(--amber-line)]
                  pl-3
                  text-[13px]
                  italic
                  leading-[1.66]
                  text-[var(--sub)]
                "
              >
                {student.quote}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p className="mt-7 text-center text-[13px] text-[var(--muted)]">
          [TOTAL NUMBER] students placed in [YEAR OR PERIOD] — hiring partners
          across Whitefield, Koramangala, Electronic City, HSR Layout, and
          Outer Ring Road.
        </p>

      </div>
    </section>
  );
}