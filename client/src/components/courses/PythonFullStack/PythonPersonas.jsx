const personas = [
  {
    icon: "🎓",
    title:
      "If you've just graduated and the job search isn't working —",
    paragraphs: [
      "You've sent applications. Maybe had a few rejections. You have a degree but no real project experience, and you're starting to wonder whether your qualification alone is going to open any doors.",

      "When you join Mind2i's Python full stack program, you build three real projects during the course, complete a live internship with actual deliverables, and go through mock interviews before you face any real company. By the time your resume reaches our hiring partners, you're not a fresher on paper — you're a developer who can show work.",
    ],
  },
  {
    icon: "🔄",
    title:
      "If you're switching from a non-IT background —",
    paragraphs: [
      "You might be in banking, retail, or a BPO right now. Or you studied commerce or arts and people around you keep saying 'learn Python.' But you're worried about walking into a room full of engineers with nothing to show.",

      "Roughly half the students who join our batches come from non-IT backgrounds. The curriculum starts from absolute scratch. Our trainers have taught Python to people who had never written a single line of code before. There is no assumption that you already know anything.",
    ],
  },
  {
    icon: "💼",
    title:
      "If you're employed and want to upskill without quitting —",
    paragraphs: [
      "You're not ready to leave your job for a classroom. But you know Python and AI skills are becoming hard to avoid in your industry, and you'd rather get ahead of this now.",

      <>
        Mind2i runs weekend batches specifically for working professionals —{" "}
        <span className="text-[var(--amber)]">
          [DAYS AND TIMES e.g. Sat & Sun 9am–1pm]
        </span>
        . You can also attend online on weeks where coming to the centre
        doesn't work.
      </>,
    ],
  },
  {
    icon: "🎯",
    title:
      "If you've been job-hunting for months and need results this time —",
    paragraphs: [
      "Maybe you've done a short course elsewhere and it didn't lead anywhere. You've been to interviews but couldn't get through. Our placement team works directly with hiring managers at partner companies — not through a job board.",

      "We prepare you for interviews with specific companies, run mock rounds, and introduce you as a named candidate from Mind2i. Several students in our last batch received offers within three weeks of completing the course.",
    ],
  },
];

export default function PythonPersonas() {
  return (
    <section
      id="personas"
      className="bg-[var(--bg)] px-6 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1080px]">
        
        {/* Section heading */}
        <span className="mb-4 block font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--teal)]">
          Who Is This For
        </span>

        <h2 className="mb-4 max-w-3xl font-sans text-3xl font-semibold leading-tight tracking-tight text-[var(--text)] sm:text-4xl">
          Is This Course Right for You?
        </h2>

        <p className="mb-10 max-w-3xl text-[15px] leading-7 text-[var(--sub)] sm:text-base">
          Before we go into curriculum or fees — does your situation match
          what this course is built for? Read the four profiles below and pick
          the one that sounds like you.
        </p>

        {/* Persona cards */}
        <div className="grid gap-[18px] md:grid-cols-2">
          {personas.map((persona) => (
            <div
              key={persona.title}
              className="
                rounded-[var(--r)]
                border border-[var(--border)]
                bg-[var(--card)]
                p-7
                transition-all duration-200
                hover:-translate-y-0.5
                hover:border-[var(--amber-line)]
              "
            >
              {/* Icon */}
              <div className="mb-3.5 text-[26px]">
                {persona.icon}
              </div>

              {/* Title */}
              <h3
                className="
                  mb-3
                  font-sans
                  text-[15.5px]
                  font-semibold
                  italic
                  leading-[1.4]
                  text-[var(--text)]
                "
              >
                {persona.title}
              </h3>

              {/* Description */}
              <div className="space-y-[9px] text-[14px] leading-[1.72] text-[var(--sub)]">
                {persona.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}