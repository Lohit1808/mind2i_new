"use client";

import { useState } from "react";

const modules = [
  {
    number: "01",
    name: "Python for AI & Data Science",
    weeks: "Weeks 1–2",
    description:
      "NumPy, Pandas, Matplotlib, Seaborn, and Jupyter. You handle real datasets — import, clean, explore, and visualise them from scratch. This is the foundation everything else in the course is built on. You write code every session.",
    tags: ["NumPy", "Pandas", "Matplotlib", "Jupyter"],
  },
  {
    number: "02",
    name: "Statistics & Mathematics for ML",
    weeks: "Week 3",
    description:
      "Probability, distributions, Bayes theorem, linear algebra (matrices, eigenvalues), and the calculus of gradients. Taught as the reasoning behind why ML algorithms behave the way they do. Technical interviewers at AI companies test for exactly this.",
    tags: ["Probability", "Linear Algebra", "Calculus", "Statistics"],
  },
  {
    number: "03",
    name: "Machine Learning Fundamentals",
    weeks: "Weeks 4–6",
    description:
      "Supervised and unsupervised learning with Scikit-learn. Linear regression, logistic regression, decision trees, random forests, SVM, K-Means, PCA. You build a customer churn prediction model that hits 89% accuracy. Model evaluation — accuracy, F1, ROC-AUC, cross-validation — covered in depth.",
    tags: [
      "Scikit-learn",
      "Random Forest",
      "SVM",
      "K-Means",
      "XGBoost",
    ],
  },
  {
    number: "04",
    name: "Deep Learning & Neural Networks",
    weeks: "Weeks 7–9",
    description:
      "Perceptrons, backpropagation, activation functions, and the math of how networks learn. Then TensorFlow and Keras — CNNs for image classification, RNNs and LSTMs for sequential data. You build an image classifier that outperforms a human baseline.",
    tags: ["TensorFlow", "Keras", "CNN", "RNN", "LSTM"],
  },
  {
    number: "05",
    name: "Natural Language Processing",
    weeks: "Weeks 10–12",
    description:
      "Text preprocessing, word embeddings (Word2Vec, GloVe), Transformer architecture, BERT, and the Hugging Face library. You build and fine-tune a sentiment classifier on real product reviews. NLP is among the most in-demand AI skills in Bangalore right now.",
    tags: ["Transformers", "BERT", "Hugging Face", "spaCy"],
  },
  {
    number: "06",
    name: "Computer Vision",
    weeks: "Weeks 13–14",
    description:
      "OpenCV for image processing, transfer learning using ResNet and VGG, object detection with YOLOv8, and image segmentation. You build an object detection system that runs inference on live video input.",
    tags: ["OpenCV", "YOLOv8", "ResNet", "Transfer Learning"],
  },
  {
    number: "07",
    name: "Generative AI & Large Language Models",
    weeks: "Weeks 15–17",
    description:
      "OpenAI API, prompt engineering, LangChain, retrieval-augmented generation (RAG), and building production AI applications. You integrate an LLM into a real web application. The gap between a candidate who understands GenAI and one who doesn't can determine whether they get shortlisted.",
    tags: [
      "OpenAI API",
      "LangChain",
      "RAG",
      "Prompt Engineering",
      "Vector DBs",
    ],
  },
  {
    number: "08",
    name: "Model Deployment & MLOps",
    weeks: "Weeks 18–19",
    description:
      "FastAPI for model serving, Docker containerisation, AWS SageMaker, and CI/CD basics for ML pipelines. Your model goes live — accessible via API on the internet. Most courses skip deployment entirely. We don't, because interviewers ask: “Can you show me a live endpoint?”",
    tags: ["FastAPI", "Docker", "AWS SageMaker", "MLflow"],
  },
  {
    number: "09",
    name: "Capstone Project & Placement Prep",
    weeks: "Week 20",
    description:
      "An end-to-end AI application — your own brief, your own dataset, your own model, deployed live. Reviewed personally by your trainer before it goes to hiring partners. Plus: two mock technical interviews, resume review, LinkedIn optimisation, and direct introductions to AI hiring partners by name.",
    tags: [
      "End-to-End Project",
      "Mock Interviews",
      "Resume Review",
      "Placement",
    ],
  },
];

export default function AICurriculum() {
  const [openModule, setOpenModule] = useState(0);

  const toggleModule = (index) => {
    setOpenModule(openModule === index ? null : index);
  };

  return (
    <section
      id="curriculum"
      className="bg-[#F8FAFC] py-20"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-6 lg:px-8">

        {/* Section Header */}
        <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[2px] text-blue-600">
          5-Month Curriculum
        </p>

        <h2 className="mb-3.5 text-[32px] font-black leading-[1.1] tracking-[-1.2px] text-[#0F172A] sm:text-[38px]">
          What you'll learn — module by module
        </h2>

        <p className="max-w-[560px] text-base leading-[1.7] text-slate-500">
          20 weeks. Every module builds on the last. By Module 5 you've
          trained your first neural network. By Module 9 your AI application
          is live on the internet.
        </p>

        {/* Curriculum Modules */}
        <div className="mt-8 space-y-3">
          {modules.map((module, index) => {
            const isOpen = openModule === index;

            return (
              <div
                key={module.number}
                className={`overflow-hidden rounded-xl border bg-white transition-all duration-200 ${
                  isOpen
                    ? "border-blue-600 shadow-[0_6px_24px_rgba(37,99,235,.08)]"
                    : "border-slate-200"
                }`}
              >
                {/* Module Header */}
                <button
                  type="button"
                  onClick={() => toggleModule(index)}
                  className="flex w-full cursor-pointer items-center gap-3 px-5 py-4 text-left"
                >
                  {/* Number */}
                  <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[11px] font-bold text-blue-600">
                    {module.number}
                  </span>

                  {/* Name */}
                  <span className="flex-1 text-sm font-bold text-[#0F172A] sm:text-[15px]">
                    {module.name}
                  </span>

                  {/* Weeks */}
                  <span className="hidden text-xs font-medium text-slate-500 sm:block">
                    {module.weeks}
                  </span>

                  {/* Arrow */}
                  <span
                    className={`text-xl text-blue-600 transition-transform duration-200 ${
                      isOpen ? "rotate-90" : ""
                    }`}
                  >
                    ›
                  </span>
                </button>

                {/* Module Content */}
                {isOpen && (
                  <div className="border-t border-slate-200 px-5 pb-5 pt-4">
                    <p className="text-[13px] leading-[1.7] text-slate-500">
                      {module.description}
                    </p>

                    {/* Tags */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {module.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-500"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Download Button */}
        <div className="mt-8 text-center">
          <button
            type="button"
            className="rounded-lg border-[1.5px] border-blue-600 px-5 py-2.5 text-sm font-bold text-blue-600 transition-all duration-200 hover:bg-blue-600 hover:text-white"
          >
            Download Full Syllabus →
          </button>
        </div>
      </div>
    </section>
  );
}