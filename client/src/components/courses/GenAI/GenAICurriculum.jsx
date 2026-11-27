"use client";

import { useState } from "react";

const GenAICurriculum = () => {
  const [openModule, setOpenModule] = useState(null);

  const modules = [
    {
      number: "01",
      title: "Python for AI and Data Foundations",
      meta: "Week 1 · NumPy, Pandas, Matplotlib, Seaborn",
      description:
        "NumPy, Pandas, Matplotlib, and Seaborn — chosen specifically because they appear in every AI and data workflow. If you already know Python basics, this week fills in the specific skills that AI development requires before you move into model work. Not general Python — AI-specific Python.",
      technologies: [
        "Python 3.12",
        "NumPy",
        "Pandas",
        "Matplotlib",
        "Seaborn",
      ],
    },
    {
      number: "02",
      title: "Machine Learning Fundamentals",
      meta:
        "Week 2 · Regression, classification, model evaluation, Scikit-learn",
      description:
        "Regression, classification, model evaluation, and Scikit-learn. You need a working understanding of how traditional ML models learn before you can properly understand what large language models are doing. This module gives you that foundation — practical and applied, not research-oriented.",
      technologies: [
        "Scikit-learn",
        "Jupyter",
        "Model Evaluation",
        "Feature Engineering",
      ],
    },
    {
      number: "03",
      title: "Large Language Model Fundamentals",
      meta: "Week 3 · Transformers, tokens, embeddings, context windows",
      description:
        "What LLMs are, transformer architecture explained practically, tokens, embeddings, context windows, temperature, and top-p. By the end of Week 3 you can explain exactly what happens when you type a prompt into ChatGPT — not at a surface level, but technically. That understanding makes your prompt engineering work precise rather than guesswork.",
      technologies: [
        "Transformer architecture",
        "Tokenisation",
        "Embeddings",
        "Context windows",
      ],
    },
    {
      number: "04",
      title: "Prompt Engineering Mastery",
      meta:
        "Week 4 · Zero-shot, few-shot, chain-of-thought, system prompts",
      description:
        "Zero-shot, few-shot, chain-of-thought, ReAct prompting, system prompts, structured output design, and guardrails. Prompt engineering is a skill with documented techniques — not intuition. This module teaches the systematic approach that consistently produces the output you need, and how to test and improve prompts methodically.",
      technologies: [
        "Zero-shot",
        "Few-shot",
        "Chain-of-thought",
        "ReAct",
        "System prompts",
      ],
    },
    {
      number: "05",
      title: "OpenAI API and Claude API Integration",
      meta: "Week 5 · API calls, function calling, streaming, cost management",
      description:
        "API authentication, completion calls, function calling, streaming responses, error handling, rate limit management, and cost optimisation. You move from using AI tools to building with them. By the end of this week you have a working Python script that calls the OpenAI API, handles responses, and can be embedded into any application.",
      technologies: [
        "OpenAI API",
        "Anthropic API",
        "Function calling",
        "Streaming",
        "Cost control",
      ],
    },
    {
      number: "06",
      title: "LangChain and RAG Systems",
      meta:
        "Weeks 6–7 · Vector databases, document ingestion, retrieval-augmented generation",
      description:
        "LangChain chains and agents, vector databases, document embeddings, text splitting, document ingestion, and retrieval-augmented generation. RAG is the most in-demand AI engineering technique of 2026 — it's the approach behind AI systems that answer questions about your company's private documents or any custom knowledge base. You build a working RAG system from scratch across these two weeks.",
      technologies: [
        "LangChain",
        "ChromaDB",
        "FAISS",
        "Embeddings",
        "RAG",
        "Agents",
      ],
    },
    {
      number: "07",
      title: "Fine-Tuning and Model Customisation",
      meta: "Week 8 · LoRA, OpenAI fine-tuning, model evaluation",
      description:
        "When fine-tuning is the right solution versus prompt engineering, fine-tuning with the OpenAI API, LoRA fundamentals, and evaluating fine-tuned models. Fine-tuning is overused — this module teaches the decision framework first, and then shows you how to do it correctly when it genuinely is the right tool for a problem.",
      technologies: [
        "OpenAI fine-tuning",
        "LoRA",
        "Hugging Face basics",
        "Model evaluation",
      ],
    },
    {
      number: "08",
      title: "Building and Deploying AI Applications",
      meta: "Weeks 9–10 · Streamlit, FastAPI, Docker, cloud deployment",
      description:
        "Streamlit or FastAPI for the interface, Docker basics, deploying on AWS or Render, user authentication for AI apps, usage logging, and monitoring. You build a complete AI application — a document Q&A system, an AI writing assistant, or a custom chatbot over your own data. It goes live. You get a URL. When a hiring manager asks to see something you built with AI, you have a real answer.",
      technologies: [
        "Streamlit",
        "FastAPI",
        "Docker",
        "AWS / Render",
        "Auth",
        "Monitoring",
      ],
    },
  ];

  const toggleModule = (index) => {
    setOpenModule(openModule === index ? null : index);
  };

  const openEnquiry = () => {
    // Replace this with your existing enquiry/modal function
    console.log("Download GenAI syllabus");
  };

  return (
    <section
      className="bg-white py-16 sm:py-20"
      aria-labelledby="genai-curr-h2"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl">
          <div className="mb-3 text-xs font-bold uppercase tracking-[1px] text-purple-600">
            Course Content
          </div>

          <h2
            id="genai-curr-h2"
            className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
          >
            Generative AI Course Curriculum at Mind2i
          </h2>

          <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">
            This is a 5-month course structured around building, not just
            understanding. Every module leads directly into the next. By
            Module 5 you're calling AI APIs. By Module 8, a complete AI
            application is live on the internet.
          </p>
        </div>

        {/* Curriculum */}
        <div className="mx-auto mt-12 max-w-[800px]">
          {modules.map((module, index) => {
            const isOpen = openModule === index;

            return (
              <div
                key={module.number}
                className={`mb-2 overflow-hidden rounded-lg border transition-colors ${
                  isOpen
                    ? "border-purple-600"
                    : "border-slate-200"
                }`}
              >
                {/* Module Header */}
                <button
                  type="button"
                  onClick={() => toggleModule(index)}
                  className="flex w-full cursor-pointer items-center gap-4 bg-white px-5 py-[18px] text-left transition-colors hover:bg-slate-50"
                  aria-expanded={isOpen}
                >
                  {/* Number */}
                  <div
                    className={`flex h-8 min-w-8 shrink-0 items-center justify-center rounded-lg text-[11px] font-extrabold ${
                      isOpen
                        ? "bg-purple-600 text-white"
                        : "bg-purple-100 text-purple-600"
                    }`}
                  >
                    {module.number}
                  </div>

                  {/* Module Info */}
                  <div className="min-w-0 flex-1">
                    <div className="text-[15px] font-bold text-slate-900">
                      {module.title}
                    </div>

                    <div className="mt-0.5 text-xs text-slate-500">
                      {module.meta}
                    </div>
                  </div>

                  {/* Arrow */}
                  <span
                    className={`shrink-0 text-lg text-purple-600 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  >
                    ▾
                  </span>
                </button>

                {/* Module Body */}
                {isOpen && (
                  <div className="border-t border-slate-200 px-5 pb-5">
                    <p className="my-3 text-sm leading-[1.7] text-slate-500">
                      {module.description}
                    </p>

                    {/* Technology Chips */}
                    <div className="flex flex-wrap gap-1.5">
                      {module.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-600"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {/* Syllabus Button */}
          <div className="mt-7 text-center">
            <button
              type="button"
              onClick={openEnquiry}
              className="cursor-pointer rounded-lg border-[1.5px] border-purple-600 bg-white px-7 py-3 text-sm font-semibold text-purple-600 transition-all duration-200 hover:bg-purple-600 hover:text-white"
            >
              Download Full GenAI Syllabus PDF →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GenAICurriculum;