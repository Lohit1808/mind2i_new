"use client";

import { useState } from "react";
import EnquiryModal from "@/components/EnquiryModal";

export default function FAQAndCTA() {
  const [openIndex, setOpenIndex] = useState(null);
  const [showEnquiryModal, setShowEnquiryModal] = useState(false);

  const faqs = [
    {
      question: "Do I need prior coding experience to join?",
      answer:
        "No. The course starts with Python fundamentals from scratch. Module 1 covers variables, loops, functions, and data handling. Over 40% of students in our AI batches come from non-CS backgrounds — commerce, arts, mechanical engineering, BPO. All of them completed the course.",
    },
    {
      question: "What salary can I expect after the AI and ML course?",
      answer:
        "Entry-level AI/ML roles in Bangalore start at Rs 4–8 LPA. With 1–2 years of experience this typically moves to Rs 8–15 LPA. Mind2i AI alumni have received offers from Rs 4.5 LPA to Rs 14 LPA. The range depends on your project portfolio, interview performance, and the specific role.",
    },
    {
      question: "What is the duration and fee for the AI course?",
      answer:
        "The weekday batch runs 5 months (20 weeks). The weekend batch covers the same curriculum over 6 months. Fee is Rs 55,000 for hybrid batches and Rs 50,000 for online-only. Zero-cost EMI available up to 12 months. Call 9606561789 for instalment options.",
    },
    {
      question: "Will I get a job after the AI course?",
      answer:
        "Mind2i provides placement support — resume building, mock technical interviews, and direct introductions to our AI hiring partner companies by name. Our last three AI batches achieved 92% placement within 75 days of course completion. The effort you put into building projects during the course directly determines how quickly placement happens.",
    },
    {
      question: "Can I join while working full-time?",
      answer:
        "Yes. The weekend batch runs 9 AM to 1 PM on Saturday and Sunday. There’s also a live online batch Mon / Wed / Fri evenings. Several students in our current AI batches are employed full-time and completing the course without quitting their jobs.",
    },
    {
      question: "What projects will I build during the AI course?",
      answer:
        "Six projects: a BERT-based sentiment classifier, a CNN image recognition app, a customer churn predictor using ensemble ML, a real-time YOLO object detector, an AI chatbot using LangChain and RAG, and a production ML API deployed on AWS SageMaker. All six have live URLs reviewed by your trainer before they go to hiring partners.",
    },
    {
      question: "How is Mind2i different from Coursera or YouTube?",
      answer:
        "Coursera and YouTube give you content. Mind2i gives you live instruction, feedback on your code, a paid internship with real deliverables, and an introduction to a hiring manager by name. When you finish the Mind2i AI course, you have six deployed projects with live URLs, a reviewed resume, and mock interview experience. YouTube doesn’t give you an interview call.",
    },
    {
      question: "Are the classes live or pre-recorded?",
      answer:
        "All sessions are live. The trainer codes in front of you, makes mistakes in real time, and explains the debugging process out loud. Session recordings are available to review at your own pace, but the primary format is live instruction.",
    },
  ];

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const openWhatsApp = () => {
    window.open(
      "https://wa.me/919606561789",
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <>
      {/* ================= FAQ ================= */}
      <section className="bg-[#F8FAFC] py-20" id="faq">
        <div className="mx-auto max-w-[1100px] px-5">

          {/* Heading */}
          <p className="mb-2 text-center text-[11px] font-bold uppercase tracking-[2px] text-[#2563EB]">
            Questions & Answers
          </p>

          <h2 className="text-center font-['Manrope'] text-[32px] font-extrabold tracking-[-0.8px] text-[#0F172A] md:text-[38px]">
            Frequently asked about the AI course
          </h2>

          {/* FAQ List */}
          <div className="mx-auto mt-10 max-w-[740px]">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={index}
                  className="mb-2.5 overflow-hidden rounded-xl border border-[#E2E8F0] bg-white"
                >
                  {/* Question */}
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    className={`flex w-full items-center justify-between gap-5 px-5 py-[18px] text-left font-['Manrope'] text-[15px] font-bold text-[#0F172A] transition-colors duration-150 ${
                      isOpen ? "bg-[#F8FAFC]" : "hover:bg-[#F8FAFC]"
                    }`}
                  >
                    <span>{faq.question}</span>

                    <span
                      className={`flex-shrink-0 text-[24px] font-light leading-none text-[#2563EB] transition-transform duration-200 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      +
                    </span>
                  </button>

                  {/* Answer */}
                  <div
                    className={`grid transition-all duration-300 ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 pb-[18px] text-[14px] leading-[1.7] text-[#64748B]">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="bg-white px-5 py-20">
        <div className="mx-auto max-w-[1100px]">
          <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#0C4A6E] px-6 py-14 text-center md:px-16 md:py-16">

            {/* Decorative glow */}
            <div className="pointer-events-none absolute -left-10 -top-[40%] h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.12),transparent_70%)]" />

            {/* Content */}
            <div className="relative">

              <h2 className="mx-auto mb-4 max-w-[900px] font-['Manrope'] text-[28px] font-black leading-[1.15] tracking-[-1px] text-white md:text-[38px]">
                The AI job market in Bangalore is real. The question is whether
                your profile is ready for it.
              </h2>

              <p className="mx-auto mb-8 max-w-[500px] text-[15px] leading-[1.6] text-[#94A3B8] md:text-[16px]">
                Book a free demo class and see how we teach — not just what we
                teach. No fee. No pressure to enrol the same day.
              </p>

              {/* Book Free Demo */}
              <div className="mx-auto mb-4 flex max-w-[480px] justify-center">
                <button
                  type="button"
                  onClick={() => setShowEnquiryModal(true)}
                  className="rounded-[8px] bg-[#2563EB] px-8 py-[14px] text-[15px] font-bold text-white transition-all duration-200 hover:bg-[#1D4ED8]"
                >
                  Book Free Demo →
                </button>
              </div>

              {/* Benefits */}
              <p className="relative text-[12px] text-[#CBD5E1]">
                <span className="font-semibold text-[#10B981]">✓</span>{" "}
                Free demo class

                <span className="mx-2">·</span>

                <span className="font-semibold text-[#10B981]">✓</span>{" "}
                No registration fee

                <span className="mx-2">·</span>

                <span className="font-semibold text-[#10B981]">✓</span>{" "}
                Seats filling fast
              </p>

              {/* WhatsApp */}
              <button
                type="button"
                onClick={openWhatsApp}
                className="relative mt-4 inline-flex items-center gap-2 text-[14px] font-bold text-[#25D366] transition-opacity hover:opacity-80"
              >
                <span className="text-[18px]">💬</span>
                Or WhatsApp us directly on 9606561789
              </button>

            </div>
          </div>
        </div>
      </section>

      {/* ================= ENQUIRY MODAL ================= */}
      {showEnquiryModal && (
        <EnquiryModal
          isOpen={showEnquiryModal}
          onClose={() => setShowEnquiryModal(false)}
          enquiryType="demo"
        />
      )}
    </>
  );
}