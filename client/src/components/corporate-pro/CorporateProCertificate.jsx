const certificateFeatures = [
  {
    icon: "🏅",
    title: "Python Full Stack Training Certificate",
    description:
      "An industry-recognised Mind2i certificate covering your Python, full stack, and AI training — valid across LinkedIn, Naukri, and Shine job portals, and recognised by 50+ hiring partners.",
  },
  {
    icon: "🗂️",
    title: "Industry Internship Certificate",
    description:
      "A separate certificate issued upon completing the internship phase — confirming real project delivery, not classroom participation. This is what most fresh graduates cannot show, and what most hiring managers specifically look for.",
  },
  {
    icon: "🔗",
    title: "LinkedIn Verified & Shareable",
    description:
      'Add both credentials to your LinkedIn profile with a verified badge and share directly with recruiters. Your profile will show real tech skills, not just a degree and a self-declared "proficient in Python."',
  },
];

export default function CorporateProCertificate() {
  return (
    <section
      className="bg-white py-20 sm:py-24"
      id="certificate"
      aria-labelledby="cert-h2"
    >
      {/* <div className="container mx-auto px-4 sm:px-6 lg:px-8"> */}
      <div className="mx-auto w-full max-w-[1200px] px-6">

        {/* Certificate Grid */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-14">

          {/* LEFT SIDE */}
          <div>
            {/* Eyebrow */}
            <div className="mb-3 text-sm font-bold uppercase tracking-[0.08em] text-[#F59E0B]">
              Certification
            </div>

            {/* Heading */}
            <h2
              id="cert-h2"
              className="mb-4 text-3xl font-bold leading-tight text-[#0F172A] sm:text-4xl"
            >
              Two Certificates —{" "}
              <em className="not-italic text-[#F59E0B]">
                Each One Tells a Different Story
              </em>
            </h2>

            {/* Description */}
            <p className="mb-7 text-base leading-7 text-[#64748B]">
              One certificate shows what you learned. The other shows what you
              delivered. Together they make a significantly stronger candidate
              profile than either one alone.
            </p>

            {/* Certificate Features */}
            <ul
              className="mt-2 flex list-none flex-col gap-[18px] p-0"
              aria-label="Certificate features"
            >
              {certificateFeatures.map((feature) => (
                <li
                  key={feature.title}
                  className="flex items-start gap-3 text-[0.92rem] leading-[1.62] text-[#64748B]"
                >
                  {/* Icon */}
                  <span
                    className="shrink-0 text-[1.25rem]"
                    aria-hidden="true"
                  >
                    {feature.icon}
                  </span>

                  {/* Feature Text */}
                  <div>
                    <strong className="mb-[2px] block text-[0.92rem] font-bold text-[#0F172A]">
                      {feature.title}
                    </strong>

                    {feature.description}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT SIDE — CERTIFICATE MOCKUP */}
          <div
            className="relative overflow-hidden rounded-[var(--radius)] border-[1.5px] border-slate-200 bg-white p-7 shadow-[0_10px_30px_rgba(15,23,42,0.08)] sm:p-9"
            role="img"
            aria-label="Certificate of Completion preview"
          >
            {/* Top Gradient Border */}
            <div
              className="absolute left-0 right-0 top-0 h-[5px] bg-gradient-to-r from-[#F59E0B] to-[#2563EB]"
              aria-hidden="true"
            />

            {/* Certificate Header */}
            <div className="mb-[22px] flex items-center justify-between">
              {/* Logo */}
              <div className="font-sans text-[1.05rem] font-extrabold text-[#2563EB]">
                Mind2i
              </div>

              {/* Verified Badge */}
              <div className="rounded-full bg-[rgba(16,185,129,0.1)] px-[9px] py-1 text-[0.69rem] font-bold text-[#10B981]">
                ✓ Verified
              </div>
            </div>

            {/* Certificate Eyebrow */}
            <div className="mb-1 text-[0.66rem] font-semibold uppercase tracking-[0.1em] text-[#64748B]">
              Certificate of Completion
            </div>

            {/* Name */}
            <div className="mb-[18px] border-b-2 border-[#F8FAFC] pb-[14px] font-sans text-[1.4rem] font-extrabold text-[#0F172A]">
              Your Name Here
            </div>

            {/* Course Label */}
            <div className="mb-[3px] text-[0.76rem] font-medium text-[#64748B]">
              Has successfully completed
            </div>

            {/* Course Name */}
            <div className="mb-[18px] text-[0.9rem] font-bold leading-6 text-[#0F172A]">
              Python Full Stack Training with Internship
              <br />
              — Corporate Pro Program
            </div>

            {/* Certificate Metadata */}
            <div className="flex flex-wrap gap-5">
              {/* Issue Date */}
              <div>
                <div className="mb-[2px] text-[0.68rem] font-medium text-[#64748B]">
                  Issue Date
                </div>

                <div className="text-[0.8rem] font-bold text-[#0F172A]">
                  Upon Completion
                </div>
              </div>

              {/* Credential ID */}
              <div>
                <div className="mb-[2px] text-[0.68rem] font-medium text-[#64748B]">
                  Credential ID
                </div>

                <div className="text-[0.8rem] font-bold text-[#0F172A]">
                  CP-2026-XXXX
                </div>
              </div>

              {/* Issued By */}
              <div>
                <div className="mb-[2px] text-[0.68rem] font-medium text-[#64748B]">
                  Issued By
                </div>

                <div className="text-[0.8rem] font-bold text-[#0F172A]">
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