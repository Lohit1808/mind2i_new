
 "use client";
import { useState } from "react";
import Link from "next/link";

const sections = [
  { id: "infocollect", number: "01", title: "What Information Do We Collect?" },
  { id: "infouse", number: "02", title: "How Do We Process Your Information?" },
  {
    id: "whoshare",
    number: "03",
    title: "When and With Whom Do We Share Your Personal Information?",
  },
  {
    id: "cookies",
    number: "04",
    title: "Do We Use Cookies and Other Tracking Technologies?",
  },
  {
    id: "inforetain",
    number: "05",
    title: "How Long Do We Keep Your Information?",
  },
  {
    id: "infosafe",
    number: "06",
    title: "How Do We Keep Your Information Safe?",
  },
  {
    id: "infominors",
    number: "07",
    title: "Do We Collect Information From Minors?",
  },
  {
    id: "privacyrights",
    number: "08",
    title: "What Are Your Privacy Rights?",
  },
  {
    id: "DNT",
    number: "09",
    title: "Controls for Do-Not-Track Features",
  },
  {
    id: "policyupdates",
    number: "10",
    title: "Do We Make Updates to This Notice?",
  },
  {
    id: "contact",
    number: "11",
    title: "How Can You Contact Us About This Notice?",
  },
  {
    id: "request",
    number: "12",
    title: "How Can You Review, Update, or Delete the Data We Collect From You?",
  },
];

