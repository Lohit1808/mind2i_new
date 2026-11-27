"use client";

import { useState } from "react";
import EnquiryModal from "@/components/EnquiryModal";

const codeText = `import django
from rest_framework import viewsets
from openai import OpenAI
import pandas as pd

class FullStackDeveloper:
    def __init__(self):
        self.stack = [
            'Core Python',
            'Object-Oriented Design',
            'Django + REST APIs',
            'SQL & ORM',
            'React.js',
            'Deployment',
            'Generative AI',
        ]

    def build(self, idea):
        project = self.code(idea)
        return self.deploy(project)

client = OpenAI()
response = client.chat.completions.create(
    model="gpt-4o",
    messages=[
        {
            "role": "system",
            "content": "You are a full stack developer."
        },
        {
            "role": "user",
            "content": "Build something real."
        }
    ]
)

app = django.setup()
`;

export default function PythonHero() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section className="relative flex min-h-[91vh] items-center overflow-hidden bg-[var(--bg)] px-6 py-20">
        {/* Background gradients */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `
              radial-gradient(
                ellipse 65% 55% at 55% 45%,
                rgba(0,201,167,.055) 0%,
                transparent 60%
              ),
              radial-gradient(
                ellipse 45% 40% at 10% 90%,
                rgba(246,166,35,.07) 0%,
                transparent 55%
              )
            `,
          }}
        />

        {/* Dot grid */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,.04) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        {/* Code background */}
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 items-center overflow-hidden pr-[5%] lg:flex">
          <pre className="animate-code-drift whitespace-pre font-mono text-[12.5px] leading-[1.9] text-white/[0.038]">
            {codeText}
          </pre>
        </div>

        {/* Hero content */}
        <div className="relative mx-auto w-full max-w-[1080px]">
          {/* Eyebrow */}
          <div className="mb-[22px] inline-flex items-center gap-[10px] font-mono text-[11.5px] uppercase tracking-[0.1em] text-[var(--teal)]">
            <span className="block h-[1.5px] w-7 bg-[var(--teal)]" />
            Mind2i · Bangalore · 2026
          </div>

          {/* Heading */}
          <h1 className="mb-[26px] max-w-[740px] font-[var(--FD)] text-[clamp(32px,5.2vw,58px)] font-bold leading-[1.07] tracking-[-0.02em] text-[var(--text)]">
            Python Full Stack Course in Bangalore —
            <br />
            <em className="not-italic text-[var(--amber)]">
              Real Internship,
            </em>{" "}
            Live Projects & Placement Support
          </h1>

          {/* Description */}
          <p className="mb-[38px] max-w-[560px] text-[clamp(15px,1.8vw,17.5px)] leading-[1.72] text-[var(--sub)]">
            At Mind2i, we've helped{" "}
            <span className="text-[var(--teal)]">
              [NUMBER OF STUDENTS]
            </span>{" "}
            students from engineering, commerce, and arts backgrounds become
            working Python developers. A{" "}
            <span className="text-[var(--teal)]">[DURATION]</span>-week,
            hands-on program built around what companies in Bangalore are
            actually interviewing for — Core Python, Django, REST APIs,
            deployment, and Generative AI.
          </p>

          {/* Pills */}
          <div className="mb-10 flex flex-wrap gap-[10px]">
            {/* Batch */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-[15px] py-[7px] font-mono text-[11.5px] font-medium text-[var(--sub)]">
              <span className="h-[7px] w-[7px] animate-pulse rounded-full bg-[var(--teal)]" />
              Next batch:{" "}
              <span className="text-[var(--text)]">
                [BATCH START DATE]
              </span>
            </div>

            {/* Seats */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-[15px] py-[7px] font-mono text-[11.5px] font-medium text-[var(--sub)]">
              <span className="h-[7px] w-[7px] animate-pulse rounded-full bg-[var(--amber)]" />
              Seats remaining:{" "}
              <span className="text-[var(--text)]">
                [NUMBER]
              </span>
            </div>

            {/* Demo */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-[15px] py-[7px] font-mono text-[11.5px] font-medium text-[var(--sub)]">
              Free demo class · No registration fee
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            {/* BOOK DEMO */}
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center justify-center rounded-lg bg-[var(--teal)] px-6 py-3 font-semibold text-[var(--bg)] transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90"
            >
              Book a Free Demo Class
            </button>

            {/* CALL US */}
            <a
              href="tel:+919606561789"
              className="inline-flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--card)] px-6 py-3 font-semibold text-[var(--text)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--teal)]"
            >
              Call Us
            </a>

            <span className="text-[12.5px] text-[var(--muted)]">
              No pressure to enrol the same day
            </span>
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