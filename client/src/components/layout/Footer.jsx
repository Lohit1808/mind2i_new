
import Link from "next/link";
import Image from "next/image";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaPinterest,
} from "react-icons/fa";

import { FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-[#0F172A] text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">

          {/* COMPANY */}
          <div>
            <Link
              href="/"
              className="inline-block"
              aria-label="Mind2i Home"
            >
              <Image
                src="/images/mind2i_logo.png"
                alt="Mind2i"
                width={150}
                height={55}
                className="h-auto w-[150px] object-contain"
              />
            </Link>

            <p className="mt-5 text-gray-400 leading-8">
              Empowering students with industry-ready skills through
              expert mentorship, hands-on training, internships and
              career guidance.
            </p>

            {/* SOCIAL MEDIA */}
            <div className="flex gap-4 mt-8">
              <a
                href="https://www.facebook.com/mind2ibangalore"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mind2i Facebook"
                className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-orange-500 transition duration-300"
              >
                <FaFacebookF />
              </a>

              <a
                href="https://www.linkedin.com/company/mind2i"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mind2i LinkedIn"
                className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-orange-500 transition duration-300"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="https://x.com/mind2iedutec"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mind2i X"
                className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-orange-500 transition duration-300"
              >
                <FaXTwitter />
              </a>

              <a
                href="https://www.instagram.com/mind2i/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mind2i Instagram"
                className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-orange-500 transition duration-300"
              >
                <FaInstagram />
              </a>

              <a
                href="https://www.youtube.com/@Mind2i"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mind2i YouTube"
                className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-orange-500 transition duration-300"
              >
                <FaYoutube />
              </a>

              <a
                href="https://in.pinterest.com/mind2i/mind2i/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mind2i Pinterest"
                className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-orange-500 transition duration-300"
              >
                <FaPinterest />
              </a>
            </div>
          </div>

          {/* COURSES */}
          <div>
            <h3 className="text-xl font-semibold mb-6">
              Courses
            </h3>

            <ul className="space-y-4 text-gray-400">
              <li>
                <Link href="/courses/artificial-intelligence"
                  className="hover:text-white transition duration-200">
                  Artificial Intelligence
                </Link>
              </li>

              <li>
                <Link href="/courses/data-analytics-power-bi"
                  className="hover:text-white transition duration-200">
                  Data Analytics & Power BI
                </Link>
              </li>

              <li>
                <Link href="/courses/machine-learning"
                  className="hover:text-white transition duration-200">
                  Machine Learning
                </Link>
              </li>

              <li>
                <Link href="/courses/python-full-stack"
                  className="hover:text-white transition duration-200">
                  Python Full Stack
                </Link>
              </li>

              <li>
                <Link href="/courses/react-js-full-stack"
                  className="hover:text-white transition duration-200">
                  React JS Full Stack
                </Link>
              </li>
            </ul>
          </div>

          {/* COMPANY LINKS */}
          <div>
            <h3 className="text-xl font-semibold mb-6">
              Company
            </h3>

            <ul className="space-y-4 text-gray-400">
              <li>
                <Link href="/about"
                  className="hover:text-white transition duration-200">
                  About Us
                </Link>
              </li>

              <li>
                <Link href="/careers"
                  className="hover:text-white transition duration-200">
                  Careers at Mind2i
                </Link>
              </li>

              <li>
                <Link href="/placements"
                  className="hover:text-white transition duration-200">
                  Placements
                </Link>
              </li>

              <li>
                <Link href="/success-stories"
                  className="hover:text-white transition duration-200">
                  Success Stories
                </Link>
              </li>

              <li>
                <Link href="/blogs"
                  className="hover:text-white transition duration-200">
                  Blog & Resources
                </Link>
              </li>

              <li>
                <Link href="/contact"
                  className="hover:text-white transition duration-200">
                  Contact Us
                </Link>
              </li>

              {/* NEWSLETTER - FOOTER ONLY */}
              <li>
                <Link href="/newsletter"
                  className="hover:text-white transition duration-200">
                  Newsletter
                </Link>
              </li>

              <li>
                <Link href="/privacy-policy"
                  className="hover:text-white transition duration-200">
                  Privacy Policy
                </Link>
              </li>

              <li>
                <Link href="/terms-and-conditions"
                  className="hover:text-white transition duration-200">
                  Terms and Conditions
                </Link>
              </li>

              <li>
                <Link href="/refund-cancelpolicy"
                  className="hover:text-white transition duration-200">
                  Refund and Cancellation Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-xl font-semibold mb-6">
              Contact
            </h3>

            <div className="space-y-5 text-gray-400">
              <div className="flex items-center gap-3">
                <span className="text-pink-500">📞</span>
                <span>9606561789</span>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-blue-400">✉️</span>
                <span>info@mind2i.com</span>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-cyan-400">🌐</span>
                <span>mind2i.com</span>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-pink-500 mt-1">📍</span>

                <div>
                  <p>Kammasandra, Bidarahalli</p>
                  <p className="text-sm text-gray-500 mt-1">
                    Bangalore, Karnataka 560049
                  </p>
                </div>
              </div>

              {/* GOOGLE RATING */}
              <div className="pt-2">
                <div className="flex items-center gap-2">
                  <span className="text-yellow-400">★★★★★</span>
                  <span className="text-white font-semibold">5.0</span>
                  <span>on Google</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM FOOTER */}
        <div className="border-t border-slate-700 mt-14 pt-6 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">

          <p>
            © {new Date().getFullYear()} Mind2i by Aiepoch Technologies Pvt. Ltd. All Rights Reserved.
          </p>

          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="/privacy-policy"
              className="hover:text-white transition duration-200">
              Privacy Policy
            </Link>

            <Link href="/terms-and-conditions"
              className="hover:text-white transition duration-200">
              Terms of Service
            </Link>

            <Link href="/refund-cancelpolicy"
              className="hover:text-white transition duration-200">
              Refund/Cancellation Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
