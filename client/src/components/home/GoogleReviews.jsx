export default function GoogleReviews() {
  const reviews = [
    {
      name: "Sai kishor.",
      role: "Python Graduate",
      review:
        "Mind2i is easy to use, well-structured, and genuinely helpful. The lessons are clear, the examples make sense, and you actually learn things you can use right away. It’s a solid platform if you want to grow your skills without any confusion",
    },
    {
      name: "Akankhya Panda.",
      role: "Data Analyst",
      review:
        "Mind2i is the perfect place for the best Python course with internship. The trainers are helpful, and the curriculum is job-focused. The internship experience improved my confidence. A great choice for anyone searching for IT career training and placement-focused Python programs.",
    },
    {
      name: "Yaswanth polisetti.",
      role: "AI Engineer",
      review:
        "I’m happy to share that I have successfully secured a job at Bridgelabz, which is truly a great place to build skills and advance your career. This achievement wouldn’t have been possible without the strong foundation and learning experience I received at Mind2i. The supportive work culture, growth-oriented environment, and helpful faculty members at Mind2i guided me at every step and played a key role in my career journey.",
    },
    {
      name: "Phanindhar Appaka.",
      role: "Software Developer",
      review:
        "I have attended Python fullstack training. The training was well paced and concepts were well explained by all the trainers. Vijay sir's Python training was standout. He explained all the topics practically using programs and patiently answered queries.",
    },
  ];

  return (
    <>
      {/* Rating Strip */}

      <section className="bg-gradient-to-r from-slate-900 to-blue-900 py-3">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-6 px-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <span className="tracking-wider text-yellow-400">
              ★★★★★
            </span>
            <span>5.0 Google Rating</span>
          </div>

          <span className="hidden text-white/20 md:block">|</span>

          {/* <div className="text-sm font-semibold text-white">
            17 Google Reviews
          </div> */}

          <span className="hidden text-white/20 md:block">|</span>

          <div className="rounded-full border border-white/20 bg-white/10 px-4 py-1 text-[11px] font-bold uppercase tracking-widest text-blue-300">
            VERIFIED REVIEWS
          </div>
        </div>
      </section>

      {/* Reviews */}

      <section className="bg-slate-900 py-20">
        <div className="mx-auto max-w-7xl px-6">

          <div className="flex flex-col items-center justify-center gap-10 lg:flex-row">

            {/* Left Side */}

            <div className="flex flex-col items-center justify-center lg:w-72">

              <div className="text-5xl font-light text-slate-600">
                G
              </div>

              <h2 className="mt-3 text-7xl font-extrabold text-white">
                5.0
              </h2>

              <div className="mt-3 text-2xl tracking-widest text-yellow-400">
                ★★★★★
              </div>

              {/* <p className="mt-4 text-lg text-slate-400">
                17 Google Reviews
              </p> */}
            </div>

            {/* Divider */}

            <div className="hidden h-40 w-px bg-slate-700 lg:block"></div>

            {/* Review Cards */}

            <div className=" flex flex-1 gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent"
            >
            {reviews.map((review, index) => (
            <article
            key={index}
            className="
                min-w-[360px]
                max-w-[360px]
                flex-shrink-0
                snap-start
                rounded-2xl
                border
                border-slate-700
                bg-slate-800
                p-6
                transition-all
                duration-300
                hover:border-blue-500
                hover:bg-slate-700
            "
        >
        <div className="text-lg text-yellow-400">
        ★★★★★
        </div>

        <p className="mt-4 leading-8 italic text-slate-300">
            "{review.review}"
        </p>

        <div className="mt-6 font-semibold text-white">
            — {review.name}
        </div>

        <div className="text-sm text-slate-400">
            {review.role}
        </div>
    </article>
    ))}
</div>

    </div>

    </div>
    </section>
    </>
  );
}