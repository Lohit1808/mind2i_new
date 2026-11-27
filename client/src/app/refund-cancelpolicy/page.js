
"use client";

import Link from "next/link";

const sections = [
  { id: "payment", number: "01", title: "Payment & Third-Party Gateways" },
  { id: "approval", number: "02", title: "Your Approval" },
  { id: "refund-policy", number: "03", title: "Refund & Cancellation Policy" },
  { id: "refund-process", number: "04", title: "In Case of Refunds" },
  { id: "contact", number: "05", title: "Contact Us" },
];

export default function RefundCancellationPage() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);

    if (element) {
      const yOffset = -100;
      const y =
        element.getBoundingClientRect().top +
        window.scrollY +
        yOffset;

      window.scrollTo({
        top: y,
        behavior: "smooth",
      });
    }
  };

  return (
    <main className="min-h-screen bg-white text-slate-800">
      {/* =========================================================
          HERO / BANNER
      ========================================================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950">
        {/* Background decorations */}
        <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="absolute -bottom-32 right-1/4 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 sm:px-8 lg:grid-cols-[1fr_420px] lg:px-10 lg:py-24">
          {/* LEFT SIDE */}
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-blue-200 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-blue-400" />
              Mind2i Policies
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Refund & Cancellation Policy
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              Please review our refund and cancellation terms before
              purchasing any service, program, or course from Mind2i.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <div className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 backdrop-blur-sm">
                <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  Refund Window
                </p>

                <p className="mt-1 text-sm font-semibold text-white">
                  15 Days
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 backdrop-blur-sm">
                <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  Processing Time
                </p>

                <p className="mt-1 text-sm font-semibold text-white">
                  5–7 Working Days
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE - BANNER IMAGE / ILLUSTRATION */}
          <div className="relative flex min-h-[280px] items-center justify-center lg:min-h-[340px]">
            {/* Glow */}
            <div className="absolute h-64 w-64 rounded-full bg-blue-500/20 blur-3xl" />

            {/* Main illustration card */}
            <div className="relative w-full max-w-[380px] rounded-[2rem] border border-white/10 bg-white/10 p-5 shadow-2xl backdrop-blur-xl">
              <div className="rounded-[1.5rem] bg-white p-7">
                {/* Illustration */}
                <div className="relative mx-auto flex h-44 w-44 items-center justify-center">
                  {/* Circular background */}
                  <div className="absolute inset-0 rounded-full bg-blue-50" />

                  {/* Outer ring */}
                  <div className="absolute inset-4 rounded-full border-2 border-dashed border-blue-200" />

                  {/* Document */}
                  <div className="relative h-28 w-24 rounded-xl border border-slate-200 bg-white shadow-lg">
                    <div className="absolute left-4 right-4 top-5 h-2 rounded-full bg-slate-200" />
                    <div className="absolute left-4 right-8 top-11 h-2 rounded-full bg-slate-200" />
                    <div className="absolute left-4 right-5 top-[68px] h-2 rounded-full bg-slate-200" />

                    {/* Rupee */}
                    <div className="absolute -right-6 -top-5 flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-2xl font-bold text-white shadow-lg">
                      ₹
                    </div>

                    {/* Check */}
                    <div className="absolute -bottom-5 -left-5 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-2xl font-bold text-white shadow-lg">
                      ✓
                    </div>
                  </div>
                </div>

                <div className="mt-5 text-center">
                  <p className="text-lg font-bold text-slate-900">
                    Refund Support
                  </p>

                  <p className="mt-1 text-sm text-slate-500">
                    Clear & transparent payment policies
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-center gap-2">
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                    15-Day Policy
                  </span>

                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">
                    Secure
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          INTRO
      ========================================================= */}
      <section className="mx-auto max-w-7xl px-6 pt-14 sm:px-8 lg:px-10">
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8 lg:p-10">
          <div className="flex gap-5">
            <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-xl text-white sm:flex">
              ₹
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
                Please read carefully
              </p>

              <h2 className="mt-2 text-2xl font-bold text-slate-900">
                Refund & Cancellation Policy
              </h2>

              <p className="mt-4 leading-8 text-slate-600">
                To purchase any service, goods, or program from Mind2i, you
                need an internet connection and a valid payment method.
              </p>

              <p className="mt-4 leading-8 text-slate-600">
                Payments are facilitated through our partner payment
                gateways, and we do not retain any personal information
                required during the transaction process.
              </p>

              <p className="mt-4 leading-8 text-slate-600">
                Before using their services, you must agree to the terms
                provided by third-party companies such as ShopSe. Mind2i is
                not responsible for any data loss caused by these
                third-party payment providers.
              </p>

              <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50 p-5">
                <p className="text-sm leading-7 text-blue-900">
                  <strong>Important:</strong> Please make sure you understand
                  the refund eligibility requirements before enrolling in a
                  Mind2i program or service.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          KEY POINTS
      ========================================================= */}
      <section className="mx-auto max-w-7xl px-6 py-14 sm:px-8 lg:px-10">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
            Quick overview
          </p>

          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Refund Policy at a Glance
          </h2>

          <p className="mt-3 max-w-3xl leading-7 text-slate-600">
            Here are the key points you should know before making a
            purchase.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <InfoCard
            title="15-Day Refund Window"
            text="Refund eligibility applies during the initial 15-day trial period, subject to the conditions below."
          />

          <InfoCard
            title="Master Program"
            text="The Master Program is excluded from the standard 15-day refund policy."
          />

          <InfoCard
            title="Student Loans"
            text="Refund or loan cancellation is not available once a student loan has been approved."
          />

          <InfoCard
            title="Attendance Requirement"
            text="Students must attend at least 70% of trial-phase classes during the 15-day period."
          />

          <InfoCard
            title="Original Payment Source"
            text="Approved refunds are returned to the original payment method used during purchase."
          />

          <InfoCard
            title="5–7 Working Days"
            text="Once processed, refunds may take 5–7 working days to appear in the original account."
          />
        </div>
      </section>

      {/* =========================================================
          MAIN CONTENT
      ========================================================= */}
      <section className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-14 sm:px-8 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-[280px_minmax(0,1fr)]">
            {/* TABLE OF CONTENTS */}
            <aside className="lg:sticky lg:top-24 lg:h-fit">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                  Contents
                </p>

                <h3 className="mt-2 text-lg font-bold text-slate-900">
                  Refund Policy
                </h3>

                <nav className="mt-5 space-y-1">
                  {sections.map((section) => (
                    <button
                      key={section.id}
                      onClick={() => scrollToSection(section.id)}
                      className="flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-slate-600 transition hover:bg-blue-50 hover:text-blue-700"
                    >
                      <span className="shrink-0 text-xs font-bold text-slate-400">
                        {section.number}
                      </span>

                      <span className="leading-5">
                        {section.title}
                      </span>
                    </button>
                  ))}
                </nav>
              </div>
            </aside>

            {/* CONTENT */}
            <article className="min-w-0 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
              {/* 01 */}
              <PolicySection
                id="payment"
                number="01"
                title="Payment & Third-Party Payment Gateways"
              >
                <Paragraph>
                  To purchase any service, goods, or program from Mind2i,
                  you need an internet connection and a valid payment
                  method.
                </Paragraph>

                <Paragraph>
                  Payments are facilitated through our partner payment
                  gateways, and we do not retain any personal information
                  required during the transaction process.
                </Paragraph>

                <Paragraph>
                  Before using their services, you must agree to the terms
                  provided by third-party companies such as ShopSe.
                </Paragraph>

                <Paragraph>
                  Mind2i is not responsible for any data loss caused by
                  these third-party payment providers.
                </Paragraph>

                <Paragraph>
                  You must agree to pay for services using the available
                  payment options on your chosen platform.
                </Paragraph>
              </PolicySection>

              {/* 02 */}
              <PolicySection
                id="approval"
                number="02"
                title="What Does Your Approval Mean to Us?"
              >
                <div className="rounded-2xl border border-blue-100 bg-blue-50 p-6">
                  <p className="text-[15px] leading-8 text-blue-900">
                    By using our website, creating an account, or making a
                    purchase, you agree to our Refund Policy.
                  </p>
                </div>
              </PolicySection>

              {/* 03 */}
              <PolicySection
                id="refund-policy"
                number="03"
                title="What's the Refund & Cancellation Policy?"
              >
                <Paragraph>
                  The refund policy becomes void under the following
                  scenarios:
                </Paragraph>

                <div className="space-y-4">
                  <Rule
                    number="1"
                    title="After the 15-Day Trial Period"
                    text="A user is not eligible for a refund after the initial trial period of 15 days unless they contact Mind2i beforehand."
                  />

                  <Rule
                    number="2"
                    title="Master Program"
                    text="The Master Program is excluded. Please refer to the Terms & Conditions specified for the Master Program."
                  />

                  <Rule
                    number="3"
                    title="Approved Student Loan"
                    text="If the user opted for a student loan via Mind2i and the loan is already approved at the time of applying for a refund, no refund or loan cancellation will be possible and the 15-day refund policy will become void."
                  />

                  <Rule
                    number="4"
                    title="Violation of Terms & Conditions"
                    text="If a user violates any Terms and Conditions listed on the Mind2i website and leaves the course, Mind2i will terminate their access."
                  />

                  <Rule
                    number="5"
                    title="Sharing Credentials"
                    text="If a user shares credentials without Mind2i's approval, leading to fines or expulsion from the course, the refund policy becomes void."
                  />

                  <Rule
                    number="6"
                    title="False or Inaccurate Information"
                    text="If Mind2i must permanently cease course access due to false or inaccurate information or illegally managed documents, the refund policy becomes void."
                  />

                  <Rule
                    number="7"
                    title="Required Documents Not Submitted"
                    text="If candidates have not submitted the required documents for application completion even after three successive notices, Mind2i will cease their LMS access."
                  />

                  <Rule
                    number="8"
                    title="Less Than 70% Trial Attendance"
                    text="If a user is enrolled in a course but has not attended 70% of the trial-phase classes within the 15 days of enrollment, the refund policy becomes void."
                  />
                </div>
              </PolicySection>

              {/* 04 */}
              <PolicySection
                id="refund-process"
                number="04"
                title="In Case of Refunds"
              >
                <Paragraph>
                  Refunds will be issued to the original payment source used
                  at the time of purchase.
                </Paragraph>

                <div className="my-6 rounded-2xl border border-emerald-100 bg-emerald-50 p-6">
                  <p className="text-sm font-bold uppercase tracking-wide text-emerald-700">
                    Example
                  </p>

                  <p className="mt-3 text-[15px] leading-8 text-emerald-900">
                    If payment was made via credit card, the refund will be
                    processed to the same credit card within 5–7 working
                    days.
                  </p>
                </div>

                <Paragraph>
                  Proof of purchase or a receipt is required to complete
                  your return.
                </Paragraph>

                <SubHeading>
                  If You Encounter Issues With the Refund Process
                </SubHeading>

                <BulletList
                  items={[
                    "Contact your credit card provider, as it may take some time for the refund to appear on your account.",
                    "Contact your bank, as there may be a delay in processing refunds.",
                    "If you have followed all the above steps and still have not received your refund, contact us at finance@mind2i.com.",
                  ]}
                />
              </PolicySection>

              {/* 05 */}
              <PolicySection
                id="contact"
                number="05"
                title="For Cancellations, Please Contact Us"
              >
                <Paragraph>
                  For cancellation-related requests, please contact Mind2i
                  using the email address below.
                </Paragraph>

                <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                    Cancellation Email
                  </p>

                  <a
                    href="mailto:mind2i.info@gmail.com"
                    className="mt-3 block text-xl font-bold text-blue-600 hover:underline"
                  >
                    mind2i.info@gmail.com
                  </a>
                </div>

                <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                    Refund Support
                  </p>

                  <a
                    href="mailto:finance@mind2i.com"
                    className="mt-3 block text-lg font-semibold text-blue-600 hover:underline"
                  >
                    finance@mind2i.com
                  </a>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Contact this address if you have followed the refund
                    process but have not received your eligible refund.
                  </p>
                </div>
              </PolicySection>
            </article>
          </div>
        </div>
      </section>

      {/* =========================================================
          FINAL CTA
      ========================================================= */}
      <section className="bg-slate-950">
        <div className="mx-auto max-w-5xl px-6 py-16 text-center sm:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
            Mind2i Support
          </p>

          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Need help with a refund or cancellation?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-400">
            If you have questions about your eligibility or need assistance
            with the refund process, contact our team.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="mailto:finance@mind2i.com"
              className="inline-flex items-center rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Refund Support
              <span className="ml-2">→</span>
            </a>

            <a
              href="mailto:mind2i.info@gmail.com"
              className="inline-flex items-center rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Cancellation
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

