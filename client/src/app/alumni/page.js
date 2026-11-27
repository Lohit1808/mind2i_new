"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { API_BASE_URL, getApiUrl } from "@/services/api";

import {
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  Play,
  TrendingUp,
  Users,
} from "lucide-react";

/* =========================================================
   API CONFIG
========================================================= */

const API_URL = getApiUrl("/api/alumni-reviews/");

/* =========================================================
   HELPERS
========================================================= */

// Handles both:
// 1. DRF pagination: { results: [...] }
// 2. Normal array response: [...]
function normalizeResponse(data) {
  if (Array.isArray(data)) {
    return data;
  }

  if (Array.isArray(data?.results)) {
    return data.results;
  }

  return [];
}

// Convert Django media path into complete URL
function getImageUrl(photoUrl) {
  if (!photoUrl) {
    return "/images/alumni/review_img.jpg";
  }

  if (photoUrl.startsWith("http://") || photoUrl.startsWith("https://")) {
    return photoUrl;
  }

  if (photoUrl.startsWith("/")) {
    return `${API_BASE_URL}${photoUrl}`;
  }

  return `${API_BASE_URL}/${photoUrl}`;
}

// Extract YouTube video ID from different YouTube URL formats
function getYouTubeId(url) {
  if (!url) {
    return "";
  }

  try {
    const parsedUrl = new URL(url);

    // https://www.youtube.com/watch?v=VIDEO_ID
    if (parsedUrl.searchParams.get("v")) {
      return parsedUrl.searchParams.get("v");
    }

    // https://youtu.be/VIDEO_ID
    if (parsedUrl.hostname.includes("youtu.be")) {
      return parsedUrl.pathname.replace("/", "");
    }

    // https://www.youtube.com/embed/VIDEO_ID
    if (parsedUrl.pathname.includes("/embed/")) {
      return parsedUrl.pathname.split("/embed/")[1];
    }

    return "";
  } catch {
    return "";
  }
}

// Extract Linkedin ID

function getLinkedInId(url) {
  if (!url) return "";

  try {
    const parsedUrl = new URL(url);
    const parts = parsedUrl.pathname.split("/").filter(Boolean);

    return parts[parts.length - 1] || "";
  } catch {
    return "";
  }
}

/* =========================================================
   MAIN PAGE
========================================================= */

