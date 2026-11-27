"use client";

const timeline = [
  {
    number: "1",
    title: "Enrol & onboard",
    week: "Week 1",
    color: "#7C3AED",
  },
  {
    number: "2",
    title: "Python & Stats foundations",
    week: "Weeks 1–3",
    color: "#6D28D9",
  },
  {
    number: "3",
    title: "ML models & first project",
    week: "Weeks 4–6",
    color: "#5B21B6",
  },
  {
    number: "4",
    title: "Deep Learning & NLP",
    week: "Weeks 7–12",
    color: "#4C1D95",
  },
  {
    number: "5",
    title: "CV, GenAI & deployment",
    week: "Weeks 13–19",
    color: "#06B6D4",
  },
  {
    number: "6",
    title: "Capstone & mock interviews",
    week: "Week 20",
    color: "#0891B2",
  },
  {
    number: "7",
    title: "Placed as AI engineer",
    week: "Within 75 days",
    color: "#10B981",
  },
];

export default function Timeline() {
  return (
    <section
      id="timeline"
      className="bg-white py-20"
    >
      <div className="mx-auto w-full max-w-[1264px] px-5 lg:px-0">

        {/* Heading */}
        <p className="text-center text-[12px] font-extrabold uppercase tracking-[2px] text-[#2563EB]">
          Your Journey
        </p>

        <h2 className="mt-2 text-center font-['Manrope'] text-[32px] font-extrabold leading-[1.2] tracking-[-0.8px] text-[#0F172A] md:text-[38px]">
          From enrolment to placed AI engineer
        </h2>

        {/* Timeline */}
        <div className="relative mt-[52px]">

          {/* Connecting Line */}
          <div
            className="
              absolute
              left-[7.14%]
              right-[7.14%]
              top-[22px]
              hidden
              h-[2px]
              bg-gradient-to-r
              from-[#2563EB]
              to-[#06B6D4]
              md:block
            "
          />

          {/* Timeline Items */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-7 md:gap-0">
            {timeline.map((item) => (
              <div
                key={item.number}
                className="
                  relative
                  z-10
                  text-center
                "
              >
                {/* Number Circle */}
                <div
                  className="
                    mx-auto
                    mb-[14px]
                    flex
                    h-[44px]
                    w-[44px]
                    items-center
                    justify-center
                    rounded-full
                    font-['Manrope']
                    text-[14px]
                    font-extrabold
                    text-white
                  "
                  style={{
                    backgroundColor: item.color,
                  }}
                >
                  {item.number}
                </div>

                {/* Title */}
                <div
                  className="
                    px-1
                    text-[12px]
                    font-semibold
                    leading-[1.4]
                    text-[#0F172A]
                  "
                >
                  {item.title}
                </div>

                {/* Week */}
                <div className="mt-1 text-[11px] text-[#64748B]">
                  {item.week}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}