/* ===============================================================
   COMPONENTS
=============================================================== */

function InfoCard({ title, text }) {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 font-bold text-blue-600">
        ✓
      </div>

      <h3 className="mt-5 text-base font-bold leading-6 text-slate-900">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-7 text-slate-600">
        {text}
      </p>
    </div>
  );
}

function PolicySection({ id, number, title, children }) {
  return (
    <section
      id={id}
      className="scroll-mt-28 border-b border-slate-200 py-12 first:pt-2 last:border-b-0"
    >
      <div className="mb-7 flex gap-4">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-xs font-bold text-blue-600">
          {number}
        </span>

        <h2 className="text-2xl font-bold leading-tight tracking-tight text-slate-900 sm:text-3xl">
          {title}
        </h2>
      </div>

      <div className="space-y-5">
        {children}
      </div>
    </section>
  );
}

function Rule({ number, title, text }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-200 hover:shadow-sm">
      <div className="flex gap-4">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-sm font-bold text-blue-600">
          {number}
        </span>

        <div>
          <h3 className="font-bold text-slate-900">
            {title}
          </h3>

          <p className="mt-2 text-sm leading-7 text-slate-600">
            {text}
          </p>
        </div>
      </div>
    </div>
  );
}

function SubHeading({ children }) {
  return (
    <h3 className="pt-3 text-lg font-bold text-slate-900">
      {children}
    </h3>
  );
}

function Paragraph({ children }) {
  return (
    <p className="text-[15px] leading-8 text-slate-600">
      {children}
    </p>
  );
}

function BulletList({ items }) {
  return (
    <ul className="space-y-3 pl-1">
      {items.map((item, index) => (
        <li
          key={index}
          className="flex gap-3 text-[15px] leading-7 text-slate-600"
        >
          <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}