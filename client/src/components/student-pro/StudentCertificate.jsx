const certificateFeatures = [
  {
    icon: "🏅",
    title: "Industry-Recognised Training Certificate",
    description:
      "Certified by Mind2i, recognised by 50+ hiring companies, and meaningful on your CV and LinkedIn profile from day one.",
  },
  {
    icon: "🔗",
    title: "Shareable on LinkedIn and Job Portals",
    description:
      "Add a verified credential directly to your LinkedIn profile and share it with recruiters on Naukri, Shine, and Indeed alongside your internship experience.",
  },
  {
    icon: "🗂️",
    title: "Separate Internship Certificate",
    description:
      "Beyond the training certificate, you receive a distinct internship completion certificate that proves hands-on industry experience — something most of your classmates will not be able to show.",
  },
];

export default function StudentCertificate() {
  return (
    <section
      id="certificate"
      className="bg-slate-50 py-20 md:py-24"
      aria-labelledby="cert-h2"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-14">

          {/* LEFT - CONTENT */}
          <div>

            {/* Eyebrow */}
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-blue-600/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-blue-600">
              Certification
            </div>

            {/* Heading */}
            <h2
              id="cert-h2"
              className="mb-3 text-3xl font-bold leading-tight tracking-tight text-slate-900 md:text-4xl"
            >
              A Certificate That{" "}
              <span className="text-blue-600">
                Backs Up What You Tell Interviewers
              </span>
            </h2>

            {/* Description */}
            <p className="mb-7 text-base leading-7 text-slate-500">
              Certifications matter — but only when they reflect actual work.
              Yours will be backed by a training record, a real internship
              history, and project deliverables that interviewers can ask you
              to walk them through.
            </p>

            {/* Features */}
            <ul className="mt-2 flex list-none flex-col gap-5 p-0">

              {certificateFeatures.map((feature) => (
                <li
                  key={feature.title}
                  className="flex items-start gap-3"
                >
                  {/* Icon */}
                  <span className="shrink-0 text-xl" aria-hidden="true">
                    {feature.icon}
                  </span>

                  {/* Text */}
                  <div>
                    <strong className="mb-0.5 block text-sm font-bold text-slate-900">
                      {feature.title}
                    </strong>

                    <span className="text-sm leading-7 text-slate-500">
                      {feature.description}
                    </span>
                  </div>
                </li>
              ))}

            </ul>
          </div>

          {/* RIGHT - CERTIFICATE MOCKUP */}
          <div
            className="relative overflow-hidden rounded-2xl border-[1.5px] border-slate-200 bg-white p-7 shadow-xl md:p-9"
            role="img"
            aria-label="Preview of the Student Pro Certificate of Completion"
          >

            {/* Top Gradient */}
            <div className="absolute left-0 right-0 top-0 h-1.5 bg-gradient-to-r from-blue-600 to-emerald-500" />

            {/* Header */}
            <div className="mb-6 flex items-center justify-between">

              <div className="text-lg font-extrabold text-blue-600">
                Mind2i
              </div>

              <div className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-bold text-emerald-600">
                ✓ Verified
              </div>

            </div>

            {/* Certificate Title */}
            <div className="mb-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-500">
              Certificate of Completion
            </div>

            <div className="mb-5 border-b-2 border-slate-50 pb-4 text-2xl font-extrabold text-slate-900">
              Your Name Here
            </div>

            {/* Course */}
            <div className="mb-1 text-xs text-slate-500">
              Has successfully completed
            </div>

            <div className="mb-5 text-sm font-bold leading-6 text-slate-900">
              Python Full Stack Training with Internship
              <br />
              — Student Pro Program
            </div>

            {/* Meta */}
            <div className="flex flex-wrap gap-x-7 gap-y-4">

              <div>
                <div className="mb-0.5 text-xs text-slate-500">
                  Issue Date
                </div>
                <div className="text-xs font-bold text-slate-900">
                  Upon Completion
                </div>
              </div>

              <div>
                <div className="mb-0.5 text-xs text-slate-500">
                  Credential ID
                </div>
                <div className="text-xs font-bold text-slate-900">
                  SP-2026-XXXX
                </div>
              </div>

              <div>
                <div className="mb-0.5 text-xs text-slate-500">
                  Issued By
                </div>
                <div className="text-xs font-bold text-slate-900">
                  Mind2i Academy
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}