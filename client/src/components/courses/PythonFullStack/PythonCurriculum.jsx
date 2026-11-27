"use client";

import { useState } from "react";

const modules = [
  {
    number: "01",
    name: "Core Python Fundamentals",
    week: "Week 1",
    description:
      "Variables, data types, control flow, functions, file handling, and error handling. You write code every session — not just watch it. By the end of Week 1 you'll have built a small command-line tool and understand how Python thinks before you start building anything bigger.",
  },
  {
    number: "02",
    name: "Object-Oriented Python & Advanced Topics",
    week: "Week 2",
    description:
      "Classes, inheritance, decorators, generators, context managers, and the Python standard library. This is the layer that separates someone who has seen Python from someone who can write production-grade code. Technical interviews test for exactly these concepts.",
  },
  {
    number: "03",
    name: "Databases & SQL",
    week: "Week 3",
    description:
      "MySQL, SQLite with Python, database design, queries, joins, and ORM fundamentals. You'll design a small relational database from scratch — the kind of task that appears in almost every backend developer role.",
  },
  {
    number: "04",
    name: "Django Web Framework",
    week: "Weeks 4–5",
    description:
      "Django's MVT pattern, views, models, templates, URL routing, the Django admin panel, forms, and user authentication. By the end of Week 5 you'll have a working multi-page web application running in a browser. Not a demo — something you built.",
  },
  {
    number: "05",
    name: "REST APIs & Django REST Framework",
    week: "Week 6",
    description:
      "What APIs are, how to build REST endpoints, serializers, token-based authentication, and API testing with Postman. Every modern application — mobile app, web app, SaaS product — runs on APIs. This module teaches you how to build the backend that powers them.",
  },
  {
    number: "06",
    name: "React.js Frontend Basics",
    week: "Week 7",
    description:
      "Component architecture, JSX, state, props, hooks, and connecting a React frontend to your Django backend. You don't need to become a full React developer — you need to understand how the complete stack connects. This module gives you that.",
  },
  {
    number: "07",
    name: "Deployment & Version Control",
    week: "Week 8",
    description:
      "Git, GitHub, basic Linux commands, and deploying your project to a live server on the internet. Your work goes live at this stage — accessible from any browser, anywhere. Most short courses skip this step entirely. We don't, because interviewers ask about it.",
  },
  {
    number: "08",
    name: "Generative AI Integration with Python",
    week: "Weeks 9–10",
    description:
      "OpenAI API, prompt engineering basics, and building a real AI-powered feature into your full stack application. You leave this course with a project that has working AI functionality. In 2026, that distinction — between a portfolio that shows AI capability and one that doesn't — is what gets the interview call.",
  },
];

export default function PythonCurriculum() {
  const [openModule, setOpenModule] = useState(0);

  const toggleModule = (index) => {
    setOpenModule(openModule === index ? null : index);
  };

  return (
    <section
      id="curriculum"
      className="bg-[var(--bg)] px-6 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1080px]">

        {/* Section heading */}
        <span className="mb-4 block font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--teal)]">
          10-Week Program
        </span>

        <h2 className="mb-4 max-w-[850px] font-sans text-3xl font-semibold leading-tight tracking-tight text-[var(--text)] sm:text-4xl">
          What You'll Learn — Python Full Stack Curriculum at Mind2i
        </h2>

        <p className="mb-10 max-w-[800px] text-[15px] leading-[1.72] text-[var(--sub)] sm:text-base">
          This is a{" "}
          <span className="text-[var(--amber)]">[DURATION]</span>-week course.
          Every module builds directly on the previous one. By Module 4 you're
          building your first web application. By Module 8, it's connected to
          an AI model and deployed live on the internet.
        </p>

        {/* Modules */}
        <div className="grid gap-[3px]">
          {modules.map((module, index) => {
            const isOpen = openModule === index;

            return (
              <div
                key={module.number}
                className={`overflow-hidden rounded-[var(--r-sm)] border bg-[var(--card)] transition-colors duration-200 ${
                  isOpen
                    ? "border-[var(--amber-line)]"
                    : "border-[var(--border)]"
                }`}
              >
                {/* Module header */}
                <button
                  type="button"
                  onClick={() => toggleModule(index)}
                  className="flex w-full cursor-pointer items-center gap-[18px] px-5 py-5 text-left transition-colors duration-200 hover:bg-[var(--card-alt)] md:px-[26px]"
                  aria-expanded={isOpen}
                >
                  {/* Number */}
                  <span className="min-w-7 font-mono text-xs font-medium text-[var(--teal)]">
                    {module.number}
                  </span>

                  {/* Name */}
                  <span className="flex-1 font-sans text-[14.5px] font-semibold text-[var(--text)]">
                    {module.name}
                  </span>

                  {/* Week */}
                  <span className="hidden rounded px-[9px] py-1 font-mono text-[10.5px] text-[var(--muted)] md:block md:bg-white/[0.04]">
                    {module.week}
                  </span>

                  {/* Arrow */}
                  <span
                    className={`text-lg leading-none text-[var(--muted)] transition-all duration-200 ${
                      isOpen
                        ? "rotate-90 text-[var(--amber)]"
                        : ""
                    }`}
                  >
                    ›
                  </span>
                </button>

                {/* Module body */}
                {isOpen && (
                  <div className="px-5 pb-[22px] md:pl-[74px] md:pr-[26px]">
                    <p className="text-[14px] leading-[1.76] text-[var(--sub)]">
                      {module.description}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}