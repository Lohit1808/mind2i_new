const GenAIWhyMind2i = () => {
  const differences = [
    {
      number: "01",
      title:
        "The curriculum is updated before every batch — not every year",
      body:
        "GenAI moves fast. The LangChain version, the model capabilities, and the API features taught at Mind2i reflect what's current in 2026 — not 2023. We review the curriculum before each new batch and update anything that has become outdated or irrelevant. You're not learning yesterday's tools.",
    },
    {
      number: "02",
      title:
        "You deploy a real AI application — not a Colab notebook",
      body:
        "Every student deploys a working AI application by Week 10. It goes live on the internet. You get a URL you can share. When a hiring manager asks to see something you built with AI, you have an answer that goes beyond a Jupyter notebook screenshot or a certificate that says \"Generative AI.\"",
    },
    {
      number: "03",
      title:
        "Trainers who have built GenAI systems for real businesses",
      body:
        "Mind2i's AI trainers have built Generative AI systems for actual companies — not just academic demonstrations. They know which concepts matter in production, which frameworks hold up under real usage, and what companies ask in technical interviews for AI engineering roles.",
    },
    {
      number: "04",
      title:
        "The course covers model to deployment — not model to demo",
      body:
        "Many GenAI courses stop at prompt engineering or basic API calls. Mind2i takes you from understanding the model, to calling the API, to building the application, to connecting it to your data through RAG, to deploying it so users can interact with it. That end-to-end path is what the job actually requires.",
    },
    {
      number: "05",
      title:
        "Small batches — 15 to 20 students maximum — because AI concepts build fast",
      body:
        "In Generative AI training, concepts build on each other quickly and significantly. If you miss something in Module 3 about embeddings, Module 6 on RAG systems becomes confusing. In a small batch, when something doesn't click, the trainer addresses it in the same session. In a batch of 80, you fall behind and stay behind. Every Mind2i batch is capped at 20 students for exactly this reason.",
      full: true,
    },
  ];

  return (
    <section
      className="bg-slate-50 py-16 sm:py-20"
      aria-labelledby="genai-why-h2"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-4xl">
          <div className="mb-3 text-xs font-bold uppercase tracking-[1px] text-purple-600">
            Why Mind2i
          </div>

          <h2
            id="genai-why-h2"
            className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
          >
            Why Students in Bangalore Choose Mind2i for Generative AI Training
          </h2>

          <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">
            Most GenAI courses were built in 2023 and haven't changed since.
            Here's what Mind2i does differently.
          </p>
        </div>

        {/* Difference Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {differences.map((item) => (
            <div
              key={item.number}
              className={`rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-200 hover:border-purple-600 hover:shadow-[0_8px_28px_rgba(124,58,237,0.09)] ${
                item.full ? "md:col-span-2" : ""
              }`}
            >
              {/* Number */}
              <div className="mb-2.5 text-[13px] font-extrabold text-purple-600">
                {item.number}
              </div>

              {/* Title */}
              <div className="mb-2.5 text-[17px] font-extrabold leading-6 text-slate-900">
                {item.title}
              </div>

              {/* Description */}
              <p className="text-sm leading-[1.7] text-slate-500">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GenAIWhyMind2i;