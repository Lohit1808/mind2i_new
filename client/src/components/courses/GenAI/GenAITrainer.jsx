const GenAITrainer = () => {
  const skills = [
    "LLMs",
    "Prompt Engineering",
    "LangChain",
    "RAG",
    "OpenAI API",
    "Hugging Face",
    "MLOps",
    "FastAPI",
  ];

  return (
    <section
      className="bg-slate-50 py-16 sm:py-20"
      aria-labelledby="genai-trainer-h2"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="mb-3 text-xs font-bold uppercase tracking-[1px] text-purple-600">
            Your Trainer
          </div>

          <h2
            id="genai-trainer-h2"
            className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
          >
            The Person Teaching You This Course
          </h2>

          <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">
            In a field that moves as fast as GenAI, who teaches matters as
            much as what is taught.
          </p>
        </div>

        {/* Trainer Card */}
        <div className="mx-auto mt-12 grid max-w-[860px] grid-cols-1 gap-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-9 md:grid-cols-[auto_1fr] md:gap-9">
          {/* Avatar */}
          <div className="flex justify-start">
            <div className="flex h-[100px] w-[100px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 to-cyan-500 text-[28px] font-black text-white">
              PS
            </div>
          </div>

          {/* Trainer Details */}
          <div>
            {/* Name */}
            <div className="mb-1 text-[22px] font-black text-slate-900">
              Priya Sharma
            </div>

            {/* Role */}
            <div className="mb-1 text-sm font-bold text-purple-600">
              Lead Trainer — Generative AI & Machine Learning
            </div>

            {/* Company */}
            <div className="mb-3.5 text-[13px] text-slate-500">
              AI/ML Engineer · Previously at Google India
            </div>

            {/* Experience */}
            <div className="mb-4 inline-block rounded-md bg-purple-100 px-3 py-1 text-[11px] font-bold text-purple-600">
              9 Years Industry Experience
            </div>

            {/* Bio */}
            <p className="mb-3.5 text-sm leading-[1.7] text-slate-500">
              Priya spent nine years building machine learning and AI systems
              at Google India before joining Mind2i as lead trainer for the
              Generative AI program. She's worked on production AI systems
              that serve millions of users — which is a very different thing
              from building academic demos.
            </p>

            <p className="mb-3.5 text-sm leading-[1.7] text-slate-500">
              What separates her sessions is that she teaches from what's
              working in real production systems right now — not from what was
              cutting-edge when the course was first written. The RAG
              architecture in Module 6 reflects patterns from actual deployed
              systems. The fine-tuning decision framework comes from building
              things that failed when fine-tuning was the wrong choice.
            </p>

            <p className="mb-3.5 text-sm leading-[1.7] text-slate-500">
              Priya reviews every student's final project before it goes to
              hiring partners and personally runs the mock interview sessions
              four weeks before each batch graduates.
            </p>

            {/* Skills */}
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GenAITrainer;