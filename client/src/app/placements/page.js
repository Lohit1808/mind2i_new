"use client";

import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Loader2,
} from "lucide-react";

import {
  SiTcs,
  SiInfosys,
  SiAccenture,
  SiWipro,
  SiHcl,
} from "react-icons/si";
import { API_BASE_URL, getApiUrl } from "@/services/api";

const API_URL = getApiUrl("/api/placement-reviews/");

function getImageUrl(photoUrl) {
  if (!photoUrl) {
    return "/images/alumni/review_img.jpg";
  }

  if (
    photoUrl.startsWith("http://") ||
    photoUrl.startsWith("https://")
  ) {
    return photoUrl;
  }

  if (photoUrl.startsWith("/")) {
    return `${API_BASE_URL}${photoUrl}`;
  }

  return `${API_BASE_URL}/${photoUrl}`;
}

export default function PlacementsPage() {
  const [reviews, setReviews] = useState([]);
  const [currentReview, setCurrentReview] = useState(0);
  const [loadingReviews, setLoadingReviews] = useState(true);
  const [reviewError, setReviewError] = useState("");

  /*
   * =========================================================
   * HIRING PARTNERS
   * =========================================================
   */

  const hiringPartners = [
    {
      name: "TCS",
      icon: SiTcs,
    },
    {
      name: "Infosys",
      icon: SiInfosys,
    },
    {
      name: "Accenture",
      icon: SiAccenture,
    },
    {
      name: "Cognizant",
      icon: null,
    },
    {
      name: "Wipro",
      icon: SiWipro,
    },
    {
      name: "HCL",
      icon: SiHcl,
    },
  ];

  /*
   * =========================================================
   * FETCH REVIEWS FROM DJANGO
   * =========================================================
   */

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        setLoadingReviews(true);
        setReviewError("");

        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error(
            `Failed to fetch reviews (${response.status})`
          );
        }

        const data = await response.json();

        /*
         * DRF normally returns:
         *
         * {
         *   count: ...,
         *   next: ...,
         *   previous: ...,
         *   results: [...]
         * }
         *
         * But this also handles a plain array.
         */

        const reviewData = Array.isArray(data)
          ? data
          : data.results || [];

        setReviews(reviewData);
        setCurrentReview(0);
      } catch (error) {
        console.error(
          "Error fetching placement reviews:",
          error
        );

        setReviewError(
          "Unable to load graduate stories right now."
        );

        setReviews([]);
      } finally {
        setLoadingReviews(false);
      }
    };

    fetchReviews();
  }, []);

  /*
   * =========================================================
   * NEXT REVIEW
   * =========================================================
   */

  const nextReview = () => {
    if (reviews.length === 0) return;

    setCurrentReview((previous) =>
      previous === reviews.length - 1
        ? 0
        : previous + 1
    );
  };

  /*
   * =========================================================
   * PREVIOUS REVIEW
   * =========================================================
   */

  const previousReview = () => {
    if (reviews.length === 0) return;

    setCurrentReview((previous) =>
      previous === 0
        ? reviews.length - 1
        : previous - 1
    );
  };

  /*
   * =========================================================
   * AUTOMATIC SLIDESHOW
   * =========================================================
   */

  useEffect(() => {
    if (reviews.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentReview((previous) =>
        previous === reviews.length - 1
          ? 0
          : previous + 1
      );
    }, 5000);

    return () => clearInterval(timer);
  }, [reviews.length]);

  const currentReviewData = reviews[currentReview];

  return (
    <main className="min-h-screen bg-white">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="bg-white px-6 py-20 md:px-10 lg:px-20">
        <div className="mx-auto max-w-7xl">

          <div className="grid items-center gap-14 lg:grid-cols-2">

            {/* LEFT CONTENT */}

            <div>

              <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#2563eb]">
                Career & Placements
              </p>

              <h1 className="max-w-3xl text-4xl font-bold leading-tight text-[#0f172a] md:text-5xl lg:text-6xl">
                Build Your Skills.
                <span className="block text-[#2563eb]">
                  Build Your Career.
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-7 text-[#6b7280] md:text-lg">
                Turn your learning into real career opportunities
                with industry-focused training, practical experience
                and placement support.
              </p>

              <div className="mt-8">

                <button
                  type="button"
                  className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#2563eb] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Explore Opportunities

                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </button>

              </div>

            </div>


            {/* RIGHT JOURNEY CARD */}

            <div className="relative">

              <div className="relative overflow-hidden rounded-2xl border border-[#e5e7eb] bg-[#f8fafc] p-6 shadow-sm md:p-8">

                <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-blue-100 blur-2xl" />

                <div className="absolute -bottom-20 -left-16 h-44 w-44 rounded-full bg-blue-50 blur-2xl" />

                <div className="relative">

                  <div className="mb-8 flex items-center justify-between">

                    <div>

                      <p className="text-sm font-medium text-[#6b7280]">
                        Career Progress
                      </p>

                      <h2 className="mt-1 text-2xl font-bold text-[#0f172a]">
                        Your Journey
                      </h2>

                    </div>

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2563eb] text-white">
                      <ArrowRight size={20} />
                    </div>

                  </div>


                  <div className="space-y-5">

                    {/* STEP 1 */}

                    <div className="flex items-center gap-4">

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#2563eb] text-sm font-bold text-white">
                        01
                      </div>

                      <div>

                        <p className="font-semibold text-[#0f172a]">
                          Learn
                        </p>

                        <p className="text-sm text-[#6b7280]">
                          Build strong industry skills
                        </p>

                      </div>

                    </div>


                    <div className="ml-5 h-7 border-l border-dashed border-[#d1d5db]" />


                    {/* STEP 2 */}

                    <div className="flex items-center gap-4">

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#2563eb] text-sm font-bold text-white">
                        02
                      </div>

                      <div>

                        <p className="font-semibold text-[#0f172a]">
                          Practice
                        </p>

                        <p className="text-sm text-[#6b7280]">
                          Work on practical projects
                        </p>

                      </div>

                    </div>


                    <div className="ml-5 h-7 border-l border-dashed border-[#d1d5db]" />


                    {/* STEP 3 */}

                    <div className="flex items-center gap-4">

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#2563eb] text-sm font-bold text-white">
                        03
                      </div>

                      <div>

                        <p className="font-semibold text-[#0f172a]">
                          Get Hired
                        </p>

                        <p className="text-sm text-[#6b7280]">
                          Connect with career opportunities
                        </p>

                      </div>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          HIRING PARTNERS
      ===================================================== */}

      <section className="bg-[#f8fafc] px-6 py-16 md:px-10 lg:px-20">

        <div className="mx-auto max-w-7xl">

          <div className="mx-auto max-w-2xl text-center">

            <p className="text-sm font-semibold uppercase tracking-wider text-[#2563eb]">
              Our Network
            </p>

            <h2 className="mt-3 text-3xl font-bold text-[#0f172a] md:text-4xl">
              Our Hiring Partners
            </h2>

            <p className="mt-4 text-base leading-7 text-[#6b7280]">
              We connect skilled learners with companies looking
              for industry-ready talent.
            </p>

          </div>


          {/* COMPANY LOGOS */}

          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">

            {hiringPartners.map((partner) => {
              const Icon = partner.icon;

              return (
                <div
                  key={partner.name}
                  className="group flex h-28 items-center justify-center rounded-xl border border-[#e5e7eb] bg-white px-5 transition duration-300 hover:-translate-y-1 hover:border-[#2563eb] hover:shadow-sm"
                >

                  {Icon ? (
                    <Icon
                      size={70}
                      className="text-[#0f172a] transition duration-300 group-hover:text-[#2563eb]"
                      aria-label={`${partner.name} logo`}
                    />
                  ) : (
                    <div
                      className="text-center text-xl font-bold tracking-tight text-[#1a4ca1] transition duration-300 group-hover:scale-105"
                      aria-label="Cognizant"
                    >
                      COGNIZANT
                    </div>
                  )}

                </div>
              );
            })}

          </div>

        </div>

      </section>


      {/* =====================================================
          PLACEMENT STATISTICS
      ===================================================== */}

      <section className="bg-white px-6 py-16 md:px-10 lg:px-20">

        <div className="mx-auto max-w-7xl">

          <div className="mx-auto max-w-2xl text-center">

            <p className="text-sm font-semibold uppercase tracking-wider text-[#2563eb]">
              Placement Highlights
            </p>

            <h2 className="mt-3 text-3xl font-bold text-[#0f172a] md:text-4xl">
              Outcomes That Speak For Themselves
            </h2>

            <p className="mt-4 text-base leading-7 text-[#6b7280]">
              Our learners build practical skills and move forward
              with confidence toward their career goals.
            </p>

          </div>


          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {[
              {
                symbol: "+",
                value: "2000",
                suffix: "+",
                title: "Learners",
                description:
                  "Learners building skills for the modern workplace.",
              },
              {
                symbol: "%",
                value: "90",
                suffix: "%",
                title: "Placement Rate",
                description:
                  "Strong career outcomes supported by our placement team.",
              },
              {
                symbol: "₹",
                value: "6.5",
                suffix: "LPA",
                title: "Average Package",
                description:
                  "Competitive earning potential for successful graduates.",
              },
              {
                symbol: "₹",
                value: "10",
                suffix: "LPA",
                title: "Highest Package",
                description:
                  "Highlighting the career potential of our learners.",
              },
            ].map((stat) => (
              <div
                key={stat.title}
                className="group rounded-2xl border border-[#e5e7eb] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#2563eb] hover:shadow-md"
              >

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#2563eb] transition group-hover:bg-[#2563eb] group-hover:text-white">

                  <span className="text-lg font-bold">
                    {stat.symbol}
                  </span>

                </div>

                <p className="mt-7 text-4xl font-bold text-[#0f172a]">

                  {stat.value}

                  <span className="text-xl text-[#2563eb]">
                    {stat.suffix}
                  </span>

                </p>

                <h3 className="mt-2 text-base font-semibold text-[#0f172a]">
                  {stat.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#6b7280]">
                  {stat.description}
                </p>

              </div>
            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          GRADUATE STORIES
      ===================================================== */}

      <section className="bg-[#f8fafc] px-6 py-20 md:px-10 lg:px-20">

        <div className="mx-auto max-w-5xl">

          <div className="mx-auto max-w-2xl text-center">

            <p className="text-sm font-semibold uppercase tracking-wider text-[#2563eb]">
              Graduate Stories
            </p>

            <h2 className="mt-3 text-3xl font-bold text-[#0f172a] md:text-4xl">
              Hear From Our Graduates
            </h2>

            <p className="mt-4 text-base leading-7 text-[#6b7280]">
              Discover how our learners turned their skills and
              learning experience into meaningful career opportunities.
            </p>

          </div>


          {/* =====================================================
              LOADING
          ===================================================== */}

          {loadingReviews && (
            <div className="mt-12 flex min-h-[280px] items-center justify-center rounded-2xl border border-[#e5e7eb] bg-white">

              <div className="flex items-center gap-3 text-sm text-[#6b7280]">

                <Loader2
                  size={20}
                  className="animate-spin text-[#2563eb]"
                />

                Loading graduate stories...

              </div>

            </div>
          )}


          {/* =====================================================
              ERROR
          ===================================================== */}

          {!loadingReviews && reviewError && (
            <div className="mt-12 rounded-2xl border border-[#e5e7eb] bg-white p-10 text-center">

              <p className="text-sm text-[#6b7280]">
                {reviewError}
              </p>

            </div>
          )}


          {/* =====================================================
              NO REVIEWS
          ===================================================== */}

          {!loadingReviews &&
            !reviewError &&
            reviews.length === 0 && (
              <div className="mt-12 rounded-2xl border border-[#e5e7eb] bg-white p-10 text-center">

                <p className="text-sm text-[#6b7280]">
                  No graduate stories are available yet.
                </p>

              </div>
            )}


          {/* =====================================================
              REVIEW SLIDESHOW
          ===================================================== */}

          {!loadingReviews &&
            !reviewError &&
            reviews.length > 0 && (
              <>

                <div className="relative mt-12">

                  <div
                    key={currentReviewData.id}
                    className="overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white p-7 shadow-sm transition-all duration-500 md:p-10"
                  >

                    <div className="grid items-center gap-8 md:grid-cols-[auto_1fr]">

                      {/* PHOTO */}

                      <div className="flex justify-center md:justify-start">

                        <img
                          src={getImageUrl(
                            currentReviewData.photo_url
                          )}
                          alt={currentReviewData.name}
                          className="h-24 w-24 rounded-full object-cover ring-4 ring-blue-50 md:h-28 md:w-28"
                        />

                      </div>


                      {/* REVIEW */}

                      <div>

                        <div className="mb-4 text-5xl font-bold leading-none text-[#2563eb]">
                          “
                        </div>

                        <p className="text-base leading-8 text-[#6b7280] md:text-lg">
                          {currentReviewData.review}
                        </p>


                        <div className="mt-7">

                          <h3 className="text-base font-bold text-[#0f172a]">
                            {currentReviewData.name}
                          </h3>

                          {currentReviewData.designation && (
                            <p className="mt-1 text-sm text-[#6b7280]">
                              {currentReviewData.designation}
                            </p>
                          )}

                          {currentReviewData.company_name && (
                            <p className="mt-1 text-sm font-semibold text-[#2563eb]">
                              {currentReviewData.company_name}
                            </p>
                          )}

                        </div>

                      </div>

                    </div>

                  </div>


                  {/* PREVIOUS */}

                  {reviews.length > 1 && (
                    <button
                      type="button"
                      onClick={previousReview}
                      aria-label="Previous review"
                      className="absolute left-0 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#e5e7eb] bg-white text-[#0f172a] shadow-sm transition hover:border-[#2563eb] hover:text-[#2563eb] md:h-11 md:w-11"
                    >
                      <ArrowLeft size={18} />
                    </button>
                  )}


                  {/* NEXT */}

                  {reviews.length > 1 && (
                    <button
                      type="button"
                      onClick={nextReview}
                      aria-label="Next review"
                      className="absolute right-0 top-1/2 flex h-10 w-10 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#e5e7eb] bg-white text-[#0f172a] shadow-sm transition hover:border-[#2563eb] hover:text-[#2563eb] md:h-11 md:w-11"
                    >
                      <ArrowRight size={18} />
                    </button>
                  )}

                </div>


                {/* DOTS */}

                {reviews.length > 1 && (
                  <div className="mt-7 flex justify-center gap-2">

                    {reviews.map((item, index) => (
                      <button
                        key={item.id}
                        type="button"
                        aria-label={`Go to review ${index + 1}`}
                        onClick={() =>
                          setCurrentReview(index)
                        }
                        className={`h-2 rounded-full transition-all duration-300 ${
                          currentReview === index
                            ? "w-7 bg-[#2563eb]"
                            : "w-2 bg-[#cbd5e1]"
                        }`}
                      />
                    ))}

                  </div>
                )}


                {/* VIEW MORE */}

                <div className="mt-10 flex justify-center">

                  <button
                    type="button"
                    onClick={() => {
                      window.location.href = "/alumni";
                    }}
                    className="group inline-flex items-center justify-center gap-2 rounded-lg border border-[#2563eb] bg-white px-6 py-3.5 text-sm font-semibold text-[#2563eb] transition hover:bg-[#2563eb] hover:text-white"
                  >
                    View More Reviews

                    <ArrowRight
                      size={18}
                      className="transition-transform group-hover:translate-x-1"
                    />

                  </button>

                </div>

              </>
            )}

        </div>

      </section>

    </main>
  );
}