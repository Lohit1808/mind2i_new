"use client";

import { useState } from "react";
import EnquiryModal from "@/components/EnquiryModal";

const courses = [
  {
    id: 1,
    image: "/images/courses/python.jpg",
    tag: "BESTSELLER",
    tagColor: "bg-blue-100 text-blue-700",
    title: "Python Full Stack",
    duration: "6 Months",
    projects: "25 Projects",
    internship: "Internship",
    salary: "₹5–8 LPA",
    button: "Enroll Now — Next Batch Jul 20",
    features: [
      "Django, REST APIs, PostgreSQL, React",
      "Paid internship included",
      "Placement support — 150+ partners",
      "Google & Mind2i certificates",
    ],
    curriculum: [
      {
        title: "Weeks 1–3: Python Foundations",
        desc: "Variables, Control Flow, Functions, OOP, Error Handling",
      },
      {
        title: "Weeks 4–6: Data & SQL",
        desc: "Pandas, NumPy, SQL Queries, Database Design",
      },
      {
        title: "Weeks 7–10: Django Backend",
        desc: "REST APIs, Authentication, Deployment",
      },
      {
        title: "Weeks 11–14: React Frontend",
        desc: "Components, Redux, API Integration",
      },
      {
        title: "Weeks 15–18: Internship",
        desc: "Production Project + Internship",
      },
      {
        title: "Weeks 19–24: Placement",
        desc: "Resume, Mock Interviews, Referrals",
      },
    ],
  },

  {
    id: 2,
    image: "/images/courses/ai.jpg",
    tag: "HOT",
    tagColor: "bg-orange-100 text-orange-700",
    title: "Artificial Intelligence & ML",
    duration: "5 Months",
    projects: "20 Projects",
    internship: "Internship",
    salary: "₹7–12 LPA",
    button: "Enroll Now — Next Batch Aug 5",
    features: [
      "Deep Learning",
      "Computer Vision",
      "Model Deployment on AWS",
      "Industry Certificates",
    ],
    curriculum: [
      {
        title: "Weeks 1–2",
        desc: "Python, Statistics, Linear Algebra",
      },
      {
        title: "Weeks 3–5",
        desc: "Machine Learning Algorithms",
      },
      {
        title: "Weeks 6–9",
        desc: "Deep Learning with TensorFlow & PyTorch",
      },
      {
        title: "Weeks 10–13",
        desc: "NLP, BERT, Computer Vision",
      },
      {
        title: "Weeks 14–17",
        desc: "Docker, FastAPI, AWS",
      },
      {
        title: "Weeks 18–20",
        desc: "Internship + Placement",
      },
    ],
  },

  {
    id: 3,
    image: "/images/courses/datascience.jpg",
    tag: "TRENDING",
    tagColor: "bg-green-100 text-green-700",
    title: "Data Analytics & Power BI",
    duration: "4 Months",
    projects: "15 Projects",
    internship: "Internship",
    salary: "₹4.5–7 LPA",
    button: "Enroll Now — Next Batch Aug 10",
    features: [
      "SQL",
      "Python",
      "Excel",
      "Power BI",
    ],
    curriculum: [
      {
        title: "Weeks 1–3",
        desc: "Excel + SQL Fundamentals",
      },
      {
        title: "Weeks 4–6",
        desc: "Python for Analytics",
      },
      {
        title: "Weeks 7–10",
        desc: "Power BI Dashboard Development",
      },
      {
        title: "Weeks 11–13",
        desc: "Business Case Studies",
      },
      {
        title: "Weeks 14–16",
        desc: "Internship + Placement",
      },
    ],
  },

  {
    id: 4,
    image: "/images/courses/ai.jpg",
    tag: "",
    tagColor: "",
    title: "Machine Learning",
    duration: "5 Months",
    projects: "18 Projects",
    internship: "Internship",
    salary: "₹6–10 LPA",
    button: "Enroll Now — Next Batch Aug 18",
    features: [
      "Scikit-Learn",
      "XGBoost",
      "Feature Engineering",
      "Placement Support",
    ],
    curriculum: [
      {
        title: "Module 1",
        desc: "Python, NumPy, Pandas",
      },
      {
        title: "Module 2",
        desc: "Supervised Learning",
      },
      {
        title: "Module 3",
        desc: "Model Tuning",
      },
      {
        title: "Module 4",
        desc: "Projects + Internship",
      },
    ],
  },

  {
    id: null,
    image: "/images/courses/datascience.jpg",
    tag: "",
    tagColor: "",
    title: "Cloud Computing (AWS)",
    duration: "3 Months",
    projects: "10 Projects",
    internship: "AWS Labs",
    salary: "₹5–9 LPA",
    button: "Enroll Now — Next Batch Sep 1",
    features: [
      "EC2",
      "S3",
      "Lambda",
      "IAM & VPC",
    ],
    curriculum: [
      {
        title: "Month 1",
        desc: "AWS Core Services",
      },
      {
        title: "Month 2",
        desc: "Serverless + RDS",
      },
      {
        title: "Month 3",
        desc: "DevOps + Certification",
      },
    ],
  },

  {
    id: 5,
    image: "/images/courses/python.jpg",
    tag: "",
    tagColor: "",
    title: "React JS Full Stack",
    duration: "4 Months",
    projects: "12 Projects",
    internship: "Internship",
    salary: "₹4.5–8 LPA",
    button: "Enroll Now",
    features: [
      "React",
      "Redux",
      "Node.js",
      "MongoDB",
    ],
    curriculum: [
      {
        title: "Month 1",
        desc: "HTML, CSS, JavaScript",
      },
      {
        title: "Month 2",
        desc: "React + Redux",
      },
      {
        title: "Month 3",
        desc: "Node + Express + MongoDB",
      },
      {
        title: "Month 4",
        desc: "Projects + Internship",
      },
    ],
  },
];

