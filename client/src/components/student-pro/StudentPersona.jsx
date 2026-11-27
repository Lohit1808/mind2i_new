export default function StudentPersona() {
  return (
    <section
      id="about"
      aria-labelledby="persona-h2"
      className="bg-slate-50 py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mb-12 text-center">
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-blue-600/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-blue-600">
            Who This Is For
          </div>

          <h2
            id="persona-h2"
            className="mb-3 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl"
          >
            Built Specifically for{" "}
            <span className="text-blue-600">
              College Students
            </span>
          </h2>

          <p className="mx-auto max-w-2xl text-base leading-7 text-slate-500">
            Student Pro isn't a general coding bootcamp. It's structured
            around the actual timeline, pressures, and opportunities that
            college students face — designed to make you placement-ready
            before your peers even begin preparing.
          </p>
        </div>

        {/* Persona Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {/* Card 1 */}
          <article className="group rounded-2xl border-[1.5px] border-slate-200 bg-white p-6 transition-all duration-200 hover:border-blue-600 hover:shadow-xl hover:shadow-blue-600/10">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl">
              🎓
            </div>

            <h3 className="mb-2 text-base font-bold leading-snug text-slate-900">
              Engineering & Degree Students (1st–Final Year)
            </h3>

            <p className="text-sm leading-7 text-slate-500">
              Your college syllabus was written years ago. Companies hiring
              today want Python, React, Django, and AI skills. Student Pro
              covers exactly that gap without disrupting your exams,
              attendance, or current coursework.
            </p>
          </article>

          {/* Card 2 */}
          <article className="group rounded-2xl border-[1.5px] border-slate-200 bg-white p-6 transition-all duration-200 hover:border-blue-600 hover:shadow-xl hover:shadow-blue-600/10">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl">
              📅
            </div>

            <h3 className="mb-2 text-base font-bold leading-snug text-slate-900">
              Final Year Students Preparing for Placements
            </h3>

            <p className="text-sm leading-7 text-slate-500">
              If your campus placement season is 6 to 12 months away, right
              now is exactly the time to act. Walking into placement
              interviews with real internship experience and a working
              portfolio puts you in a different category entirely.
            </p>
          </article>

          {/* Card 3 */}
          <article className="group rounded-2xl border-[1.5px] border-slate-200 bg-white p-6 transition-all duration-200 hover:border-blue-600 hover:shadow-xl hover:shadow-blue-600/10">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl">
              🌱
            </div>

            <h3 className="mb-2 text-base font-bold leading-snug text-slate-900">
              Post-12th Students Who Want to Start Early
            </h3>

            <p className="text-sm leading-7 text-slate-500">
              Beginning Python training before your degree starts gives you
              a measurable advantage. You enter your first semester already
              understanding what most third-year students are still figuring
              out on their own.
            </p>
          </article>

          {/* Card 4 */}
          <article className="group rounded-2xl border-[1.5px] border-slate-200 bg-white p-6 transition-all duration-200 hover:border-blue-600 hover:shadow-xl hover:shadow-blue-600/10">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl">
              💡
            </div>

            <h3 className="mb-2 text-base font-bold leading-snug text-slate-900">
              Students Who've Tried Self-Learning Without Results
            </h3>

            <p className="text-sm leading-7 text-slate-500">
              Free tutorials and YouTube courses build awareness — they
              rarely build a portfolio, don't include internship exposure,
              and don't prepare you for technical interviews. Structured
              mentorship with real deliverables changes the outcome.
            </p>
          </article>

        </div>
      </div>
    </section>
  );
}