export default function AlumniPage() {
  const [reviews, setReviews] = useState({
    linkedin: [],
    google: [],
    youtube: [],
    course: [],
    community: [],
    words: [],
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [expandedSections, setExpandedSections] = useState({
  youtube: false,
  linkedin: false,
  google: false,
  course: false,
  community: false,
  words: false,
});

const toggleSection = (type) => {
  setExpandedSections((prev) => ({
    ...prev,
    [type]: !prev[type],
  }));
};

const getVisibleReviews = (type) => {
  const sectionReviews = reviews[type] || [];

  if (expandedSections[type]) {
    return sectionReviews;
  }

  return sectionReviews.slice(0, 2);
};

  /* =========================================================
     FETCH REVIEWS
  ========================================================= */

  useEffect(() => {
    let isMounted = true;

    async function fetchReviews() {
      try {
        setLoading(true);
        setError("");

        const types = [
          "linkedin",
          "google",
          "youtube",
          "course",
          "community",
          "words",
        ];

        const responses = await Promise.all(
          types.map(async (type) => {
            const response = await fetch(
              `${API_URL}?content_type=${type}`,
              {
                method: "GET",
                headers: {
                  Accept: "application/json",
                },
                cache: "no-store",
              }
            );

            if (!response.ok) {
              throw new Error(
                `Failed to fetch ${type} reviews`
              );
            }

            const data = await response.json();

            return normalizeResponse(data);
          })
        );

        if (!isMounted) {
          return;
        }

        setReviews({
          linkedin: responses[0],
          google: responses[1],
          youtube: responses[2],
          course: responses[3],
          community: responses[4],
          words: responses[5],
        });
      } catch (err) {
        console.error(
          "Error fetching alumni reviews:",
          err
        );

        if (isMounted) {
          setError(
            "Unable to load reviews right now. Please try again later."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchReviews();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <main className="w-full bg-white text-[#374151]">

      {/* =====================================================
          HERO SECTION
      ===================================================== */}

      <section className="bg-white px-6 py-16 md:px-10 md:py-20 lg:px-20">
        <div className="mx-auto max-w-7xl">

          <div className="grid items-center gap-14 lg:grid-cols-2">

            {/* LEFT CONTENT */}

            <div>

              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#e5e7eb] bg-[#f8fafc] px-4 py-2 text-sm font-medium text-[#2563eb]">
                <GraduationCap size={17} />
                Mind2i Alumni
              </div>

              <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-[#0f172a] md:text-5xl lg:text-6xl">
                Real Careers.
                <br />

                <span className="text-[#2563eb]">
                  Real Transformation.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-7 text-[#6b7280] md:text-lg">
                Hear directly from learners who transformed their skills,
                built practical experience, and moved forward in their
                careers with Mind2i.
              </p>

              {/* BUTTONS */}

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">

                <Link
                href="/"
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#2563eb] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700">

                  Explore Programs

                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />

                </Link>

                <button
                type="button"
                onClick={() => {
                  document.getElementById("youtube-reviews")?.scrollIntoView({
                    behaviour: "smooth",
                    block: "start",
                  });
                }}
                
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#e5e7eb] bg-white px-6 py-3.5 text-sm font-semibold text-[#0f172a] transition hover:border-[#2563eb] hover:text-[#2563eb]">

                  <Play size={17} />

                  Watch Alumni Stories

                </button>

              </div>

              {/* TRUST LINE */}

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#6b7280]">

                <div className="flex items-center gap-2">

                  <CheckCircle2
                    size={17}
                    className="text-[#15803d]"
                  />

                  Industry-focused learning

                </div>

                <div className="flex items-center gap-2">

                  <CheckCircle2
                    size={17}
                    className="text-[#15803d]"
                  />

                  Practical projects

                </div>

              </div>

            </div>

            {/* RIGHT QUOTE CARD */}

            <div className="lg:pl-10">

              <div className="rounded-2xl border border-[#e5e7eb] bg-[#f8fafc] p-7 md:p-9">

                <div className="text-5xl font-bold leading-none text-[#2563eb]">
                  "
                </div>

                <p className="mt-4 text-xl font-medium leading-8 text-[#0f172a]">
                  Your future is not defined by where you start,
                  but by how boldly you choose to learn, grow,
                  and build what comes next.
                </p>

                <div className="my-7 h-px bg-[#e5e7eb]" />

                <div className="flex items-center gap-4">

                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#0f172a] text-lg font-bold text-white">
                    M
                  </div>

                  <div>

                    <p className="font-semibold text-[#0f172a]">
                      Mind2i
                    </p>

                    <p className="text-sm text-[#6b7280]">
                      Learn • Grow • Build
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          SUCCESS METRICS
      ===================================================== */}

      <section className="border-y border-[#e5e7eb] bg-[#f8fafc] px-6 py-10 md:px-10 lg:px-20">

        <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4">

          <Metric
            icon={<Users size={21} />}
            number="2,500+"
            label="Alumni Community"
          />

          <Metric
            icon={<TrendingUp size={21} />}
            number="85%+"
            label="Career Growth"
          />

          <Metric
            icon={<GraduationCap size={21} />}
            number="4.8/5"
            label="Learner Satisfaction"
          />

          <Metric
            icon={<CheckCircle2 size={21} />}
            number="100+"
            label="Hands-on Projects"
          />

        </div>

      </section>


      {/* =====================================================
          API STATUS
      ===================================================== */}

      {loading && (
        <div className="px-6 py-6 text-center text-sm text-[#6b7280]">
          Loading alumni reviews...
        </div>
      )}

      {error && (
        <div className="mx-auto max-w-7xl px-6 py-4 md:px-10 lg:px-20">
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        </div>
      )}

      <section id="youtube-reviews" 
      className="bg-white px-6 py-16 md:px-10 lg:px-20">


      {/* =====================================================
          YOUTUBE REVIEWS
      ===================================================== */}

      

        <div className="mx-auto max-w-7xl">

          <SectionHeading
            eyebrow="Video Stories"
            title="YouTube Alumni Reviews"
            description="Hear directly from our learners about their Mind2i experience."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {getVisibleReviews("youtube").map((review) => {

              const videoId = getYouTubeId(
                review.youtube_url
              );

              if (!videoId) {
                return null;
              }

              return (
                <YouTubeReview
                  key={review.id}
                  videoId={videoId}
                  title={review.name}
                  description={
                    review.designation ||
                    "Mind2i Alumni Experience"
                  }
                />
              );
            })}

          </div>

          {!loading &&
            reviews.youtube.length === 0 && (
              <EmptyReviews />
            )}

          {reviews.youtube.length > 2 && (
  <ViewMoreButton
    expanded={expandedSections.youtube}
    onClick={() => toggleSection("youtube")}
  />
)}

        </div>

      </section>


      {/* =====================================================
          LINKEDIN REVIEWS
      ===================================================== */}

<section className="bg-white px-6 py-16 md:px-10 lg:px-20">
  <div className="mx-auto max-w-7xl">

    <SectionHeading
      eyebrow="Professional Feedback"
      title="LinkedIn Reviews"
      description="See what our learners have shared about their Mind2i journey."
    />

    <div className="mt-10 grid gap-20 md:grid-cols-2 lg:grid-cols-2">
      {getVisibleReviews("linkedin").map((review, index) => (
        <div
          key={review.id}
          className={
            expandedSections.linkedin && index >= 2
              ? "review-expand"
              : ""
          }
          style={
            expandedSections.linkedin && index >= 2
              ? {
                  animationDelay: `${(index - 2) * 100}ms`,
                }
              : undefined
          }
        >
          <LinkedinReview
            name={review.name}
            designation={review.designation}
            linkedin_url={review.linkedin_url}
            time=""
            company={review.company_name}
            image={getImageUrl(review.photo_url)}
            text={review.review}
          />
        </div>
      ))}
    </div>

    {!loading && reviews.linkedin.length === 0 && (
      <EmptyReviews />
    )}

    {reviews.linkedin.length > 2 && (
      <ViewMoreButton
        expanded={expandedSections.linkedin}
        onClick={() => toggleSection("linkedin")}
      />
    )}

  </div>
</section>
      {/* =====================================================
          GOOGLE REVIEWS
      ===================================================== */}

      <section className="bg-[#f8fafc] px-6 py-16 md:px-10 lg:px-20">

        <div className="mx-auto max-w-7xl">

          <SectionHeading
            eyebrow="Learner Feedback"
            title="Google Reviews"
            description="Real feedback from learners who experienced Mind2i programs."
          />

          <div className="mt-10 grid gap-20 md:grid-cols-2 lg:grid-cols-2">

            {getVisibleReviews("google").map((review) => (
              <GoogleReview
                key={review.id}
                name={review.name}
                reviews={
                  review.rating
                    ? `${review.rating}/5`
                    : ""
                }
                time=""
                image={getImageUrl(review.photo_url)}
                text={review.review}
                rating={review.rating}
              />
            ))}

          </div>

          {!loading &&
            reviews.google.length === 0 && (
              <EmptyReviews />
            )}

          {reviews.google.length > 2 && (
  <ViewMoreButton
    expanded={expandedSections.google}
    onClick={() => toggleSection("google")}
  />
)}

        </div>

      </section>


      {/* =====================================================
          COURSE REVIEWS
      ===================================================== */}

      <section className="bg-white px-6 py-16 md:px-10 lg:px-20">

        <div className="mx-auto max-w-7xl">

          <SectionHeading
            eyebrow="Program Feedback"
            title="Course Reviews"
            description="Feedback from learners across our different programs."
          />

          <div className="mt-10 grid gap-20 md:grid-cols-2 lg:grid-cols-2">

            {getVisibleReviews("course").map((review) => (
              <CourseReview
                key={review.id}
                name={review.name}
                course={review.course}
                image={getImageUrl(review.photo_url)}
                text={review.review}
                rating={review.rating}
              />
            ))}

          </div>

          {!loading &&
            reviews.course.length === 0 && (
              <EmptyReviews />
            )}

          {reviews.course.length > 2 && (
  <ViewMoreButton
    expanded={expandedSections.course}
    onClick={() => toggleSection("course")}
  />
)}

        </div>

      </section>


      {/* =====================================================
          COMMUNITY REVIEWS
      ===================================================== */}

      <section className="bg-[#f8fafc] px-6 py-16 md:px-10 lg:px-20">

        <div className="mx-auto max-w-7xl">

          <SectionHeading
            eyebrow="Community Experience"
            title="Community Reviews"
            description="Stories and experiences shared by our learner community."
          />

          <div className="mt-10 grid gap-20 md:grid-cols-2 lg:grid-cols-2">

            {getVisibleReviews("community").map((review) => (
              <CommunityReview
                key={review.id}
                name={review.name}
                role={review.designation}
                image={getImageUrl(review.photo_url)}
                text={review.review}
                rating={review.rating}
              />
            ))}

          </div>

          {!loading &&
            reviews.community.length === 0 && (
              <EmptyReviews />
            )}

          {reviews.community.length > 2 && (
  <ViewMoreButton
    expanded={expandedSections.community}
    onClick={() => toggleSection("community")}
  />
)}

        </div>

      </section>


      {/* =====================================================
          EXPERIENCES THAT MATTER
      ===================================================== */}

      <section className="bg-[#f8fafc] px-6 py-16 md:px-10 lg:px-20">

        <div className="mx-auto max-w-7xl">

          <SectionHeading
            eyebrow="Words From Our Alumni"
            title="Experiences That Matter"
            description="Real experiences from learners who have grown their skills and careers with Mind2i."
            align="left"
          />

          <div className="mt-10 grid gap-20 md:grid-cols-2 lg:grid-cols-2">

            {getVisibleReviews("words").map((review) => (
              <AlumniExperience
                key={review.id}
                name={review.name}
                role={review.designation}
                image={getImageUrl(review.photo_url)}
                text={review.review}
                rating={review.rating}
              />
            ))}

          </div>

          {!loading &&
            reviews.words.length === 0 && (
              <EmptyReviews />
            )}

            {reviews.words.length > 2 && (
  <ViewMoreButton
    expanded={expandedSections.words}
    onClick={() => toggleSection("words")}
  />
)}

        </div>

      </section>


      {/* =====================================================
          FINAL CTA
      ===================================================== */}

      <section className="bg-white px-6 py-16 md:px-10 lg:px-20">

        <div className="mx-auto max-w-7xl">

          <div className="rounded-2xl border border-[#e5e7eb] bg-[#0f172a] px-7 py-10 md:px-12 md:py-14">

            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

              <div className="max-w-2xl">

                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-400">
                  Your Story Starts Here
                </p>

                <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">
                  Ready to become our next success story?
                </h2>

                <p className="mt-4 text-sm leading-7 text-slate-300 md:text-base">
                  Learn practical skills, build real projects, and take
                  the next step in your career with Mind2i.
                </p>

              </div>

              <Link
              href="/"
              className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#2563eb] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700">
              

                Explore Programs

                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />

              </Link>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}


/* =========================================================
   SECTION HEADING
========================================================= */

function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}) {
  const alignment =
    align === "left"
      ? "text-left"
      : "text-center";

  const descriptionWidth =
    align === "left"
      ? "max-w-2xl"
      : "mx-auto max-w-2xl";

  return (
    <div className={alignment}>

      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563eb]">
        {eyebrow}
      </p>

      <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0f172a] md:text-4xl">
        {title}
      </h2>

      <p
        className={`mt-3 text-sm leading-6 text-[#6b7280] ${descriptionWidth}`}
      >
        {description}
      </p>

    </div>
  );
}


/* =========================================================
   VIEW MORE BUTTON
========================================================= */

function ViewMoreButton({ expanded, onClick}) {
  return (
    <div className="mt-8 flex justify-center">

      <button
        type="button"
        onClick={onClick}
        className="rounded-lg border border-[#2563eb] px-5 py-2.5 text-sm font-semibold text-[#2563eb] transition hover:bg-[#2563eb] hover:text-white">
      
        {expanded ? "View Less" : "View More"}
      
      </button>

    </div>
  );
}


/* =========================================================
   EMPTY REVIEWS
========================================================= */

function EmptyReviews() {
  return (
    <div className="mt-8 rounded-xl border border-dashed border-[#e5e7eb] bg-white px-6 py-10 text-center">

      <p className="text-sm text-[#6b7280]">
        No reviews available yet.
      </p>

    </div>
  );
}


/* =========================================================
   METRIC
========================================================= */

function Metric({
  icon,
  number,
  label,
}) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-[#e5e7eb] bg-white p-5">

      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#2563eb]">
        {icon}
      </div>

      <div>

        <div className="text-xl font-bold text-[#0f172a]">
          {number}
        </div>

        <div className="mt-0.5 text-xs text-[#6b7280]">
          {label}
        </div>

      </div>

    </div>
  );
}


/* =========================================================
   LINKEDIN REVIEW
========================================================= */

function LinkedinReview({
  name,
  designation,
  linkedin_url,
  time,
  company,
  image,
  text,
}) {
  return (
    <article className="rounded-xl border border-[#e5e7eb] bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">

      <div className="flex items-start justify-between gap-4">

        <div className="flex items-center gap-3">

          <img
            src={image}
            alt={name}
            className="h-20 w-20 rounded-full object-cover"
          />

          <div>

            <h3 className="text-sm font-semibold text-[#0f172a]">
              {name}
            </h3>

            <p className="mt-0.5 text-xs text-[#6b7280]">
              {designation}
            </p>

{linkedin_url && (
  <a
    href={linkedin_url}
    target="_blank"
    rel="noopener noreferrer"
    className="mt-0.5 text-xs text-[#6b7280] hover:text-[#2563eb] hover:underline"
  >
    {linkedin_url
      .split("/")
      .filter(Boolean)
      .pop()}
  </a>
)}

            {company && (
              <p className="mt-1 text-[11px] text-[#9ca3af]">
                {company}
              </p>
            )}

            {time && (
              <p className="mt-1 text-[11px] text-[#9ca3af]">
                {time}
              </p>
            )}

          </div>

        </div>

        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-blue-50 text-xs font-bold text-[#2563eb]">
          in
        </div>

      </div>

      <div className="my-5 h-px bg-[#e5e7eb]" />

      <p className="text-sm leading-6 text-[#374151]">
        {text}
      </p>

    </article>
  );
}


/* =========================================================
   GOOGLE REVIEW
========================================================= */

function GoogleReview({
  name,
  reviews,
  time,
  image,
  rating,
  text,
}) {
  return (
    <article className="overflow-hidden rounded-3xl bg-[#202124] text-white shadow-lg">

      <div className="h-2 bg-gradient-to-r from-red-500 via-yellow-400 via-blue-500 to-green-500" />

      <div className="p-6">

        <div className="flex items-center gap-3">

          <img
            src={image}
            alt={name}
            className="h-20 w-20 rounded-full object-cover"
          />

          <div>

            <h3 className="text-sm font-bold">
              {name}
            </h3>

            {reviews && (
              <p className="text-xs text-gray-400">
                {reviews}
              </p>
            )}

            <div className="mt-1 flex gap-0.5 text-sm text-[#f59e0b]">

              {[1, 2, 3, 4, 5].map((star) => (
                <span key={star}>
                  {star <= Number(rating || 0)
                    ? "★"
                    : "☆"}
                </span>
              ))}

            </div>

          </div>

        </div>

        <p className="mt-5 text-sm leading-6 text-gray-200">
          {text}
        </p>

      </div>

    </article>
  );
}


/* =========================================================
   COURSE REVIEW
========================================================= */

function CourseReview({
  name,
  course,
  image,
  text,
  rating,
}) {
  return (
    <article className="rounded-xl border border-[#e5e7eb] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">

      <div className="flex items-center gap-3">

        <img
          src={image}
          alt={name}
          className="h-20 w-20 rounded-full object-cover"
        />

        <div>

          <h3 className="text-sm font-semibold text-[#0f172a]">
            {name}
          </h3>

          {course && (
            <p className="mt-0.5 text-xs font-medium text-[#2563eb]">
              {course}
            </p>
          )}

        </div>

      </div>

      {rating !== null &&
        rating !== undefined && (
          <div className="mt-5 flex gap-0.5 text-sm text-[#f59e0b]">

            {[1, 2, 3, 4, 5].map((star) => (
              <span key={star}>
                {star <= Number(rating)
                  ? "★"
                  : "☆"}
              </span>
            ))}

          </div>
        )}

      <p className="mt-4 text-sm leading-7 text-[#6b7280]">
        {text}
      </p>

    </article>
  );
}


/* =========================================================
   COMMUNITY REVIEW
========================================================= */

function CommunityReview({
  name,
  role,
  image,
  text,
  rating,
}) {
  return (
    <article className="rounded-xl border border-[#e5e7eb] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">

      <div className="flex items-center gap-3">

        <img
          src={image}
          alt={name}
          className="h-20 w-20 rounded-full object-cover"
        />

        <div>

          <h3 className="text-sm font-semibold text-[#0f172a]">
            {name}
          </h3>

          {role && (
            <p className="mt-0.5 text-xs text-[#6b7280]">
              {role}
            </p>
          )}

        </div>

      </div>

      {rating !== null &&
        rating !== undefined && (
          <div className="mt-5 flex gap-0.5 text-sm text-[#f59e0b]">

            {[1, 2, 3, 4, 5].map((star) => (
              <span key={star}>
                {star <= Number(rating)
                  ? "★"
                  : "☆"}
              </span>
            ))}

          </div>
        )}

      <p className="mt-4 text-sm leading-7 text-[#6b7280]">
        {text}
      </p>

    </article>
  );
}


/* =========================================================
   YOUTUBE REVIEW
========================================================= */

function YouTubeReview({
  videoId,
  title,
  description,
}) {
  const isPlaceholder =
    !videoId ||
    videoId.startsWith("YOUR_");

  return (
    <article className="overflow-hidden rounded-xl border border-[#e5e7eb] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg">

      <div className="aspect-video bg-[#f8fafc]">

        {isPlaceholder ? (

          <div className="flex h-full items-center justify-center">

            <div className="text-center">

              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
                <Play size={20} />
              </div>

              <p className="mt-3 text-xs text-[#6b7280]">
                Add YouTube video here
              </p>

            </div>

          </div>

        ) : (

          <iframe
            className="h-full w-full"
            src={`https://www.youtube.com/embed/${videoId}`}
            title={title || "Mind2i Alumni Review"}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />

        )}

      </div>

      {/* <div className="p-5">

        <h3 className="text-sm font-semibold text-[#0f172a]">
          {title || "Mind2i Alumni Review"}
        </h3>

        <p className="mt-1 text-xs text-[#6b7280]">
          {description || "Real learner experience"}
        </p>

      </div> */}

    </article>
  );
}


/* =========================================================
   ALUMNI EXPERIENCE
========================================================= */

function AlumniExperience({
  name,
  role,
  image,
  text,
  rating,
}) {
  return (
    <article className="rounded-xl border border-[#e5e7eb] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">

      <div className="flex items-center gap-3">

        <img
          src={image}
          alt={name}
          className="h-20 w-20 rounded-full object-cover"
        />

        <div>

          <h3 className="text-sm font-semibold text-[#0f172a]">
            {name}
          </h3>

          {role && (
            <p className="mt-0.5 text-xs text-[#6b7280]">
              {role}
            </p>
          )}

        </div>

      </div>

      {rating !== null &&
        rating !== undefined && (
          <div className="mt-5 flex gap-0.5 text-sm text-[#f59e0b]">

            {[1, 2, 3, 4, 5].map((star) => (
              <span key={star}>
                {star <= Number(rating)
                  ? "★"
                  : "☆"}
              </span>
            ))}

          </div>
        )}

      <p className="mt-4 text-sm leading-7 text-[#6b7280]">
        {text}
      </p>

    </article>
  );
}

<style jsx>{`
      @keyframes reviewExpand {
        from {
          opacity: 0;
          transform: translateY(20px) scale(0.98);
        }

        to {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
      }

      .review-expand {
        animation: reviewExpand 0.5s ease-out both;
      }
    `}</style>

