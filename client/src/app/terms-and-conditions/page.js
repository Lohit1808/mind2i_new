
"use client";

import { useState } from "react";

const sections = [
  { id: "services", number: "01", title: "Our Services" },
  { id: "ip", number: "02", title: "Intellectual Property Rights" },
  { id: "userreps", number: "03", title: "User Representations" },
  { id: "userreg", number: "04", title: "User Registration" },
  { id: "purchases", number: "05", title: "Purchases and Payment" },
  { id: "returnno", number: "06", title: "Policy" },
  { id: "prohibited", number: "07", title: "Prohibited Activities" },
  { id: "ugc", number: "08", title: "User Generated Contributions" },
  { id: "license", number: "09", title: "Contribution Licence" },
  { id: "thirdparty", number: "10", title: "Third-Party Websites and Content" },
  { id: "sitemanage", number: "11", title: "Services Management" },
  { id: "ppyes", number: "12", title: "Privacy Policy" },
  { id: "terms", number: "13", title: "Term and Termination" },
  { id: "modifications", number: "14", title: "Modifications and Interruptions" },
  { id: "law", number: "15", title: "Governing Law" },
  { id: "disputes", number: "16", title: "Dispute Resolution" },
  { id: "corrections", number: "17", title: "Corrections" },
  { id: "disclaimer", number: "18", title: "Disclaimer" },
  { id: "liability", number: "19", title: "Limitations of Liability" },
  { id: "indemnification", number: "20", title: "Indemnification" },
  { id: "userdata", number: "21", title: "User Data" },
  { id: "electronic", number: "22", title: "Electronic Communications, Transactions, and Signatures" },
  { id: "misc", number: "23", title: "Miscellaneous" },
  { id: "contact", number: "24", title: "Contact Us" },
];

