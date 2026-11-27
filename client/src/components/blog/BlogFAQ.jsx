"use client";

import { useState } from "react";

export default function BlogFAQ() {
  const [open, setOpen] = useState(null);

  const faqs = [
    {
      question: "What is Python Full Stack Development?",
      answer:
        "Python Full Stack Development combines frontend technologies like HTML, CSS, JavaScript and React with backend technologies like Python, Django and databases."
    },
    {
      question: "Is Python Full Stack a good career?",
      answer:
        "Yes. It is one of the most in-demand careers with opportunities in startups, product companies and MNCs."
    },
    {
      question: "Which framework is used in Python Full Stack?",
      answer:
        "Django and Flask are the most popular Python frameworks for web development."
    }
  ];

  return (
    <section className="blog-faq">
      <h2>Frequently Asked Questions</h2>

      {faqs.map((faq, index) => (
        <div className="faq-item" key={index}>
          <div
            className="faq-question"
            onClick={() => setOpen(open === index ? null : index)}
          >
            <h4>{faq.question}</h4>

            <span>{open === index ? "−" : "+"}</span>
          </div>

          {open === index && (
            <div className="faq-answer">
              <p>{faq.answer}</p>
            </div>
          )}
        </div>
      ))}
    </section>
  );
}