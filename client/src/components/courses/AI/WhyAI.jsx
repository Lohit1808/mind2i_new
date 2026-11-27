export default function WhyAI() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="text-center">
          <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[2px] text-blue-600">
            Why Choose This Course
          </p>

          <h2 className="mb-3.5 text-[32px] font-black leading-[1.1] tracking-[-1.2px] text-[#0F172A] sm:text-[38px]">
            Learn AI the way companies actually use it.
          </h2>

          <p className="mx-auto max-w-[560px] text-base leading-[1.7] text-slate-500">
            Not another certificate course. Build the skills, projects and
            confidence needed to work as an AI professional.
          </p>
        </div>

        {/* Why Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">

          {/* Card 1 */}
          <div className="group rounded-xl border border-slate-200 bg-white p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-600 hover:shadow-[0_6px_24px_rgba(37,99,235,.09)]">
            <div className="mb-4 flex h-[46px] w-[46px] items-center justify-center rounded-xl bg-blue-50 text-[22px]">
              🤖
            </div>

            <h3 className="mb-2 text-base font-bold text-[#0F172A]">
              Industry-Focused Learning
            </h3>

            <p className="text-sm leading-[1.65] text-slate-500">
              Learn the same AI, ML and Generative AI concepts used by
              companies to build real-world products.
            </p>
          </div>

          {/* Card 2 */}
          <div className="group rounded-xl border border-slate-200 bg-white p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-600 hover:shadow-[0_6px_24px_rgba(37,99,235,.09)]">
            <div className="mb-4 flex h-[46px] w-[46px] items-center justify-center rounded-xl bg-blue-50 text-[22px]">
              💻
            </div>

            <h3 className="mb-2 text-base font-bold text-[#0F172A]">
              Build Real Projects
            </h3>

            <p className="text-sm leading-[1.65] text-slate-500">
              Work with real datasets and build portfolio projects that
              demonstrate practical AI engineering skills.
            </p>
          </div>

          {/* Card 3 */}
          <div className="group rounded-xl border border-slate-200 bg-white p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-600 hover:shadow-[0_6px_24px_rgba(37,99,235,.09)]">
            <div className="mb-4 flex h-[46px] w-[46px] items-center justify-center rounded-xl bg-blue-50 text-[22px]">
              🚀
            </div>

            <h3 className="mb-2 text-base font-bold text-[#0F172A]">
              Career & Placement Support
            </h3>

            <p className="text-sm leading-[1.65] text-slate-500">
              Get interview preparation, resume guidance and placement
              support to help you transition into AI roles.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}