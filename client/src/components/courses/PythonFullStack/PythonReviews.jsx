const reviews = [
  {
    review:
      "[REVIEW 1 — What the student was struggling with before, what specifically helped, and what they went on to do. Genuine voice, specific outcome.]",
    name: "[STUDENT NAME]",
    details:
      "[BACKGROUND e.g. B.Com graduate, Mysore] · Placed at [COMPANY] as Python Developer",
  },
  {
    review:
      "[REVIEW 2 — Genuine voice. Specific outcome.]",
    name: "[STUDENT NAME]",
    details:
      "[BACKGROUND e.g. Mechanical engineer, career switcher] · Now at [COMPANY], ₹[SALARY] LPA",
  },
  {
    review:
      "[REVIEW 3 — Working professional who did the weekend batch.]",
    name: "[STUDENT NAME]",
    details:
      "[BACKGROUND e.g. IT support, weekend batch] · Joined [COMPANY] after placement round",
  },
  {
    review:
      "[REVIEW 4 — Non-IT background switcher.]",
    name: "[STUDENT NAME]",
    details:
      "[BACKGROUND e.g. BBA from Bengaluru, no coding background] · Received offer within [TIMEFRAME]",
  },
];

export default function PythonReviews() {
  return (
    <section
      id="reviews"
      className="bg-[#060c18] px-6 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1080px]">

        {/* Eyebrow */}
        <span className="mb-4 block font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--teal)]">
          Student Reviews
        </span>

        {/* Heading */}
        <h2 className="mb-8 max-w-[850px] text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
          What Mind2i Students Say After Completing the Course
        </h2>

        {/* Rating */}
        <div className="mb-11 flex items-center gap-3">
          <div className="text-[30px] font-bold leading-none text-[var(--amber)]">
            [RATING]/5
          </div>

          <div>
            <div className="text-[13.5px] text-white">
              on Google Reviews
            </div>

            <div className="mt-0.5 text-[11.5px] text-[var(--muted)]">
              [NUMBER]+ students rated
            </div>
          </div>
        </div>

        {/* Reviews */}
        <div className="grid gap-[18px] md:grid-cols-2">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="
                rounded-[var(--r)]
                border border-[var(--border)]
                bg-[var(--card)]
                p-[30px]
              "
            >
              {/* Review */}
              <p
                className="
                  relative
                  mb-[18px]
                  text-[14.5px]
                  italic
                  leading-[1.76]
                  text-[var(--sub)]
                "
              >
                <span className="mr-1 align-[-0.35em] text-[28px] leading-none not-italic text-[var(--amber)]">
                  “
                </span>
                {review.review}
              </p>

              {/* Student */}
              <div className="text-[13.5px] font-semibold text-white">
                {review.name}
              </div>

              {/* Details */}
              <div className="mt-0.5 text-[11.5px] text-[var(--muted)]">
                {review.details}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}