export default function FeaturedCourses() {
  const [openIndex, setOpenIndex] = useState(null);

  const [showEnquiryModal, setShowEnquiryModal] = useState(false);

  const [selectedCourse, setSelectedCourse] = useState("");

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleEnroll = (courseId) => {
    if (!courseId) {
      // Cloud Computing doesn't have a Course ID
      // in the current backend yet.
      setSelectedCourse("");
    } else {
      setSelectedCourse(String(courseId));
    }

    setShowEnquiryModal(true);
  };

  return (
    <>
      <section
        id="courses"
        className="bg-slate-50 py-20"
        aria-labelledby="courses-heading"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          {/* Heading */}
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <span className="inline-block rounded-full bg-blue-100 px-4 py-1 text-sm font-semibold text-blue-700">
              Learning Paths
            </span>

            <h2
              id="courses-heading"
              className="mt-4 text-4xl font-bold text-slate-900"
            >
              Choose Your Career Path
            </h2>

            <p className="mt-4 text-lg text-slate-600">
              Industry-curated curriculums designed for placement from day one.
            </p>
          </div>

          {/* Cards */}
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

            {courses.map((course, index) => (
              <article
                key={course.title}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >

                {/* ============================= */}
                {/* COURSE IMAGE */}
                {/* ============================= */}

                <div className="relative h-44 overflow-hidden bg-slate-100">

                  <img
                    src={course.image}
                    alt={course.title}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />

                  {/* Course Badge */}
                  {course.tag && (
                    <span
                      className={`absolute left-4 top-4 rounded-md px-3 py-1 text-xs font-bold uppercase tracking-wider shadow-sm ${course.tagColor}`}
                    >
                      {course.tag}
                    </span>
                  )}

                </div>

                {/* ============================= */}
                {/* CARD CONTENT */}
                {/* ============================= */}

                <div className="p-7">

                  {/* Course Title */}
                  <h3 className="text-2xl font-bold text-slate-900">
                    {course.title}
                  </h3>

                  {/* Course Meta */}
                  <div className="mt-5 flex flex-wrap gap-4 text-sm text-slate-500">
                    <span>⏱ {course.duration}</span>

                    <span>📁 {course.projects}</span>

                    <span>🏢 {course.internship}</span>
                  </div>

                  {/* Salary */}
                  <div className="mt-5 inline-flex rounded-lg bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
                    Avg. Package: {course.salary}
                  </div>

                  {/* Features */}
                  <ul className="mt-6 space-y-3">
                    {course.features.map((feature, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-slate-700"
                      >
                        <span className="mt-1 text-green-600">
                          ✔
                        </span>

                        <span>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Curriculum Toggle */}
                  <button
                    type="button"
                    onClick={() => toggle(index)}
                    className="mt-6 flex items-center font-semibold text-blue-600 hover:text-blue-700"
                  >
                    {openIndex === index ? "▼" : "▶"}&nbsp;

                    {openIndex === index
                      ? "Hide curriculum"
                      : "View curriculum"}
                  </button>

                  {/* Curriculum */}
                  {openIndex === index && (
                    <div className="mt-5 rounded-xl bg-slate-50 p-5">

                      {course.curriculum.map((week, i) => (
                        <div
                          key={i}
                          className="border-b border-slate-200 py-3 last:border-none"
                        >
                          <h4 className="font-semibold text-slate-800">
                            {week.title}
                          </h4>

                          <p className="mt-1 text-sm text-slate-600">
                            {week.desc}
                          </p>
                        </div>
                      ))}

                    </div>
                  )}

                  {/* ============================= */}
                  {/* ENROLL BUTTON */}
                  {/* ============================= */}

                  <button
                    type="button"
                    onClick={() => handleEnroll(course.id)}
                    className="mt-8 w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"
                  >
                    {course.button}
                  </button>

                </div>
              </article>
            ))}

          </div>
        </div>
      </section>

      {/* ====================================== */}
      {/* SAME COURSE ENQUIRY MODAL */}
      {/* ====================================== */}

      {showEnquiryModal && (
        <EnquiryModal
          isOpen={showEnquiryModal}
          onClose={() => {
            setShowEnquiryModal(false);
            setSelectedCourse("");
          }}
          enquiryType="demo"
          selectedCourse={selectedCourse}
        />
      )}
    </>
  );
}