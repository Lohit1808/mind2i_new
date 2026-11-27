const skills = [
  "Python",
  "Django",
  "REST APIs",
  "React",
  "AWS",
  "Generative AI",
];

export default function PythonTrainer() {
  return (
    <section
      id="trainer"
      className="bg-[#060c18] px-6 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1080px]">

        {/* Eyebrow */}
        <span className="mb-4 block font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--teal)]">
          Your Instructor
        </span>

        {/* Heading */}
        <h2 className="mb-10 max-w-[800px] text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
          The Person Who Will Be Teaching You
        </h2>

        {/* Trainer Card */}
        <div
          className="
            grid gap-8
            rounded-[var(--r)]
            border border-[var(--border)]
            bg-[var(--card)]
            p-7
            md:grid-cols-[120px_1fr]
            md:gap-11
            md:p-11
          "
        >

          {/* Avatar */}
          <div
            className="
              flex h-[120px] w-[120px]
              items-center justify-center
              rounded-full
              border-2 border-[var(--amber-line)]
              bg-gradient-to-br
              from-[var(--amber-dim)]
              to-[var(--teal-dim)]
              text-[42px]
            "
          >
            👨‍💻
          </div>

          {/* Content */}
          <div>

            {/* Name */}
            <h3 className="mb-[5px] text-[22px] font-bold text-white">
              [TRAINER FULL NAME]
            </h3>

            {/* Role */}
            <div className="mb-5 text-[13px] text-slate-300">
              Lead Trainer, Python Full Stack · Mind2i
            </div>

            {/* Bio */}
            <div className="mb-6 text-[14.5px] leading-[1.76] text-slate-300">
              <p>
                [TRAINER FULL NAME] has{" "}
                <span className="text-[var(--amber)]">[X]</span> years of
                experience working as a Python developer at companies
                including [COMPANY A] and [COMPANY B] before joining Mind2i
                as lead trainer for the full stack program.
              </p>

              <p className="mt-2.5">
                What students notice first is that sessions here aren't
                slides and talk. [TRAINER NAME] writes code in class, hits
                errors, corrects them, and explains the reasoning out loud.
                That's how working developers think through problems — and
                it's what you need to see before you start doing it in a job.
              </p>

              <p className="mt-2.5">
                [TRAINER NAME] personally reviews every student project before
                it goes to hiring partners, and runs the mock interview
                sessions that happen four weeks before each batch graduates.
              </p>
            </div>

            {/* Skills */}
            <div className="mb-6 flex flex-wrap gap-[7px]">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="
                    rounded-[4px]
                    border border-[var(--border)]
                    bg-[#111827]
                    px-[11px] py-1
                    font-mono text-[10.5px]
                    text-slate-300
                  "
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Stats */}
            <div
              className="
                flex flex-wrap
                gap-7
                border-t border-[var(--border)]
                pt-5
              "
            >
              <div>
                <div className="text-lg font-bold text-white">
                  [NUMBER]
                </div>
                <div className="mt-0.5 text-[11px] text-[var(--muted)]">
                  Students trained
                </div>
              </div>

              <div>
                <div className="text-lg font-bold text-white">
                  [X]+ yrs
                </div>
                <div className="mt-0.5 text-[11px] text-[var(--muted)]">
                  Industry experience
                </div>
              </div>

              <div>
                <div className="text-lg font-bold text-white">
                  [%]
                </div>
                <div className="mt-0.5 text-[11px] text-[var(--muted)]">
                  Placement track rate
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}