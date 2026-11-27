"use client";

import { useState } from "react";
import EnquiryModal from "@/components/EnquiryModal";

const contacts = [
  {
    label: "WhatsApp",
    value: "+91 9606561789",
  },
  {
    label: "Call us",
    value: "+91 9606561789",
  },
  {
    label: "Next batch",
    value: "Coming Soon · Seats Available",
  },
];

export default function PythonCTA() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleDemoClick = () => {
    setIsModalOpen(true);
  };

  return (
    <>
      <section
        id="cta"
        className="
          border-y border-[var(--border)]
          bg-[var(--card)]
          px-6 py-24
          text-center
        "
        style={{
          background:
            "linear-gradient(135deg, rgba(246,166,35,.07) 0%, rgba(0,201,167,.04) 100%), var(--card)",
        }}
      >
        <div className="mx-auto max-w-[800px]">

          {/* Eyebrow */}
          <span className="mb-5 block font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--teal)]">
            Take the First Step
          </span>

          {/* Heading */}
          <h2 className="mb-3.5 text-[clamp(26px,4vw,42px)] font-bold leading-[1.18] tracking-tight text-white">
            It's a Demo Class, Not a Commitment
          </h2>

          {/* Description */}
          <p className="mx-auto mb-[38px] max-w-[520px] text-base leading-[1.72] text-[var(--sub)]">
            If you've read this far, you already have a sense of whether this
            course fits where you're trying to go. The next step is one session
            — free, at our BTM Layout centre or online. No fee. No pressure to
            enrol the same day. Come and see the session first.
          </p>

          {/* Buttons */}
          <div className="mb-10 flex flex-wrap justify-center gap-3">

            {/* BOOK DEMO */}
            <button
              type="button"
              onClick={handleDemoClick}
              className="
                inline-flex items-center justify-center
                rounded-lg
                bg-[var(--amber)]
                px-6 py-3
                text-sm font-semibold
                text-[#07101c]
                transition
                hover:opacity-90
              "
            >
              Book a Free Demo Class
            </button>

            {/* WHATSAPP */}
            <a
              href="https://wa.me/919606561789?text=Hi%2C%20I%20want%20to%20know%20more%20about%20the%20Python%20Full%20Stack%20course"
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex items-center justify-center
                rounded-lg
                border border-[var(--border)]
                bg-transparent
                px-6 py-3
                text-sm font-semibold
                text-white
                transition
                hover:border-[var(--amber-line)]
                hover:text-[var(--amber)]
              "
            >
              WhatsApp Us
            </a>

          </div>

          {/* Contact information */}
          <div className="flex flex-wrap justify-center gap-8 lg:gap-10">
            {contacts.map((contact) => (
              <div
                key={contact.label}
                className="min-w-[150px] text-center"
              >
                <div className="mb-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--muted)]">
                  {contact.label}
                </div>

                <div className="text-[15px] font-semibold text-white">
                  {contact.value}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ENQUIRY MODAL */}
      <EnquiryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        enquiryType="demo"
      />
    </>
  );
}