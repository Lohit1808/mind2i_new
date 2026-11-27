"use client";

const projects = [
  {
    icon: "💬",
    title: "Customer Sentiment Classifier",
    gradient: "from-[#EDE9FE] to-[#DDD6FE]",
    tags: ["NLP", "BERT", "Hugging Face"],
    description:
      "Fine-tuned BERT model on e-commerce reviews. 96.8% accuracy. Deployed as a REST API.",
  },
  {
    icon: "👁️",
    title: "Image Recognition App",
    gradient: "from-[#EFF6FF] to-[#DBEAFE]",
    tags: ["CNN", "TensorFlow", "Transfer Learning"],
    description:
      "Custom CNN + ResNet transfer learning. 98.2% accuracy on 10-class dataset. Deployed on AWS.",
  },
  {
    icon: "📊",
    title: "Customer Churn Predictor",
    gradient: "from-[#D1FAE5] to-[#A7F3D0]",
    tags: ["Random Forest", "XGBoost", "Scikit-learn"],
    description:
      "Ensemble model with 89% precision on telecom churn dataset. Full EDA and feature engineering pipeline.",
  },
  {
    icon: "🎯",
    title: "Real-Time Object Detector",
    gradient: "from-[#FEF3C7] to-[#FDE68A]",
    tags: ["YOLOv8", "OpenCV", "Python"],
    description:
      "YOLO-based object detection running inference on live webcam feed. Detects 80 object classes in real time.",
  },
  {
    icon: "🤖",
    title: "AI Chatbot with RAG",
    gradient: "from-[#FCE7F3] to-[#FBCFE8]",
    tags: ["LangChain", "OpenAI API", "Pinecone"],
    description:
      "RAG-based chatbot that answers questions over a custom PDF knowledge base. Deployed as a web app.",
  },
  {
    icon: "⚙️",
    title: "ML API on AWS SageMaker",
    gradient: "from-[#E0F2FE] to-[#BAE6FD]",
    tags: ["FastAPI", "Docker", "AWS SageMaker"],
    description:
      "Production ML pipeline with model versioning, A/B testing endpoint, and automated retraining on data drift.",
  },
];

export default function Projects() {
  const handleEnquiry = () => {
    // Connect your enquiry modal here
    // openEnquiry(
    //   "Artificial Intelligence (5 months)",
    //   "AI & Machine Learning"
    // );
  };

  return (
    <section
      id="projects"
      className="bg-[#F8FAFC] py-20"
    >
      <div className="mx-auto w-full max-w-[1264px] px-5 lg:px-0">

        {/* SECTION HEADING */}
        <p className="mb-3 text-[12px] font-extrabold uppercase tracking-[2px] text-[#2563EB]">
          What You&apos;ll Build
        </p>

        <h2 className="max-w-[1000px] font-['Manrope'] text-[38px] font-extrabold leading-[1.15] tracking-[-1px] text-[#0F172A] md:text-[42px]">
          6 real AI projects — deployed and portfolio-ready
        </h2>

        <p className="mt-4 max-w-[680px] text-[16px] leading-[1.8] text-[#64748B]">
          Every project has a live URL. Interviewers can open it. That&apos;s
          the difference between a resume that claims ML skills and one that
          proves them.
        </p>

        {/* PROJECT GRID */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">

          {projects.map((project) => (
            <div
              key={project.title}
              className="
                overflow-hidden
                rounded-[12px]
                border
                border-[#E2E8F0]
                bg-white
                transition-all
                duration-200
                hover:-translate-y-[2px]
                hover:shadow-[0_10px_36px_rgba(0,0,0,0.10)]
              "
            >

              {/* TOP ICON AREA */}
              <div
                className={`
                  flex
                  h-[130px]
                  items-center
                  justify-center
                  bg-gradient-to-br
                  ${project.gradient}
                `}
              >
                <span className="text-[44px]">
                  {project.icon}
                </span>
              </div>

              {/* CARD BODY */}
              <div className="p-[18px]">

                {/* TITLE */}
                <h3 className="mb-2 text-[14px] font-bold leading-[1.4] text-[#0F172A]">
                  {project.title}
                </h3>

                {/* TECHNOLOGY TAGS */}
                <div className="mb-[14px] flex flex-wrap gap-[6px]">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="
                        rounded-[4px]
                        bg-[#F1F5F9]
                        px-[8px]
                        py-[3px]
                        text-[10px]
                        font-bold
                        text-[#475569]
                      "
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* DESCRIPTION */}
                <p className="mb-[14px] text-[13px] leading-[1.6] text-[#64748B]">
                  {project.description}
                </p>

                {/* BUTTONS */}
                <div className="flex gap-2">

                  <button
                    type="button"
                    onClick={handleEnquiry}
                    className="
                      rounded-[6px]
                      border
                      border-[#E2E8F0]
                      bg-white
                      px-[14px]
                      py-[6px]
                      text-[12px]
                      font-semibold
                      text-[#334155]
                      transition-all
                      duration-150
                      hover:border-[#2563EB]
                      hover:text-[#2563EB]
                    "
                  >
                    Details
                  </button>

                  <button
                    type="button"
                    onClick={handleEnquiry}
                    className="
                      rounded-[6px]
                      border-none
                      bg-[#2563EB]
                      px-[14px]
                      py-[6px]
                      text-[12px]
                      font-semibold
                      text-white
                      transition-all
                      duration-150
                      hover:bg-[#1D4ED8]
                    "
                  >
                    Live Demo
                  </button>

                </div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}