export default function TermsOfServicePage() {
  const [activeSection, setActiveSection] = useState("services");

  const scrollToSection = (id) => {
    setActiveSection(id);

    const element = document.getElementById(id);

    if (element) {
      const yOffset = -110;
      const y =
        element.getBoundingClientRect().top +
        window.pageYOffset +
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
          HERO
      ========================================================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950">
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-10 lg:py-28">
          <div className="max-w-4xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-blue-200 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-blue-400" />
              Mind2i Legal Terms
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Terms & Conditions
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              Please read these terms carefully before accessing or using
              the Mind2i website and services. By using our Services, you
              agree to be bound by these Legal Terms.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 backdrop-blur-sm">
                <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  Last Updated
                </p>

                <p className="mt-1 text-sm font-semibold text-white">
                  February 23, 2024
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 backdrop-blur-sm">
                <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  Company
                </p>

                <p className="mt-1 text-sm font-semibold text-white">
                  Aiepoch Technologies Pvt. Ltd.
                </p>
              </div>
            </div>
          </div>
        </div>
{/* RIGHT SIDE - TERMS & CONDITIONS ILLUSTRATION */}
<div className="pointer-events-none absolute right-[-20px] top-1/2 hidden w-[42%] -translate-y-1/2 lg:block xl:right-[20px] xl:w-[40%]">

  {/* Glow */}
  <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/20 blur-3xl" />

  {/* Main illustration card */}
  <div className="relative mx-auto w-full max-w-[380px] rounded-[2rem] border border-white/10 bg-white/10 p-5 shadow-2xl backdrop-blur-xl">

    <div className="rounded-[1.5rem] bg-white p-7">

      {/* Illustration */}
      <div className="relative mx-auto flex h-44 w-44 items-center justify-center">

        {/* Circular background */}
        <div className="absolute inset-0 rounded-full bg-blue-50" />

        {/* Outer ring */}
        <div className="absolute inset-4 rounded-full border-2 border-dashed border-blue-200" />

        {/* Document */}
        <div className="relative h-32 w-24 rounded-xl border border-slate-200 bg-white shadow-lg">

          {/* Document header */}
          <div className="absolute left-0 right-0 top-0 h-7 rounded-t-xl bg-blue-600" />

          {/* Text lines */}
          <div className="absolute left-4 right-4 top-12 h-2 rounded-full bg-slate-200" />

          <div className="absolute left-4 right-7 top-[60px] h-2 rounded-full bg-slate-200" />

          <div className="absolute left-4 right-5 top-[76px] h-2 rounded-full bg-slate-200" />

          {/* Checkboxes */}
          <div className="absolute left-4 top-[92px] h-3 w-3 rounded-sm bg-blue-600" />

          <div className="absolute left-4 top-[110px] h-3 w-3 rounded-sm bg-blue-600" />

        </div>

        {/* Verified badge */}
        <div className="absolute -right-6 -top-5 flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-2xl font-bold text-white shadow-lg">
          ✓
        </div>

        {/* Agreement badge */}
        <div className="absolute -bottom-5 -left-5 flex h-14 w-14 items-center justify-center rounded-full bg-amber-500 text-2xl shadow-lg">
          ⚖
        </div>

      </div>

      {/* Card text */}
      <div className="mt-5 text-center">

        <p className="text-lg font-bold text-slate-900">
          Terms & Conditions
        </p>

        <p className="mt-1 text-sm text-slate-500">
          Clear rules for a trusted experience
        </p>

      </div>

      {/* Tags */}
      <div className="mt-5 flex items-center justify-center gap-2">

        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
          Agreement
        </span>

        <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-600">
          Verified
        </span>

      </div>

    </div>
  </div>
</div>
      </section>

      {/* =========================================================
          AGREEMENT INTRO
      ========================================================= */}
      <section className="mx-auto max-w-7xl px-6 pt-14 sm:px-8 lg:px-10">
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8 lg:p-10">
          <div className="flex gap-5">
            <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-xl text-white sm:flex">
              ⚖️
            </div>

            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                Agreement to Our Legal Terms
              </h2>

              <p className="mt-4 leading-8 text-slate-600">
                We are Aiepoch Technologies Pvt. Ltd. ("Company", "we",
                "us", or "our"). We operate the website at{" "}
                <a
                  href="https://www.mind2i.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-blue-600 hover:underline"
                >
                  www.mind2i.com
                </a>{" "}
                and related products and services that refer or link to
                these Legal Terms.
              </p>

              <p className="mt-4 leading-8 text-slate-600">
                These Legal Terms constitute a legally binding agreement
                between you and Aiepoch Technologies Pvt. Ltd. concerning
                your access to and use of the Services.
              </p>

              <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50 p-5">
                <p className="text-sm leading-7 text-blue-900">
                  <strong>Important:</strong> By accessing the Services,
                  you acknowledge that you have read, understood, and
                  agreed to be bound by these Legal Terms. If you do not
                  agree with all of these Legal Terms, you must discontinue
                  use of the Services immediately.
                </p>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Minimum Age
                  </p>

                  <p className="mt-2 text-sm font-semibold text-slate-800">
                    18 years
                  </p>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    The Services are intended for users who are at least 18
                    years old.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Contact
                  </p>

                  <a
                    href="mailto:info@mind2i.com"
                    className="mt-2 block text-sm font-semibold text-blue-600 hover:underline"
                  >
                    info@mind2i.com
                  </a>

                  <a
                    href="tel:+919606561789"
                    className="mt-2 block text-sm text-slate-500 hover:text-blue-600"
                  >
                    +91-9606561789
                  </a>
                </div>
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
            Before you continue
          </p>

          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Key Terms at a Glance
          </h2>

          <p className="mt-3 max-w-3xl leading-7 text-slate-600">
            These highlights provide a quick overview. Please read the
            complete Legal Terms below for the full agreement.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <KeyPoint
            title="Use of Services"
            text="Your access to and use of the Services is subject to these Legal Terms."
            linkId="services"
          />

          <KeyPoint
            title="Intellectual Property"
            text="Mind2i's Content and Marks are protected by intellectual property laws."
            linkId="ip"
          />

          <KeyPoint
            title="Purchases & Payment"
            text="Payments are accepted through Instamojo and PayU, with purchases payable in INR."
            linkId="purchases"
          />

          <KeyPoint
            title="No Refunds"
            text="All sales are final and no refund will be issued."
            linkId="returnno"
          />

          <KeyPoint
            title="Prohibited Activities"
            text="Users must not misuse the Services or engage in activities that violate these Legal Terms."
            linkId="prohibited"
          />

          <KeyPoint
            title="Privacy"
            text="Use of the Services is also subject to the Mind2i Privacy Policy."
            linkId="ppyes"
          />

          <KeyPoint
            title="Termination"
            text="Access may be suspended or terminated when these Legal Terms or applicable laws are violated."
            linkId="terms"
          />

          <KeyPoint
            title="Governing Law"
            text="These Legal Terms are governed by the laws of India."
            linkId="law"
          />

          <KeyPoint
            title="Contact"
            text="Questions or complaints can be directed to Aiepoch Technologies Pvt. Ltd."
            linkId="contact"
          />
        </div>
      </section>

      {/* =========================================================
          MAIN CONTENT
      ========================================================= */}
      <section className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-14 sm:px-8 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-[280px_minmax(0,1fr)]">

            {/* =====================================================
                TABLE OF CONTENTS
            ===================================================== */}
            <aside className="lg:sticky lg:top-24 lg:h-fit">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                  Contents
                </p>

                <h3 className="mt-2 text-lg font-bold text-slate-900">
                  Terms of Service
                </h3>

                <nav className="mt-5 space-y-1">
                  {sections.map((section) => (
                    <button
                      key={section.id}
                      onClick={() => scrollToSection(section.id)}
                      className={`group flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${
                        activeSection === section.id
                          ? "bg-blue-50 font-semibold text-blue-700"
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                      }`}
                    >
                      <span
                        className={`shrink-0 text-xs font-bold ${
                          activeSection === section.id
                            ? "text-blue-600"
                            : "text-slate-400"
                        }`}
                      >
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

            {/* =====================================================
                TERMS CONTENT
            ===================================================== */}
            <article className="min-w-0 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10">

              {/* 01 */}
              <PolicySection
                id="services"
                number="01"
                title="Our Services"
              >
                <Paragraph>
                  The information provided when using the Services is not
                  intended for distribution to or use by any person or
                  entity in any jurisdiction or country where such
                  distribution or use would be contrary to law or regulation
                  or which would subject us to any registration requirement
                  within such jurisdiction or country.
                </Paragraph>

                <Paragraph>
                  Persons who choose to access the Services from other
                  locations do so on their own initiative and are solely
                  responsible for compliance with applicable local laws.
                </Paragraph>
              </PolicySection>

              {/* 02 */}
              <PolicySection
                id="ip"
                number="02"
                title="Intellectual Property Rights"
              >
                <SubHeading>Our Intellectual Property</SubHeading>

                <Paragraph>
                  We are the owner or the licensee of all intellectual
                  property rights in our Services, including source code,
                  databases, functionality, software, website designs,
                  audio, video, text, photographs, and graphics
                  ("Content"), as well as trademarks, service marks, and
                  logos ("Marks").
                </Paragraph>

                <Paragraph>
                  Our Content and Marks are protected by copyright,
                  trademark, intellectual property, and unfair competition
                  laws and treaties.
                </Paragraph>

                <Paragraph>
                  The Content and Marks are provided through the Services
                  "AS IS" for your personal, non-commercial use or internal
                  business purpose only.
                </Paragraph>

                <SubHeading>Your Use of Our Services</SubHeading>

                <Paragraph>
                  Subject to your compliance with these Legal Terms,
                  including the Prohibited Activities section, we grant you
                  a non-exclusive, non-transferable, revocable licence to:
                </Paragraph>

                <BulletList
                  items={[
                    "Access the Services.",
                    "Download or print a copy of any portion of the Content to which you have properly gained access.",
                  ]}
                />

                <Paragraph>
                  Such use must be solely for your personal, non-commercial
                  use or internal business purpose.
                </Paragraph>

                <Paragraph>
                  Except as expressly permitted, no part of the Services,
                  Content, or Marks may be copied, reproduced, aggregated,
                  republished, uploaded, posted, publicly displayed,
                  transmitted, distributed, sold, licensed, or otherwise
                  exploited for commercial purposes without our express
                  prior written permission.
                </Paragraph>

                <Paragraph>
                  Requests for other uses should be addressed to{" "}
                  <a
                    href="mailto:info@mind2i.com"
                    className="font-medium text-blue-600 hover:underline"
                  >
                    info@mind2i.com
                  </a>
                  .
                </Paragraph>

                <Paragraph>
                  We reserve all rights not expressly granted to you in and
                  to the Services, Content, and Marks.
                </Paragraph>

                <Paragraph>
                  Any breach of these Intellectual Property Rights will
                  constitute a material breach of these Legal Terms and
                  your right to use the Services will terminate immediately.
                </Paragraph>

                <SubHeading>Your Submissions and Contributions</SubHeading>

                <Paragraph>
                  Please review this section and the Prohibited Activities
                  section carefully before using the Services to understand
                  the rights you give us and the obligations you have when
                  you post or upload content.
                </Paragraph>

                <Paragraph>
                  By directly sending us questions, comments, suggestions,
                  ideas, feedback, or other information about the Services
                  ("Submissions"), you agree to assign to us all intellectual
                  property rights in such Submission. We shall own the
                  Submission and may use and disseminate it for lawful
                  purposes.
                </Paragraph>

                <SubHeading>Contributions</SubHeading>

                <Paragraph>
                  The Services may invite you to participate in blogs,
                  message boards, online forums, and other functionality
                  where you may create, submit, post, display, transmit,
                  publish, distribute, or broadcast content and materials.
                </Paragraph>

                <Paragraph>
                  Contributions may include text, writings, video, audio,
                  photographs, music, graphics, comments, reviews, rating
                  suggestions, personal information, or other material.
                </Paragraph>

                <Paragraph>
                  Contributions may be viewable by other users and possibly
                  through third-party websites.
                </Paragraph>

                <SubHeading>
                  When You Post Contributions
                </SubHeading>

                <Paragraph>
                  By posting Contributions, you grant us the rights and
                  licence described in these Legal Terms, including rights
                  to use, copy, reproduce, distribute, publish, broadcast,
                  display, translate, excerpt, and otherwise exploit your
                  Contributions for lawful purposes.
                </Paragraph>

                <SubHeading>
                  You Are Responsible for What You Post or Upload
                </SubHeading>

                <BulletList
                  items={[
                    "You must not post, send, publish, upload, or transmit illegal, harmful, defamatory, obscene, abusive, threatening, false, inaccurate, or misleading material.",
                    "You must have the necessary rights and licences to submit your Contributions.",
                    "Your Contributions must not constitute confidential information.",
                    "You are responsible for your Submissions and Contributions.",
                  ]}
                />

                <SubHeading>We May Remove or Edit Your Content</SubHeading>

                <Paragraph>
                  Although we have no obligation to monitor Contributions,
                  we may remove or edit Contributions at any time without
                  notice if we reasonably consider them harmful or in breach
                  of these Legal Terms. We may also suspend or disable an
                  account and report matters to authorities where
                  appropriate.
                </Paragraph>
              </PolicySection>

              {/* 03 */}
              <PolicySection
                id="userreps"
                number="03"
                title="User Representations"
              >
                <Paragraph>
                  By using the Services, you represent and warrant that:
                </Paragraph>

                <BulletList
                  items={[
                    "All registration information you submit will be true, accurate, current, and complete.",
                    "You will maintain the accuracy of your registration information.",
                    "You have the legal capacity to agree to these Legal Terms.",
                    "You are not a minor in the jurisdiction in which you reside.",
                    "You will not access the Services through automated or non-human means.",
                    "You will not use the Services for any illegal or unauthorised purpose.",
                    "Your use of the Services will not violate applicable law or regulation.",
                  ]}
                />

                <Paragraph>
                  If you provide information that is untrue, inaccurate,
                  outdated, or incomplete, we may suspend or terminate your
                  account and refuse current or future use of the Services.
                </Paragraph>
              </PolicySection>

              {/* 04 */}
              <PolicySection
                id="userreg"
                number="04"
                title="User Registration"
              >
                <Paragraph>
                  You may be required to register to use the Services. You
                  agree to keep your password confidential and are
                  responsible for all use of your account and password.
                </Paragraph>

                <Paragraph>
                  We reserve the right to remove, reclaim, or change a
                  username if we determine, in our sole discretion, that it
                  is inappropriate, obscene, or otherwise objectionable.
                </Paragraph>
              </PolicySection>

              {/* 05 */}
              <PolicySection
                id="purchases"
                number="05"
                title="Purchases and Payment"
              >
                <SubHeading>Accepted Payment Methods</SubHeading>

                <BulletList
                  items={[
                    "Instamojo",
                    "PayU",
                  ]}
                />

                <Paragraph>
                  You agree to provide current, complete, and accurate
                  purchase and account information for all purchases made
                  through the Services.
                </Paragraph>

                <Paragraph>
                  You agree to promptly update account and payment
                  information, including email address, payment method, and
                  payment card expiration date, so that transactions can be
                  completed and we can contact you as needed.
                </Paragraph>

                <Paragraph>
                  Sales tax will be added to the price of purchases as
                  deemed required by us. We may change prices at any time.
                  All payments shall be in INR.
                </Paragraph>

                <Paragraph>
                  You authorise us to charge your chosen payment provider
                  for applicable amounts when placing an order.
                </Paragraph>

                <Paragraph>
                  We reserve the right to correct pricing errors or
                  mistakes, even if payment has already been requested or
                  received.
                </Paragraph>

                <Paragraph>
                  We reserve the right to refuse orders and limit or cancel
                  quantities purchased per person, household, or order.
                </Paragraph>
              </PolicySection>

              {/* 06 */}
              <PolicySection
                id="returnno"
                number="06"
                title="Policy"
              >
                <div className="rounded-2xl border border-red-100 bg-red-50 p-6">
                  <p className="text-base font-bold text-red-900">
                    All sales are final and no refund will be issued.
                  </p>
                </div>
              </PolicySection>

              {/* 07 */}
              <PolicySection
                id="prohibited"
                number="07"
                title="Prohibited Activities"
              >
                <Paragraph>
                  You may not access or use the Services for any purpose
                  other than that for which we make the Services available.
                  The Services may not be used for commercial endeavours
                  except those specifically endorsed or approved by us.
                </Paragraph>

                <SubHeading>
                  As a user of the Services, you agree not to:
                </SubHeading>

                <BulletList
                  items={[
                    "Systematically retrieve data or other content to create or compile databases or directories without written permission.",
                    "Trick, defraud, or mislead us or other users.",
                    "Circumvent or interfere with security-related features.",
                    "Disparage, tarnish, or otherwise harm us or the Services.",
                    "Use information obtained from the Services to harass, abuse, or harm another person.",
                    "Make improper use of support services or submit false reports.",
                    "Use the Services in a manner inconsistent with applicable laws or regulations.",
                    "Engage in unauthorised framing of or linking to the Services.",
                    "Upload or transmit viruses, Trojan horses, spam, or other harmful material.",
                    "Use automated systems, scripts, data mining, robots, or similar extraction tools.",
                    "Delete copyright or proprietary notices.",
                    "Attempt to impersonate another user or person.",
                    "Interfere with, disrupt, or create an undue burden on the Services.",
                    "Harass, annoy, intimidate, or threaten employees or agents.",
                    "Attempt to bypass access restrictions.",
                    "Copy or adapt the Services' software without permission.",
                    "Decipher, decompile, disassemble, or reverse engineer software except where permitted by law.",
                    "Use unauthorised spiders, robots, scrapers, or offline readers.",
                    "Use a buying or purchasing agent to make purchases.",
                    "Collect usernames or email addresses for unsolicited communications.",
                    "Use the Services to compete with us or for unauthorised revenue-generating purposes.",
                    "Sell or transfer your profile.",
                    "Use the Services to advertise or offer goods and services.",
                    "Share your profile with others.",
                  ]}
                />
              </PolicySection>

              {/* 08 */}
              <PolicySection
                id="ugc"
                number="08"
                title="User Generated Contributions"
              >
                <Paragraph>
                  The Services may provide functionality allowing you to
                  create, submit, post, display, transmit, perform, publish,
                  distribute, or broadcast content and materials to us or on
                  the Services.
                </Paragraph>

                <Paragraph>
                  Contributions may be viewable by other users and through
                  third-party websites. Any Contributions you transmit may
                  therefore be treated as non-confidential and
                  non-proprietary.
                </Paragraph>

                <SubHeading>
                  Your Contributions Must:
                </SubHeading>

                <BulletList
                  items={[
                    "Not infringe the proprietary rights of any third party.",
                    "Be created or owned by you or covered by the necessary licences, rights, consents, releases, and permissions.",
                    "Have appropriate written consent for identifiable individuals appearing in the Contributions.",
                    "Not be false, inaccurate, or misleading.",
                    "Not constitute unauthorised advertising, promotional materials, spam, or solicitation.",
                    "Not be obscene, violent, harassing, libellous, slanderous, or otherwise objectionable.",
                    "Not ridicule, mock, disparage, intimidate, or abuse anyone.",
                    "Not harass or threaten another person or promote violence.",
                    "Not violate applicable laws, regulations, or rules.",
                    "Not violate the privacy or publicity rights of third parties.",
                    "Not contain material prohibited by laws protecting minors.",
                    "Not contain offensive discriminatory comments.",
                    "Not violate these Legal Terms or link to violating material.",
                  ]}
                />

                <Paragraph>
                  Any use of the Services in violation of these requirements
                  may result in termination or suspension of your rights to
                  use the Services.
                </Paragraph>
              </PolicySection>

              {/* 09 */}
              <PolicySection
                id="license"
                number="09"
                title="Contribution Licence"
              >
                <Paragraph>
                  By posting Contributions to any part of the Services, you
                  automatically grant us the rights and licence described in
                  these Legal Terms to host, use, copy, reproduce, disclose,
                  publish, broadcast, store, display, reformat, translate,
                  transmit, excerpt, and distribute such Contributions for
                  lawful purposes.
                </Paragraph>

                <Paragraph>
                  The licence includes use of your name, company name,
                  franchise name, trademarks, service marks, trade names,
                  logos, and personal or commercial images you provide.
                </Paragraph>

                <Paragraph>
                  You retain ownership of your Contributions and associated
                  intellectual property rights. You remain solely
                  responsible for your Contributions.
                </Paragraph>

                <Paragraph>
                  We may edit, redact, re-categorise, pre-screen, or delete
                  Contributions at our discretion and without notice.
                </Paragraph>
              </PolicySection>

              {/* 10 */}
              <PolicySection
                id="thirdparty"
                number="10"
                title="Third-Party Websites and Content"
              >
                <Paragraph>
                  The Services may contain links to third-party websites as
                  well as third-party articles, photographs, text, graphics,
                  applications, software, and other content.
                </Paragraph>

                <Paragraph>
                  We do not investigate, monitor, or check third-party
                  websites or content for accuracy, appropriateness, or
                  completeness and are not responsible for them.
                </Paragraph>

                <Paragraph>
                  Inclusion of or linking to third-party websites or content
                  does not imply our approval or endorsement.
                </Paragraph>

                <Paragraph>
                  If you leave the Services and access third-party websites
                  or content, you do so at your own risk and should review
                  the applicable terms, privacy policies, and data practices
                  of those third parties.
                </Paragraph>
              </PolicySection>

              {/* 11 */}
              <PolicySection
                id="sitemanage"
                number="11"
                title="Services Management"
              >
                <Paragraph>
                  We reserve the right, but not the obligation, to:
                </Paragraph>

                <BulletList
                  items={[
                    "Monitor the Services for violations of these Legal Terms.",
                    "Take appropriate legal action against anyone who violates the law or these Legal Terms.",
                    "Refuse, restrict, or limit access to Contributions or portions of the Services.",
                    "Remove or disable files and content that are excessive in size or burdensome to our systems.",
                    "Manage the Services to protect our rights and property and facilitate proper functioning.",
                  ]}
                />
              </PolicySection>

              {/* 12 */}
              <PolicySection
                id="ppyes"
                number="12"
                title="Privacy Policy"
              >
                <Paragraph>
                  We care about data privacy and security. Please review our{" "}
                  <a
                    href="/privacy-policy"
                    className="font-semibold text-blue-600 hover:underline"
                  >
                    Privacy Policy
                  </a>
                  .
                </Paragraph>

                <Paragraph>
                  By using the Services, you agree to be bound by our Privacy
                  Policy, which is incorporated into these Legal Terms.
                </Paragraph>

                <Paragraph>
                  The Services are hosted in India. If you access the
                  Services from another region with different laws governing
                  personal data collection, use, or disclosure, your
                  continued use of the Services constitutes consent to the
                  transfer and processing of your data in India.
                </Paragraph>
              </PolicySection>

              {/* 13 */}
              <PolicySection
                id="terms"
                number="13"
                title="Term and Termination"
              >
                <Paragraph>
                  These Legal Terms remain in full force and effect while
                  you use the Services.
                </Paragraph>

                <Paragraph>
                  We reserve the right, in our sole discretion and without
                  notice or liability, to deny access to and use of the
                  Services to any person for any reason, including breach of
                  these Legal Terms or applicable law.
                </Paragraph>

                <Paragraph>
                  We may terminate your use or participation in the Services
                  or delete your account and content at any time, without
                  warning, in our sole discretion.
                </Paragraph>

                <Paragraph>
                  If your account is terminated or suspended, you are
                  prohibited from registering or creating a new account
                  under your name, a fake or borrowed name, or the name of a
                  third party.
                </Paragraph>
              </PolicySection>

              {/* 14 */}
              <PolicySection
                id="modifications"
                number="14"
                title="Modifications and Interruptions"
              >
                <Paragraph>
                  We reserve the right to change, modify, or remove the
                  contents of the Services at any time or for any reason at
                  our sole discretion without notice.
                </Paragraph>

                <Paragraph>
                  We cannot guarantee that the Services will be available at
                  all times. Hardware, software, maintenance, or other
                  problems may result in interruptions, delays, or errors.
                </Paragraph>

                <Paragraph>
                  We may change, revise, update, suspend, discontinue, or
                  otherwise modify the Services at any time without notice.
                </Paragraph>
              </PolicySection>

              {/* 15 */}
              <PolicySection
                id="law"
                number="15"
                title="Governing Law"
              >
                <Paragraph>
                  These Legal Terms shall be governed by and defined
                  following the laws of India.
                </Paragraph>

                <Paragraph>
                  Aiepoch Technologies Pvt. Ltd. and yourself irrevocably
                  consent that the courts of India shall have exclusive
                  jurisdiction to resolve disputes arising in connection
                  with these Legal Terms.
                </Paragraph>
              </PolicySection>

              {/* 16 */}
              <PolicySection
                id="disputes"
                number="16"
                title="Dispute Resolution"
              >
                <SubHeading>Informal Negotiations</SubHeading>

                <Paragraph>
                  To expedite resolution and control the cost of any
                  dispute, controversy, or claim related to these Legal
                  Terms, the parties agree to first attempt to negotiate the
                  dispute informally before initiating arbitration.
                </Paragraph>

                <SubHeading>Binding Arbitration</SubHeading>

                <Paragraph>
                  The supplied Terms of Service document provides for
                  disputes to be referred to and finally resolved by the
                  International Commercial Arbitration Court under the
                  European Arbitration Chamber in Brussels according to its
                  stated rules.
                </Paragraph>

                <div className="my-6 rounded-2xl border border-amber-200 bg-amber-50 p-5">
                  <p className="text-sm leading-7 text-amber-900">
                    <strong>Note:</strong> The source document contains
                    blank placeholders for the informal negotiation period,
                    number of arbitrators, seat of arbitration, language of
                    proceedings, and governing substantive law. Those
                    placeholders have intentionally not been invented or
                    filled in here.
                  </p>
                </div>

                <SubHeading>Restrictions</SubHeading>

                <Paragraph>
                  Arbitration is limited to disputes between the individual
                  parties. The source terms state that arbitration may not
                  be joined with another proceeding or brought on a
                  class-action or representative basis.
                </Paragraph>

                <SubHeading>
                  Exceptions to Informal Negotiations and Arbitration
                </SubHeading>

                <Paragraph>
                  The source terms exclude certain disputes involving
                  intellectual property rights, allegations of theft,
                  piracy, invasion of privacy, unauthorised use, and claims
                  for injunctive relief from the informal negotiation and
                  arbitration provisions.
                </Paragraph>
              </PolicySection>

              {/* 17 */}
              <PolicySection
                id="corrections"
                number="17"
                title="Corrections"
              >
                <Paragraph>
                  There may be information on the Services containing
                  typographical errors, inaccuracies, or omissions,
                  including descriptions, pricing, availability, and other
                  information.
                </Paragraph>

                <Paragraph>
                  We reserve the right to correct errors, inaccuracies, or
                  omissions and to change or update information at any time
                  without prior notice.
                </Paragraph>
              </PolicySection>

              {/* 18 */}
              <PolicySection
                id="disclaimer"
                number="18"
                title="Disclaimer"
              >
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                  <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                    Important Disclaimer
                  </p>

                  <p className="mt-4 text-sm leading-8 text-slate-600">
                    The Services are provided on an "AS-IS" and
                    "AS-AVAILABLE" basis. Your use of the Services is at
                    your sole risk. To the fullest extent permitted by law,
                    we disclaim warranties, express or implied, in
                    connection with the Services and your use thereof.
                  </p>

                  <p className="mt-4 text-sm leading-8 text-slate-600">
                    We make no warranties or representations regarding the
                    accuracy or completeness of the Services' content or
                    third-party websites linked to the Services.
                  </p>
                </div>
              </PolicySection>

              {/* 19 */}
              <PolicySection
                id="liability"
                number="19"
                title="Limitations of Liability"
              >
                <Paragraph>
                  To the fullest extent permitted by law, Aiepoch
                  Technologies Pvt. Ltd., its directors, employees, and
                  agents will not be liable for direct, indirect,
                  consequential, exemplary, incidental, special, or punitive
                  damages arising from your use of the Services.
                </Paragraph>

                <Paragraph>
                  The source terms state that liability is limited to the
                  amount paid, if any, by you to us during the three-month
                  period prior to the cause of action arising, subject to
                  applicable law.
                </Paragraph>

                <Paragraph>
                  Certain laws may not allow some limitations or exclusions,
                  in which case some of these provisions may not apply.
                </Paragraph>
              </PolicySection>

              {/* 20 */}
              <PolicySection
                id="indemnification"
                number="20"
                title="Indemnification"
              >
                <Paragraph>
                  You agree to defend, indemnify, and hold harmless Aiepoch
                  Technologies Pvt. Ltd., its subsidiaries, affiliates,
                  officers, agents, partners, and employees from losses,
                  damages, liabilities, claims, or demands arising from:
                </Paragraph>

                <BulletList
                  items={[
                    "Your Contributions.",
                    "Your use of the Services.",
                    "Your breach of these Legal Terms.",
                    "Your breach of representations and warranties.",
                    "Your violation of a third party's rights.",
                    "Any overt harmful act toward another user with whom you connected through the Services.",
                  ]}
                />

                <Paragraph>
                  We reserve the right, at your expense, to assume the
                  exclusive defence and control of matters for which you are
                  required to indemnify us.
                </Paragraph>
              </PolicySection>

              {/* 21 */}
              <PolicySection
                id="userdata"
                number="21"
                title="User Data"
              >
                <Paragraph>
                  We will maintain certain data transmitted to the Services
                  for managing performance and data relating to your use of
                  the Services.
                </Paragraph>

                <Paragraph>
                  Although we perform routine backups, you are solely
                  responsible for all data you transmit or that relates to
                  activity you undertake using the Services.
                </Paragraph>

                <Paragraph>
                  You agree that we shall have no liability for loss or
                  corruption of such data and waive any right of action
                  arising from such loss or corruption.
                </Paragraph>
              </PolicySection>

              {/* 22 */}
              <PolicySection
                id="electronic"
                number="22"
                title="Electronic Communications, Transactions, and Signatures"
              >
                <Paragraph>
                  Visiting the Services, sending emails, and completing
                  online forms constitute electronic communications.
                </Paragraph>

                <Paragraph>
                  You consent to receive electronic communications and
                  agree that agreements, notices, disclosures, and other
                  communications provided electronically satisfy legal
                  requirements that such communications be in writing.
                </Paragraph>

                <Paragraph>
                  You agree to the use of electronic signatures, contracts,
                  orders, records, and electronic delivery of notices,
                  policies, and transaction records initiated or completed
                  by us or through the Services.
                </Paragraph>
              </PolicySection>

              {/* 23 */}
              <PolicySection
                id="misc"
                number="23"
                title="Miscellaneous"
              >
                <Paragraph>
                  These Legal Terms and any policies or operating rules
                  posted by us constitute the entire agreement and
                  understanding between you and us.
                </Paragraph>

                <Paragraph>
                  Our failure to exercise or enforce a right or provision
                  does not constitute a waiver of that right or provision.
                </Paragraph>

                <Paragraph>
                  We may assign our rights and obligations to others at any
                  time. We are not responsible for loss, damage, delay, or
                  failure caused by matters beyond our reasonable control.
                </Paragraph>

                <Paragraph>
                  If any provision is determined to be unlawful, void, or
                  unenforceable, that provision will be treated as severable
                  and will not affect the validity of the remaining
                  provisions.
                </Paragraph>

                <Paragraph>
                  No joint venture, partnership, employment, or agency
                  relationship is created between you and us through use of
                  the Services.
                </Paragraph>
              </PolicySection>

              {/* 24 */}
              <PolicySection
                id="contact"
                number="24"
                title="Contact Us"
              >
                <Paragraph>
                  In order to resolve a complaint regarding the Services or
                  to receive further information regarding use of the
                  Services, please contact us using the information below.
                </Paragraph>

                <div className="my-6 rounded-2xl border border-slate-200 bg-slate-50 p-6">
                  <p className="font-bold text-slate-900">
                    Aiepoch Technologies Pvt. Ltd.
                  </p>

                  <address className="mt-4 not-italic leading-8 text-slate-600">
                    9A, Sizzle SM Spring Field
                    <br />
                    Kammasandra, Bidarahalli, Near Riches Inn
                    <br />
                    Bangalore, Karnataka 560049
                    <br />
                    India
                  </address>

                  <div className="mt-5 space-y-2 border-t border-slate-200 pt-5">
                    <p>
                      <span className="font-semibold text-slate-800">
                        Phone:{" "}
                      </span>

                      <a
                        href="tel:+919606561789"
                        className="text-blue-600 hover:underline"
                      >
                        +91-9606561789
                      </a>
                    </p>

                    <p>
                      <span className="font-semibold text-slate-800">
                        Email:{" "}
                      </span>

                      <a
                        href="mailto:info@mind2i.com"
                        className="text-blue-600 hover:underline"
                      >
                        info@mind2i.com
                      </a>
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl bg-slate-900 p-6 text-white">
                  <p className="text-sm text-slate-400">
                    Need help with the Terms?
                  </p>

                  <a
                    href="mailto:info@mind2i.com"
                    className="mt-2 inline-block text-lg font-semibold text-blue-300 hover:text-blue-200"
                  >
                    Contact Mind2i →
                  </a>
                </div>
              </PolicySection>

              {/* Generator Note */}
              <div className="mt-12 border-t border-slate-200 pt-8">
                <p className="text-sm leading-7 text-slate-500">
                  These terms of use were created using Termly's Terms and
                  Conditions Generator.
                </p>
              </div>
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
            Mind2i
          </p>

          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Have questions about our terms?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-400">
            If you have questions about these Legal Terms or your use of the
            Mind2i Services, please get in touch with our team.
          </p>

          <a
            href="mailto:info@mind2i.com"
            className="mt-8 inline-flex items-center rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Contact Mind2i
            <span className="ml-2">→</span>
          </a>
        </div>
      </section>
    </main>
  );
}

/* ===============================================================
   REUSABLE COMPONENTS
=============================================================== */

function KeyPoint({ title, text, linkId }) {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
      <h3 className="text-base font-bold leading-6 text-slate-900">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-7 text-slate-600">
        {text}
      </p>

      {linkId && (
        <a
          href={`#${linkId}`}
          className="mt-4 inline-flex text-sm font-semibold text-blue-600 hover:text-blue-700"
        >
          Learn more →
        </a>
      )}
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
