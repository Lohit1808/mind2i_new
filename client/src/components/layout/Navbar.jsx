
"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import EnquiryModal from "@/components/EnquiryModal";
import MegaMenu from "./MegaMenu";

export default function Navbar() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryType, setEnquiryType] = useState("demo");
  const [mobileOpen, setMobileOpen] = useState(false);

  const openEnquiry = (type) => {
    setEnquiryType(type);
    setEnquiryOpen(true);
    setMobileOpen(false);
  };

  return (
    <>
      <nav className="sticky top-0 z-50 border-b bg-white shadow-sm">
        <div className="mx-auto flex min-h-[72px] max-w-[1440px] items-center justify-between gap-5 px-5">

          {/* LOGO */}
          <Link href="/" className="flex shrink-0 items-center">
            <Image
              src="/images/mind2i_logo.png"
              alt="Mind2i"
              width={155}
              height={42}
              className="h-10 w-auto"
            />
          </Link>

          {/* DESKTOP NAVIGATION */}
          <ul className="hidden flex-1 items-center justify-center gap-5 xl:gap-6 lg:flex">
            <MegaMenu title="Programs" type="programs" />
            <MegaMenu title="Outcomes" type="outcomes" />
            <MegaMenu title="Resources" type="resources" />
            <MegaMenu title="About" type="about" />
          </ul>

          {/* DESKTOP ACTIONS */}
          <div className="hidden shrink-0 items-center gap-2 xl:flex">
            <Link
              href="tel:9606561789"
              className="whitespace-nowrap px-1 text-sm font-semibold text-blue-800"
            >
              9606561789
            </Link>

            <button
              onClick={() => openEnquiry("demo")}
              className="whitespace-nowrap rounded-lg border border-blue-600 px-3 py-2 text-sm font-semibold text-blue-600 transition hover:bg-blue-600 hover:text-white"
            >
              Free Demo Class
            </button>

            <button
              onClick={() => openEnquiry("counsellor")}
              className="whitespace-nowrap rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Talk to a Counsellor
            </button>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            className="lg:hidden shrink-0 p-2 text-slate-800"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={28} /> : <Menu size={30} />}
          </button>
        </div>

        {/* MOBILE NAVIGATION */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-gray-200 bg-white shadow-lg">
            <div className="flex flex-col gap-5 px-6 py-5">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="font-medium text-slate-700"
              >
                Home
              </Link>

              <Link
                href="/blogs"
                onClick={() => setMobileOpen(false)}
                className="font-medium text-slate-700"
              >
                Blog & Resources
              </Link>

              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className="font-medium text-slate-700"
              >
                About Us
              </Link>

              <Link
                href="tel:9606561789"
                className="font-medium text-blue-700"
              >
                Call: 9606561789
              </Link>

              <button
                onClick={() => openEnquiry("demo")}
                className="rounded-lg border border-blue-600 px-4 py-3 font-semibold text-blue-600"
              >
                Free Demo Class
              </button>

              <button
                onClick={() => openEnquiry("counsellor")}
                className="rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white"
              >
                Talk to a Counsellor
              </button>
            </div>
          </div>
        )}
      </nav>

      <EnquiryModal
        isOpen={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        enquiryType={enquiryType}
      />
    </>
  );
}
