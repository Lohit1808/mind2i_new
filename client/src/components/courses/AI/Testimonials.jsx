"use client";

const testimonials = [
  {
    initials: "MK",
    name: "Meera Krishnan",
    location: "B.Com Graduate · Mysuru",
    background: "B.Com, no coding background",
    role: "NLP Engineer",
    salary: "₹7 LPA at Juspay, Bangalore",
    gradient: "linear-gradient(135deg, #7C3AED, #06B6D4)",
    quote:
      "I had zero coding background when I joined. The trainers started from Python basics and never made me feel behind. My capstone was a real-time customer feedback classifier. Juspay interviewed me specifically because of that project.",
  },
  {
    initials: "AK",
    name: "Arun Kumar",
    location: "Mechanical Engineer · Tumkur",
    background: "Mech Eng, 2 yrs no IT job",
    role: "ML Engineer",
    salary: "₹8.5 LPA at Mu Sigma, Bangalore",
    gradient: "linear-gradient(135deg, #2563EB, #7C3AED)",
    quote:
      "I spent two years after my Mechanical degree applying to IT jobs and hearing nothing back. After Mind2i I built a predictive maintenance model for industrial machinery. Mu Sigma hired me in 38 days.",
  },
  {
    initials: "DR",
    name: "Deepika Rao",
    location: "IT Support · Bengaluru",
    background: "IT Support, 3 yrs exp",
    role: "AI Engineer",
    salary: "₹9.2 LPA at Accenture AI, Bengaluru",
    gradient: "linear-gradient(135deg, #DC2626, #7C3AED)",
    quote:
      "I was raising tickets for three years. The weekend batch was the only realistic option — I couldn’t quit my job. Accenture AI shortlisted me from my GitHub portfolio. I didn’t even apply through a job portal.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="bg-slate-100 py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="text-center">
          <p className="mb-2 text-xs font-bold uppercase tracking-[2px] text-blue-600">
            Student Outcomes
          </p>

          <h2 className="mx-auto max-w-3xl text-3xl font-black leading-tight tracking-tight text-slate-900 md:text-[38px]">
            Our AI students are working — here’s the proof
          </h2>
        </div>

        {/* Testimonials */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="rounded-xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
            >
              {/* Student */}
              <div className="mb-4 flex items-center gap-3">
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-[15px] font-extrabold text-white"
                  style={{
                    background: testimonial.gradient,
                  }}
                >
                  {testimonial.initials}
                </div>

                <div>
                  <div className="text-sm font-bold text-slate-900">
                    {testimonial.name}
                  </div>

                  <div className="mt-0.5 text-xs text-slate-500">
                    {testimonial.location}
                  </div>
                </div>
              </div>

              {/* Career transition */}
              <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-md bg-slate-100 px-2.5 py-1 font-medium text-slate-500">
                  {testimonial.background}
                </span>

                <span className="font-bold text-blue-600">
                  →
                </span>

                <span className="rounded-md bg-emerald-500 px-2.5 py-1 font-bold text-white">
                  {testimonial.role}
                </span>
              </div>

              {/* Salary */}
              <div className="mb-2.5 text-[13px] font-bold text-blue-600">
                {testimonial.salary}
              </div>

              {/* Quote */}
              <p className="text-sm leading-[1.65] italic text-slate-500">
                “{testimonial.quote}”
              </p>

              {/* Rating */}
              <div className="mt-3.5 text-[13px] tracking-[2px] text-amber-500">
                ★★★★★
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}