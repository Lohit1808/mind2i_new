const reasons = [
  {
    number: "01",
    title:
      "Placement preparation starts in Week 1, not after you finish",
    description:
      "Resume writing, LinkedIn optimisation, and mock interview prep begin in Week 6 — four weeks before you complete the course. By the time you graduate, your resume has already been reviewed by someone in hiring.",
  },
  {
    number: "02",
    title:
      "The internship is real work with real deliverables",
    description:
      "Every student works on a live internship project — a real brief, actual requirements, a deadline. The completed project goes into your portfolio and is presented to our hiring partners. There's a difference between 'I did an internship' and 'I built this — here's the link.'",
  },
  {
    number: "03",
    title:
      "Trainers who've worked in software, not only in classrooms",
    description:
      "Mind2i's Python trainers have spent years building things in the industry before they started teaching. They know what interviewers look for because they've run technical rounds. Sessions are working sessions — the trainer codes in front of you, makes mistakes, fixes them, and explains the thinking out loud.",
  },
  {
    number: "04",
    title:
      "Small batches — individual attention during labs",
    description:
      "Not 80 people in a lecture hall where you can't ask a question without slowing everyone down. You get individual attention during labs. The trainer knows your name by Day 3.",
  },
  {
    number: "05",
    title:
      "Non-IT background is not a barrier to joining",
    description:
      "Over half the students in every Mind2i batch come from commerce, arts, BBA, or non-CS engineering backgrounds. The curriculum is built to start from zero. If you can operate a laptop and you're willing to practise outside class hours, you're ready to start.",
  },
];

export default function PythonWhyMind2i() {
  return (
    <section
      id="why"
      className="bg-[#060c18] px-6 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1080px]">

        {/* Section heading */}
        <span className="mb-4 block font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--teal)]">
          What's Different
        </span>

        <h2 className="mb-4 max-w-[850px] font-sans text-3xl font-semibold leading-tight tracking-tight text-[var(--text)] sm:text-4xl">
          Why Students in Bangalore Choose Mind2i
        </h2>

        <p className="mb-10 max-w-[800px] text-[15px] leading-[1.72] text-[var(--sub)] sm:text-base">
          We're not going to tell you we're the best — you should compare a
          few places before deciding. Here's what specifically sets Mind2i
          apart from the other Python training options you're looking at.
        </p>

        {/* Reasons */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(290px,1fr))] gap-[18px]">
          {reasons.map((reason) => (
            <div
              key={reason.number}
              className="
                rounded-[var(--r)]
                border border-[var(--border)]
                bg-[var(--card)]
                p-[30px]
              "
            >
              {/* Number */}
              <div className="mb-3.5 font-mono text-[10px] tracking-[0.1em] text-[var(--muted)]">
                {reason.number}
              </div>

              {/* Title */}
              <h3 className="mb-2.5 font-sans text-[15px] font-semibold leading-[1.42] text-[var(--text)]">
                {reason.title}
              </h3>

              {/* Description */}
              <p className="text-[13.5px] leading-[1.72] text-[var(--sub)]">
                {reason.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}