export default function PrivacyPolicyPage() {
  const [activeSection, setActiveSection] = useState("infocollect");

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
        {/* Decorative elements */}
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-10 lg:py-28">
          <div className="max-w-4xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-blue-200 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-blue-400" />
              Mind2i Privacy & Security
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Privacy Policy
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              Your privacy matters to us. This Privacy Policy explains how
              Aiepoch Technologies Pvt. Ltd. collects, uses, stores, and
              protects your information when you use Mind2i services.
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

              <div className="rounded-xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-sm">
                <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  Contact
                </p>
                <a
                  href="mailto:info@mind2i.com"
                  className="mt-1 block text-sm font-semibold !text-white transition hover:text-blue-300"
                >
                  info@mind2i.com
                </a>
              </div>
            </div>
          </div>
        </div>

      {/* RIGHT SIDE - PRIVACY POLICY ILLUSTRATION */}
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

        {/* Outer dashed ring */}
        <div className="absolute inset-4 rounded-full border-2 border-dashed border-blue-200" />

        {/* Shield */}
        <div className="relative flex h-32 w-28 items-center justify-center bg-blue-600 shadow-lg"
          style={{
            clipPath:
              "polygon(50% 0%, 90% 18%, 90% 58%, 78% 78%, 50% 100%, 22% 78%, 10% 58%, 10% 18%)",
          }}
        >
          {/* Lock */}
          <div className="flex h-14 w-12 flex-col items-center justify-end rounded-lg bg-white pb-2">

            {/* Lock shackle */}
            <div className="absolute top-[54px] h-7 w-7 rounded-t-full border-[4px] border-blue-600 border-b-0" />

            {/* Lock body */}
            <div className="relative h-7 w-9 rounded-md bg-blue-600">
              <div className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
            </div>

          </div>
        </div>

        {/* Security badge */}
        <div className="absolute -right-6 -top-5 flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-2xl font-bold text-white shadow-lg">
          ✓
        </div>

        {/* Privacy badge */}
        <div className="absolute -bottom-5 -left-5 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-2xl shadow-lg">
          🔒
        </div>

      </div>

      {/* Card text */}
      <div className="mt-5 text-center">

        <p className="text-lg font-bold text-slate-900">
          Privacy & Security
        </p>

        <p className="mt-1 text-sm text-slate-500">
          Your information is protected
        </p>

      </div>

      {/* Tags */}
      <div className="mt-5 flex items-center justify-center gap-2">

        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
          Secure
        </span>

        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">
          Protected
        </span>

      </div>

    </div>
  </div>
</div>
      </section>

      {/* =========================================================
          INTRODUCTION
      ========================================================= */}
      <section className="mx-auto max-w-7xl px-6 pt-14 sm:px-8 lg:px-10">
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8 lg:p-10">
          <div className="flex gap-5">
            <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-xl text-white sm:flex">
              🔒
            </div>

            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                Welcome to Mind2i
              </h2>

              <p className="mt-4 leading-8 text-slate-600">
                This privacy notice for Aiepoch Technologies Pvt. Ltd.
                ("we", "us", or "our") describes how and why we might
                collect, store, use, and/or share ("process") your
                information when you use our services ("Services").
              </p>

              <p className="mt-4 leading-8 text-slate-600">
                This includes when you visit our website at{" "}
                <a
                  href="https://www.mind2i.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-blue-600 hover:underline"
                >
                  www.mind2i.com
                </a>{" "}
                or engage with us in other related ways, including sales,
                marketing, or events.
              </p>

              <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50 p-5">
                <p className="text-sm leading-7 text-blue-900">
                  <strong>Questions or concerns?</strong> Reading this
                  privacy notice will help you understand your privacy
                  rights and choices. If you do not agree with our policies
                  and practices, please do not use our Services. If you
                  still have questions or concerns, contact us at{" "}
                  <a
                    href="mailto:info@mind2i.com"
                    className="font-semibold text-blue-700 hover:underline"
                  >
                    info@mind2i.com
                  </a>
                  .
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
            At a glance
          </p>

          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Summary of Key Points
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <KeyPoint
            title="What personal information do we process?"
            text="We may process personal information depending on how you interact with us and our Services, the choices you make, and the products and features you use."
            linkId="personalinfo"
          />

          <KeyPoint
            title="Do we process sensitive personal information?"
            text="We do not process sensitive personal information."
          />

          <KeyPoint
            title="Do we receive information from third parties?"
            text="We do not receive any information from third parties."
          />

          <KeyPoint
            title="How do we process your information?"
            text="We process information to provide, improve, and administer our Services, communicate with you, support security and fraud prevention, and comply with applicable law."
            linkId="infouse"
          />

          <KeyPoint
            title="When and with whom do we share personal information?"
            text="We may share information in specific situations and with specific categories of third parties."
            linkId="whoshare"
          />

          <KeyPoint
            title="How do we keep your information safe?"
            text="We use organisational and technical processes and procedures designed to protect your personal information."
            linkId="infosafe"
          />

          <KeyPoint
            title="What are your rights?"
            text="Depending on where you are located, applicable privacy law may provide you with certain rights regarding your personal information."
            linkId="privacyrights"
          />

          <KeyPoint
            title="How do you exercise your rights?"
            text="You can exercise your rights by contacting us or submitting a data subject access request in accordance with applicable data protection laws."
            linkId="request"
          />
        </div>
      </section>

      {/* =========================================================
          MAIN CONTENT
      ========================================================= */}
      <section
        id="toc"
        className="border-t border-slate-200 bg-slate-50"
      >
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
                  Privacy Policy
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
                POLICY CONTENT
            ===================================================== */}
            <article className="min-w-0 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
              {/* SECTION 1 */}
              <PolicySection
                id="infocollect"
                number="01"
                title="What Information Do We Collect?"
              >
                <SubHeading>
                  Personal information you disclose to us
                </SubHeading>

                <ShortIntro>
                  We collect personal information that you provide to us.
                </ShortIntro>

                <Paragraph>
                  We collect personal information that you voluntarily
                  provide to us when you register on the Services, express
                  an interest in obtaining information about us or our
                  products and Services, participate in activities on the
                  Services, or otherwise contact us.
                </Paragraph>

                <SubHeading>
                  Personal Information Provided by You
                </SubHeading>

                <Paragraph>
                  The personal information that we collect depends on the
                  context of your interactions with us and the Services,
                  the choices you make, and the products and features you
                  use.
                </Paragraph>

                <BulletList
                  items={[
                    "Names",
                    "Phone numbers",
                    "Email addresses",
                    "Usernames",
                    "Passwords",
                    "Contact preferences",
                    "Contact or authentication data",
                  ]}
                />

                <SubHeading>Sensitive Information</SubHeading>

                <Paragraph>
                  We do not process sensitive information.
                </Paragraph>

                <SubHeading>Payment Data</SubHeading>

                <Paragraph>
                  We may collect data necessary to process your payment if
                  you make purchases, such as your payment instrument
                  number and the security code associated with your payment
                  instrument. All payment data is stored by Instamojo
                  Research and Development Private Limited and PayU
                  Payments Private Limited.
                </Paragraph>

                <div className="my-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-sm leading-7 text-slate-600">
                    Payment providers:
                  </p>

                  <div className="mt-3 flex flex-col gap-2">
                    <a
                      href="https://www.instamojo.com/company/privacy/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-blue-600 hover:underline"
                    >
                      Instamojo Privacy Notice →
                    </a>

                    <a
                      href="https://payu.in/privacy-policy/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-blue-600 hover:underline"
                    >
                      PayU Privacy Policy →
                    </a>
                  </div>
                </div>

                <Paragraph>
                  All personal information that you provide to us must be
                  true, complete, and accurate, and you must notify us of
                  any changes to such personal information.
                </Paragraph>

                <SubHeading>Information automatically collected</SubHeading>

                <ShortIntro>
                  Some information — such as your Internet Protocol (IP)
                  address and/or browser and device characteristics — is
                  collected automatically when you visit our Services.
                </ShortIntro>

                <Paragraph>
                  We automatically collect certain information when you
                  visit, use, or navigate the Services. This information
                  does not reveal your specific identity, such as your name
                  or contact information, but may include device and usage
                  information.
                </Paragraph>

                <Paragraph>
                  This may include your IP address, browser and device
                  characteristics, operating system, language preferences,
                  referring URLs, device name, country, location,
                  information about how and when you use our Services, and
                  other technical information.
                </Paragraph>

                <Paragraph>
                  This information is primarily needed to maintain the
                  security and operation of our Services and for our
                  internal analytics and reporting purposes.
                </Paragraph>

                <Paragraph>
                  Like many businesses, we also collect information through
                  cookies and similar technologies.
                </Paragraph>

                <SubHeading>The information we collect includes:</SubHeading>

                <BulletList
                  items={[
                    "Log and Usage Data — service-related, diagnostic, usage, and performance information automatically collected by our servers.",
                    "Location Data — information about your device's location, which may be precise or imprecise depending on your device and settings.",
                  ]}
                />

                <Paragraph>
                  You can opt out of allowing location information to be
                  collected by refusing access or disabling location
                  settings on your device. However, doing so may affect
                  certain aspects of the Services.
                </Paragraph>
              </PolicySection>

              {/* SECTION 2 */}
              <PolicySection
                id="infouse"
                number="02"
                title="How Do We Process Your Information?"
              >
                <ShortIntro>
                  We process your information to provide, improve, and
                  administer our Services, communicate with you, for
                  security and fraud prevention, and to comply with law. We
                  may also process your information for other purposes with
                  your consent.
                </ShortIntro>

                <Paragraph>
                  We process your personal information for a variety of
                  reasons, depending on how you interact with our Services,
                  including:
                </Paragraph>

                <BulletList
                  items={[
                    "To facilitate account creation and authentication and otherwise manage user accounts.",
                    "To deliver and facilitate delivery of services to the user.",
                    "To respond to user inquiries and offer support to users.",
                    "To fulfil and manage your orders, payments, returns, and exchanges made through the Services.",
                    "To request feedback.",
                    "To deliver targeted advertising to you.",
                    "To post testimonials that may contain personal information.",
                  ]}
                />
              </PolicySection>

              {/* SECTION 3 */}
              <PolicySection
                id="whoshare"
                number="03"
                title="When and With Whom Do We Share Your Personal Information?"
              >
                <ShortIntro>
                  We may share information in specific situations described
                  in this section and/or with the following categories of
                  third parties.
                </ShortIntro>

                <SubHeading>
                  Vendors, Consultants, and Other Third-Party Service
                  Providers
                </SubHeading>

                <Paragraph>
                  We may share your data with third-party vendors, service
                  providers, contractors, or agents ("third parties") who
                  perform services for us or on our behalf and require
                  access to such information to do that work.
                </Paragraph>

                <Paragraph>
                  We have contracts in place with our third parties that
                  are designed to help safeguard your personal information.
                  They cannot do anything with your personal information
                  unless we have instructed them to do so. They also commit
                  to protecting the data they hold on our behalf and
                  retaining it for the period we instruct.
                </Paragraph>

                <SubHeading>
                  Categories of third parties
                </SubHeading>

                <BulletList
                  items={[
                    "Data Analytics Services",
                    "Data Storage Service Providers",
                    "Payment Processors",
                  ]}
                />

                <SubHeading>Business Transfers</SubHeading>

                <Paragraph>
                  We may share or transfer your information in connection
                  with, or during negotiations of, any merger, sale of
                  company assets, financing, or acquisition of all or a
                  portion of our business to another company.
                </Paragraph>

                <SubHeading>When we use Google Analytics</SubHeading>

                <Paragraph>
                  We may share your information with Google Analytics to
                  track and analyze the use of the Services.
                </Paragraph>

                <a
                  href="https://tools.google.com/dlpage/gaoptout"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block font-medium text-blue-600 hover:underline"
                >
                  Google Analytics Opt-out →
                </a>

                <br />

                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block font-medium text-blue-600 hover:underline"
                >
                  Google Privacy & Terms →
                </a>
              </PolicySection>

              {/* SECTION 4 */}
              <PolicySection
                id="cookies"
                number="04"
                title="Do We Use Cookies and Other Tracking Technologies?"
              >
                <ShortIntro>
                  We may use cookies and other tracking technologies to
                  collect and store your information.
                </ShortIntro>

                <Paragraph>
                  We may use cookies and similar tracking technologies, such
                  as web beacons and pixels, to access or store information.
                  Specific information about how we use such technologies
                  and how you can refuse certain cookies is set out in our
                  Cookie Notice.
                </Paragraph>
              </PolicySection>

              {/* SECTION 5 */}
              <PolicySection
                id="inforetain"
                number="05"
                title="How Long Do We Keep Your Information?"
              >
                <ShortIntro>
                  We keep your information for as long as necessary to
                  fulfil the purposes outlined in this privacy notice unless
                  otherwise required by law.
                </ShortIntro>

                <Paragraph>
                  We will only keep your personal information for as long
                  as it is necessary for the purposes set out in this privacy
                  notice, unless a longer retention period is required or
                  permitted by law, such as tax, accounting, or other legal
                  requirements.
                </Paragraph>

                <Paragraph>
                  No purpose in this notice will require us keeping your
                  personal information for longer than the period of time in
                  which users have an account with us.
                </Paragraph>

                <Paragraph>
                  When we have no ongoing legitimate business need to
                  process your personal information, we will either delete
                  or anonymise such information.
                </Paragraph>

                <Paragraph>
                  If deletion is not possible, such as when information is
                  stored in backup archives, we will securely store your
                  personal information and isolate it from any further
                  processing until deletion is possible.
                </Paragraph>
              </PolicySection>

              {/* SECTION 6 */}
              <PolicySection
                id="infosafe"
                number="06"
                title="How Do We Keep Your Information Safe?"
              >
                <ShortIntro>
                  We aim to protect your personal information through a
                  system of organisational and technical security measures.
                </ShortIntro>

                <Paragraph>
                  We have implemented appropriate and reasonable technical
                  and organisational security measures designed to protect
                  the security of any personal information we process.
                </Paragraph>

                <Paragraph>
                  However, despite our safeguards and efforts to secure your
                  information, no electronic transmission over the Internet
                  or information storage technology can be guaranteed to be
                  100% secure.
                </Paragraph>

                <Paragraph>
                  We cannot promise or guarantee that hackers,
                  cybercriminals, or other unauthorised third parties will
                  not be able to defeat our security and improperly collect,
                  access, steal, or modify your information.
                </Paragraph>

                <Paragraph>
                  Although we will do our best to protect your personal
                  information, transmission of personal information to and
                  from our Services is at your own risk. You should only
                  access the Services within a secure environment.
                </Paragraph>
              </PolicySection>

              {/* SECTION 7 */}
              <PolicySection
                id="infominors"
                number="07"
                title="Do We Collect Information From Minors?"
              >
                <ShortIntro>
                  We do not knowingly collect data from or market to
                  children under 18 years of age.
                </ShortIntro>

                <Paragraph>
                  We do not knowingly solicit data from or market to
                  children under 18 years of age.
                </Paragraph>

                <Paragraph>
                  By using the Services, you represent that you are at least
                  18 or that you are the parent or guardian of such a minor
                  and consent to such minor dependent's use of the Services.
                </Paragraph>

                <Paragraph>
                  If we learn that personal information from users less than
                  18 years of age has been collected, we will deactivate the
                  account and take reasonable measures to promptly delete
                  such data from our records.
                </Paragraph>

                <Paragraph>
                  If you become aware of any data we may have collected from
                  children under age 18, please contact us at{" "}
                  <a
                    href="mailto:info@mind2i.com"
                    className="font-medium text-blue-600 hover:underline"
                  >
                    info@mind2i.com
                  </a>
                  .
                </Paragraph>
              </PolicySection>

              {/* SECTION 8 */}
              <PolicySection
                id="privacyrights"
                number="08"
                title="What Are Your Privacy Rights?"
              >
                <ShortIntro>
                  You may review, change, or terminate your account at any
                  time.
                </ShortIntro>

                <SubHeading>Withdrawing your consent</SubHeading>

                <Paragraph>
                  If we are relying on your consent to process your personal
                  information, you have the right to withdraw your consent
                  at any time by contacting us using the contact details
                  provided below.
                </Paragraph>

                <Paragraph>
                  Please note that this will not affect the lawfulness of
                  processing before withdrawal nor, when applicable law
                  allows, processing conducted in reliance on lawful
                  processing grounds other than consent.
                </Paragraph>

                <SubHeading>Account Information</SubHeading>

                <Paragraph>
                  If you would at any time like to review or change the
                  information in your account or terminate your account, you
                  can contact us using the contact information provided in
                  this notice.
                </Paragraph>

                <Paragraph>
                  Upon your request to terminate your account, we will
                  deactivate or delete your account and information from our
                  active databases. However, we may retain some information
                  to prevent fraud, troubleshoot problems, assist with
                  investigations, enforce our legal terms, and/or comply
                  with applicable legal requirements.
                </Paragraph>

                <SubHeading>Cookies and similar technologies</SubHeading>

                <Paragraph>
                  Most web browsers are set to accept cookies by default. If
                  you prefer, you can usually choose to set your browser to
                  remove cookies and reject cookies. If you choose to remove
                  or reject cookies, this could affect certain features or
                  services of our Services.
                </Paragraph>

                <Paragraph>
                  If you have questions or comments about your privacy
                  rights, you may email us at{" "}
                  <a
                    href="mailto:info@mind2i.com"
                    className="font-medium text-blue-600 hover:underline"
                  >
                    info@mind2i.com
                  </a>
                  .
                </Paragraph>
              </PolicySection>

              {/* SECTION 9 */}
              <PolicySection
                id="DNT"
                number="09"
                title="Controls for Do-Not-Track Features"
              >
                <Paragraph>
                  Most web browsers and some mobile operating systems and
                  mobile applications include a Do-Not-Track ("DNT") feature
                  or setting you can activate to signal your privacy
                  preference not to have data about your online browsing
                  activities monitored and collected.
                </Paragraph>

                <Paragraph>
                  At this stage no uniform technology standard for
                  recognising and implementing DNT signals has been
                  finalised. As such, we do not currently respond to DNT
                  browser signals or any other mechanism that automatically
                  communicates your choice not to be tracked online.
                </Paragraph>

                <Paragraph>
                  If a standard for online tracking is adopted that we must
                  follow in the future, we will inform you about that
                  practice in a revised version of this privacy notice.
                </Paragraph>
              </PolicySection>

              {/* SECTION 10 */}
              <PolicySection
                id="policyupdates"
                number="10"
                title="Do We Make Updates to This Notice?"
              >
                <ShortIntro>
                  Yes, we will update this notice as necessary to stay
                  compliant with relevant laws.
                </ShortIntro>

                <Paragraph>
                  We may update this privacy notice from time to time. The
                  updated version will be indicated by an updated "Revised"
                  date and the updated version will be effective as soon as
                  it is accessible.
                </Paragraph>

                <Paragraph>
                  If we make material changes to this privacy notice, we may
                  notify you either by prominently posting a notice of such
                  changes or by directly sending you a notification.
                </Paragraph>

                <Paragraph>
                  We encourage you to review this privacy notice frequently
                  to stay informed about how we are protecting your
                  information.
                </Paragraph>
              </PolicySection>

              {/* SECTION 11 */}
              <PolicySection
                id="contact"
                number="11"
                title="How Can You Contact Us About This Notice?"
              >
                <Paragraph>
                  If you have questions or comments about this notice, you
                  may email us at{" "}
                  <a
                    href="mailto:info@mind2i.com"
                    className="font-medium text-blue-600 hover:underline"
                  >
                    info@mind2i.com
                  </a>{" "}
                  or contact us by post at:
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
                </div>

                <div className="rounded-2xl bg-slate-900 p-6 text-white">
                  <p className="text-sm text-slate-400">
                    Privacy enquiries
                  </p>

                  <a
                    href="mailto:info@mind2i.com"
                    className="mt-2 inline-block text-lg font-semibold text-blue-300 hover:text-blue-200"
                  >
                    info@mind2i.com
                  </a>
                </div>
              </PolicySection>

              {/* SECTION 12 */}
              <PolicySection
                id="request"
                number="12"
                title="How Can You Review, Update, or Delete the Data We Collect From You?"
              >
                <Paragraph>
                  Based on the applicable laws of your country, you may have
                  the right to request access to the personal information we
                  collect from you, change that information, or delete it.
                </Paragraph>

                <Paragraph>
                  To request to review, update, or delete your personal
                  information, please submit a data subject access request.
                </Paragraph>

                <a
                  href="https://app.termly.io/notify/a8f2f32c-3db9-41bc-9034-f936b689944b"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Submit a Data Subject Access Request
                  <span className="ml-2">→</span>
                </a>
              </PolicySection>

              {/* FINAL NOTE */}
              <div className="mt-12 border-t border-slate-200 pt-8">
                <p className="text-sm leading-7 text-slate-500">
                  This privacy policy was created using Termly's Privacy
                  Policy Generator.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* =========================================================
          CONTACT CTA
      ========================================================= */}
      <section className="bg-slate-950">
        <div className="mx-auto max-w-5xl px-6 py-16 text-center sm:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
            Have questions?
          </p>

          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            We're here to help.
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-400">
            If you have any questions or concerns regarding this Privacy
            Policy or your personal information, please get in touch with
            our team.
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

      <p className="mt-3 text-sm leading-7 text-slate-600">{text}</p>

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

      <div className="space-y-5">{children}</div>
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

function ShortIntro({ children }) {
  return (
    <div className="rounded-xl border-l-4 border-blue-500 bg-blue-50/70 px-5 py-4">
      <p className="text-sm font-medium leading-7 text-slate-700">
        <span className="font-bold text-slate-900">In Short: </span>
        {children}
      </p>
    </div>
  );
}

function Paragraph({ children }) {
  return (
    <p className="text-[15px] leading-8 text-slate-600">{children}</p>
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
