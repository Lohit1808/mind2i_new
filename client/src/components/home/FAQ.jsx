// "use client";

// import { useState } from "react";
// import { FaChevronDown, FaChevronUp } from "react-icons/fa";

// const faqs = [
//   {
//     question: "Who can enroll in Mind2i courses?",
//     answer:
//       "Anyone interested in learning Python, AI, Full Stack Development, Data Science, or related technologies can enroll. Our courses are designed for students, fresh graduates, and working professionals.",
//   },
//   {
//     question: "Are the classes live or recorded?",
//     answer:
//       "We offer both live instructor-led sessions and recorded lectures so you can learn at your own pace.",
//   },
//   {
//     question: "Will I receive a certificate?",
//     answer:
//       "Yes. After successfully completing the course, you will receive a course completion certificate.",
//   },
//   {
//     question: "Do you provide placement assistance?",
//     answer:
//       "Yes. We provide career guidance, resume reviews, interview preparation, and placement assistance for eligible programs.",
//   },
//   {
//     question: "How can I contact Mind2i?",
//     answer:
//       "You can contact us through the Contact page, email, WhatsApp, or phone. Our support team will be happy to help you.",
//   },
// ];

// export default function FAQ() {
//   const [active, setActive] = useState(null);

//   const toggle = (index) => {
//     setActive(active === index ? null : index);
//   };

//   return (
//     <section className="py-24 bg-slate-50">
//       <div className="max-w-5xl mx-auto px-6">

//         <div className="text-center mb-16">

//           <span className="text-teal-600 font-semibold uppercase tracking-wider">
//             FAQ
//           </span>

//           <h2 className="text-4xl font-bold mt-4">
//             Frequently Asked Questions
//           </h2>

//           <p className="text-gray-600 mt-5 text-lg">
//             Find answers to the most common questions about our courses.
//           </p>

//         </div>

//         <div className="space-y-5">

//           {faqs.map((faq, index) => (

//             <div
//               key={index}
//               className="bg-white rounded-xl shadow"
//             >

//               <button
//                 onClick={() => toggle(index)}
//                 className="w-full flex justify-between items-center px-6 py-5 text-left"
//               >

//                 <span className="font-semibold text-lg">
//                   {faq.question}
//                 </span>

//                 {active === index ? (
//                   <FaChevronUp />
//                 ) : (
//                   <FaChevronDown />
//                 )}

//               </button>

//               {active === index && (

//                 <div className="px-6 pb-6 text-gray-600 leading-7">
//                   {faq.answer}
//                 </div>

//               )}

//             </div>

//           ))}

//         </div>

//       </div>
//     </section>
//   );
// }
"use client";

import { useState } from "react";

const faqs = [
  {
    question: "Does Mind2i guarantee placement?",
    answer:
      "Yes — we provide dedicated placement assistance including resume building, mock interviews, HR coaching, and direct referrals to 150+ partner companies. Our current placement rate stands at 95% across all courses since 2020. We stay with you until you're placed.",
  },
  {
    question: "Is the internship paid?",
    answer:
      "Yes. All internships included in our programs are stipend-based with real companies. The stipend ranges from ₹5,000 to ₹15,000 per month depending on the role and company. This is not a fake internship — you'll work on live projects with a real team.",
  },
  {
    question: "What are the fees and EMI options?",
    answer:
      "Fees vary by course, typically ₹40,000–₹75,000. We offer 0% interest no-cost EMI up to 12 months so you can pay as you earn. Contact our counsellors at 9606561789 for exact fee structures and scholarship eligibility.",
  },
  {
    question: "Who can join — do I need a coding background?",
    answer:
      "No prior coding experience required. We welcome engineering students, degree graduates (any stream), working professionals, and career switchers from any background — commerce, arts, BPO, teaching. We start from absolute basics in every course.",
  },
  {
    question: "What certificates will I receive?",
    answer:
      "You receive a Mind2i completion certificate, individual project certificates, and mentorship to earn industry certifications from Google, AWS, and Microsoft relevant to your course path. These are the certificates hiring managers actually recognise.",
  },
  {
    question: "Are classes online or offline?",
    answer:
      "We offer both. Most courses are available in hybrid format — attend live from anywhere in India, or join our Bangalore centre in person. All sessions are live, not recorded. Weekend and evening batches are available for working professionals.",
  },
  {
    question: "How is Mind2i different from YouTube / Udemy courses?",
    answer:
      "YouTube teaches concepts. Mind2i teaches you how to get hired. The difference is live mentors who review your code, a paid internship on your resume, a placement team that refers you to companies directly, and a peer group of 20 people going through the same journey with you. You can't get that from a ₹499 course.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-slate-50 py-20"
    >
      <div className="mx-auto max-w-5xl px-6">

        {/* Heading */}

        <div className="text-center">

          <span className="inline-block rounded-full bg-blue-100 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-blue-700">
            FAQ
          </span>

          <h2
            id="faq-heading"
            className="mt-5 text-4xl font-extrabold text-slate-900"
          >
            Common Questions
          </h2>

          <p className="mt-4 text-lg text-slate-500">
            Honest answers — no marketing fluff.
          </p>

        </div>

        {/* FAQ List */}

        <div className="mt-14 space-y-4">

          {faqs.map((faq, index) => {

            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
              >

                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between px-6 py-5 text-left"
                >

                  <span className="text-lg font-semibold text-slate-900">
                    {faq.question}
                  </span>

                  <span className="text-3xl font-light text-blue-600">
                    {isOpen ? "−" : "+"}
                  </span>

                </button>

                {isOpen && (

                  <div
                    role="region"
                    className="border-t border-slate-100 px-6 pb-6 pt-4"
                  >

                    <p className="leading-8 text-slate-600">
                      {faq.answer}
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