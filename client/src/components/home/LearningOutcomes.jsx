import { FaCheck } from "react-icons/fa";

const outcomes = [
  "Build and deploy production-ready AI models and web apps from scratch",
  "Pass technical interviews at TCS, Infosys, Accenture, IBM and product startups",
  "Write Python, SQL, and cloud infrastructure code with professional-level confidence",
  "Present 5+ real GitHub projects that prove your skills — not just certificates",
  "Earn Google, AWS, and Microsoft certifications recognised across India and globally",
  "Navigate a full job search: resume, LinkedIn, referrals, and negotiating your offer",
];

const stats = [
  {
    number: "3 mo",
    label: (
      <>
        Average time from course completion
        <br />
        to first job offer
      </>
    ),
  },
  {
    number: "₹6.8L",
    label: (
      <>
        Average first-year package
        <br />
        for Mind2i graduates
      </>
    ),
  },
  {
    number: "95%",
    label: (
      <>
        Placement rate across all courses
        <br />
        since 2020
      </>
    ),
  },
  {
    number: "150+",
    label: (
      <>
        Hiring partners actively
        <br />
        recruiting Mind2i students
      </>
    ),
  },
];

export default function LearningOutcomes() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">

        <div className="mb-14">
          <p className="text-teal-600 uppercase tracking-[3px] font-semibold text-sm">
            What You'll Gain
          </p>

          <h2 className="text-4xl font-bold text-slate-900 mt-3">
            After Mind2i, You Will Be Able To...
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">

          {/* Left Side */}

          <div className="space-y-5">

            {outcomes.map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-3"
              >
                <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0 mt-1">
                  <FaCheck className="text-white text-xs" />
                </div>

                <p className="text-gray-700 leading-7">
                  {item}
                </p>
              </div>
            ))}

          </div>

          {/* Right Side */}

          <div className="bg-slate-900 rounded-3xl p-8">

            {stats.map((stat, index) => (
              <div
                key={index}
                className={`flex gap-5 py-5 ${
                  index !== stats.length - 1
                    ? "border-b border-slate-700"
                    : ""
                }`}
              >
                <div className="text-4xl font-extrabold text-white min-w-[90px]">
                  {stat.number}
                </div>

                <div className="text-gray-400 leading-6">
                  {stat.label}
                </div>
              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}