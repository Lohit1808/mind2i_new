// import Link from "next/link";
// import { FaArrowRight } from "react-icons/fa";

// export default function CTA() {
//   return (
//     <section className="py-24">

//       <div className="max-w-7xl mx-auto px-6">

//         <div className="bg-gradient-to-r from-teal-600 to-cyan-600 rounded-3xl px-10 py-20 text-center text-white">

//           <h2 className="text-4xl lg:text-5xl font-bold">

//             Start Your Learning Journey Today

//           </h2>

//           <p className="mt-6 text-lg max-w-3xl mx-auto text-teal-50 leading-8">

//             Join thousands of learners who are building successful careers
//             in Python, Artificial Intelligence, Data Science, Full Stack
//             Development and other modern technologies.

//           </p>

//           <div className="mt-10 flex flex-wrap justify-center gap-5">

//             <Link
//               href="/courses"
//               className="bg-white text-teal-700 font-semibold px-8 py-4 rounded-xl hover:bg-gray-100 transition"
//             >
//               Explore Courses
//             </Link>

//             <Link
//               href="/contact"
//               className="border-2 border-white px-8 py-4 rounded-xl font-semibold flex items-center gap-3 hover:bg-white hover:text-teal-700 transition"
//             >
//               Contact Us

//               <FaArrowRight />
//             </Link>

//           </div>

//         </div>

//       </div>

//     </section>
//   );
// }
"use client";

import { useState } from "react";
import Link from "next/link";
import EnquiryModal from "@/components/EnquiryModal";

export default function CTA() {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);

  return (
    <>
      <section
        className="bg-white px-5 py-20"
        aria-label="Final call to action"
      >
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 to-blue-900 px-8 py-16 text-center md:px-16">

          {/* Background Glow */}
          <div className="pointer-events-none absolute -left-20 -top-40 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />

          {/* Heading */}
          <h2 className="font-manrope text-4xl font-extrabold tracking-tight text-white md:text-5xl">
            Still Thinking? Talk to a Real Human.
          </h2>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-slate-300 md:text-lg">
            30 minutes with our career advisors — no sales pitch,
            just honest guidance on whether Mind2i is right for you.
            Free, no obligation.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">

            {/* BOOK FREE DEMO */}
            <button
              type="button"
              onClick={() => setIsEnquiryOpen(true)}
              className="rounded-xl bg-blue-600 px-8 py-4 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700"
            >
              Book Free Demo Class
            </button>

            {/* WHATSAPP */}
            <Link
              href="https://wa.me/919606561789?text=Hi%2C%20I%20want%20to%20know%20more%20about%20Mind2i"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-green-500 px-8 py-4 text-base font-semibold text-white transition-all duration-300 hover:bg-green-600"
            >
              💬 WhatsApp Us Now
            </Link>

          </div>
        </div>
      </section>

      {/* ENQUIRY MODAL */}
      <EnquiryModal
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
        enquiryType="demo"
      />
    </>
  );
}