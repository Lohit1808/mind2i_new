const GenAIReviews = () => {
  const reviews = [
    {
      initials: "KR",
      gradient: "from-purple-600 to-cyan-500",
      name: "Karan R.",
      background: "Software Developer · Placed as AI Engineer",
      text:
        "I came in knowing Python but having no idea where to start with AI. By Week 6 I had a working RAG system. By Week 10 I had a deployed application that I could demo live in interviews. That project is the reason I got my current role.",
    },
    {
      initials: "SM",
      gradient: "from-blue-600 to-purple-600",
      name: "Sneha M.",
      background: "Product Manager · Now leading AI product team",
      text:
        "As a product manager, I was worried the course would be too technical. It wasn't. The concepts are explained from first principles. I built a document Q&A system for my own team's internal use — before the course even ended. That changed how my employer sees me.",
    },
    {
      initials: "AT",
      gradient: "from-emerald-600 to-purple-600",
      name: "Arjun T.",
      background: "Data Analyst · Now AI Engineer at fintech startup",
      text:
        "I had done two YouTube courses on GenAI and learned nothing practically applicable. Mind2i is different because every concept is followed immediately by building something. The LangChain and RAG modules alone were worth the entire fee.",
    },
    {
      initials: "RP",
      gradient: "from-red-600 to-purple-600",
      name: "Ramya P.",
      background: "Healthcare IT · Placed as AI Product Developer",
      text:
        "I'm 34 with 8 years in healthcare IT. I was worried about being the oldest person in the class. Priya made it clear from Day 1 that domain experience plus GenAI skills is exactly what healthcare AI companies are hiring for. She was right. Got placed in three weeks.",
    },
  ];

  return (
    <section
      className="bg-slate-50 py-16 sm:py-20"
      aria-labelledby="genai-reviews-h2"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="max-w-4xl">
          <div className="mb-3 text-xs font-bold uppercase tracking-[1px] text-purple-600">
            Student Reviews
          </div>

          <h2
            id="genai-reviews-h2"
            className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
          >
            What GenAI Students Say After Completing the Course
          </h2>

          <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">
            4.9 stars across 200+ Google reviews. Here are four students from
            recent AI batches.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {reviews.map((review) => (
            <article
              key={review.name}
              className="rounded-2xl border border-slate-200 bg-white p-6"
            >
              {/* Stars */}
              <div
                className="mb-3 text-sm tracking-[2px] text-amber-500"
                aria-label="5 star review"
              >
                ★★★★★
              </div>

              {/* Review */}
              <p className="mb-4 text-sm leading-[1.7] text-slate-700 italic">
                "{review.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 border-t border-slate-200 pt-3.5">
                <div
                  className={`flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${review.gradient} text-xs font-extrabold text-white`}
                >
                  {review.initials}
                </div>

                <div>
                  <div className="text-[13px] font-bold text-slate-900">
                    {review.name}
                  </div>

                  <div className="mt-0.5 text-xs text-slate-500">
                    {review.background}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Reviews CTA */}
        <div className="mt-8 text-center text-sm text-slate-500">
          Mind2i is rated{" "}
          <strong className="font-bold text-slate-700">
            4.9 out of 5
          </strong>{" "}
          on Google by 200+ students.{" "}
          <a
            href="#"
            className="font-bold text-purple-600 hover:underline"
          >
            Read all reviews →
          </a>
        </div>
      </div>
    </section>
  );
};

export default GenAIReviews;