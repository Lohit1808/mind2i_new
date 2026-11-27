"use client";

import { useEffect, useRef, useState } from "react";

const videos = [
  {
    id: 1,
    title: "Mind2i Student Success Story",
    videoId: "Z3gobF8Zu_4",
  },
  {
    id: 2,
    title: "Mind2i Student Experience",
    videoId: "7IR5C4wlvqI",
  },
  {
    id: 3,
    title: "Mind2i Student Testimonial",
    videoId: "GcTv9cZ5zds",
  },
  {
    id: 4,
    title: "Student Journey at Mind2i",
    videoId: "3LL6BGRd1qI",
  },
  {
    id: 5,
    title: "Mind2i Career Success Story",
    videoId: "yVp3PNtFV44",
  },
];

export default function Testimonials() {
  const [visibleSlides, setVisibleSlides] = useState(3);
  const [currentIndex, setCurrentIndex] = useState(3);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  const trackRef = useRef(null);

  /*
   * Create cloned slides for infinite looping.
   *
   * Example with 3 visible:
   *
   * [4,5,1,2,3,4,5,1,2,3]
   *      ↑
   *   starting point
   */
  const clonedVideos = [
    ...videos.slice(-visibleSlides),
    ...videos,
    ...videos.slice(0, visibleSlides),
  ];

  /*
   * Responsive number of visible slides
   */
  useEffect(() => {
    const updateVisibleSlides = () => {
      if (window.innerWidth < 768) {
        setVisibleSlides(1);
      } else if (window.innerWidth < 1024) {
        setVisibleSlides(2);
      } else {
        setVisibleSlides(3);
      }
    };

    updateVisibleSlides();

    window.addEventListener("resize", updateVisibleSlides);

    return () => {
      window.removeEventListener("resize", updateVisibleSlides);
    };
  }, []);

  /*
   * Reset position whenever screen size changes
   */
  useEffect(() => {
    setCurrentIndex(visibleSlides);
    setIsTransitioning(false);

    const timer = setTimeout(() => {
      setIsTransitioning(true);
    }, 50);

    return () => clearTimeout(timer);
  }, [visibleSlides]);

  /*
   * Move to next slide
   */
  const nextSlide = () => {
    if (!isTransitioning) return;

    setCurrentIndex((prev) => prev + 1);
  };

  /*
   * Move to previous slide
   */
  const prevSlide = () => {
    if (!isTransitioning) return;

    setCurrentIndex((prev) => prev - 1);
  };

  /*
   * Infinite loop reset
   */
  const handleTransitionEnd = () => {
    /*
     * Reached the cloned slides at the end
     */
    if (currentIndex >= videos.length + visibleSlides) {
      setIsTransitioning(false);

      setCurrentIndex(visibleSlides);

      setTimeout(() => {
        setIsTransitioning(true);
      }, 50);
    }

    /*
     * Reached the cloned slides at the beginning
     */
    if (currentIndex < visibleSlides) {
      setIsTransitioning(false);

      setCurrentIndex(videos.length + currentIndex);

      setTimeout(() => {
        setIsTransitioning(true);
      }, 50);
    }
  };

  /*
   * Auto slide every 5 seconds
   */
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused, isTransitioning]);

  /*
   * Current real video for dots
   */
  const realIndex =
    (currentIndex - visibleSlides + videos.length) % videos.length;

  /*
   * Calculate transform
   */
  const translatePercentage =
    (currentIndex * 100) / visibleSlides;

  return (
    <section className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">

        {/* ================= HEADING ================= */}
        <div className="mb-12 text-center md:mb-14">
          <span className="font-semibold uppercase tracking-[0.2em] text-teal-600">
            Student Stories
          </span>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl md:text-5xl">
            What Our Students Say
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-gray-600 sm:text-lg">
            Hear directly from our students about their learning experience,
            career journey, and success with Mind2i.
          </p>
        </div>

        {/* ================= CAROUSEL ================= */}
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >

          {/* Left Arrow */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous video"
            className="
              absolute left-0 top-1/2 z-30
              flex h-10 w-10
              -translate-x-1/2 -translate-y-1/2
              items-center justify-center
              rounded-full
              bg-white
              text-slate-800
              shadow-lg
              ring-1 ring-gray-200
              transition-all duration-300
              hover:scale-110
              hover:bg-teal-600
              hover:text-white
              md:h-12 md:w-12
            "
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 md:h-6 md:w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          {/* Viewport */}
          <div className="overflow-hidden px-1 py-2">

            {/* Track */}
            <div
              ref={trackRef}
              className={`flex ${
                isTransitioning
                  ? "transition-transform duration-700 ease-in-out"
                  : ""
              }`}
              style={{
                transform: `translateX(-${translatePercentage}%)`,
              }}
              onTransitionEnd={handleTransitionEnd}
            >
              {clonedVideos.map((video, index) => (
                <div
                  key={`${video.id}-${index}`}
                  className="w-full flex-shrink-0 px-2 md:w-1/2 lg:w-1/3"
                >
                  <div
                    className="
                      h-full
                      overflow-hidden
                      rounded-2xl
                      bg-slate-50
                      shadow-md
                      ring-1 ring-gray-100
                      transition-all duration-300
                      hover:-translate-y-1
                      hover:shadow-xl
                    "
                  >

                    {/* YouTube Video */}
                    <div className="relative aspect-video w-full overflow-hidden bg-black">
                      <iframe
                        className="absolute inset-0 h-full w-full"
                        src={`https://www.youtube.com/embed/${video.videoId}`}
                        title={video.title}
                        loading="lazy"
                        allow="
                          accelerometer;
                          autoplay;
                          clipboard-write;
                          encrypted-media;
                          gyroscope;
                          picture-in-picture;
                          web-share
                        "
                        allowFullScreen
                      />
                    </div>

                    {/* Video Details */}
                    <div className="p-5">
                      <h3 className="text-lg font-bold leading-6 text-slate-900">
                        {video.title}
                      </h3>

                      <p className="mt-2 text-sm text-gray-500">
                        Mind2i Student Experience
                      </p>
                    </div>

                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next video"
            className="
              absolute right-0 top-1/2 z-30
              flex h-10 w-10
              translate-x-1/2 -translate-y-1/2
              items-center justify-center
              rounded-full
              bg-white
              text-slate-800
              shadow-lg
              ring-1 ring-gray-200
              transition-all duration-300
              hover:scale-110
              hover:bg-teal-600
              hover:text-white
              md:h-12 md:w-12
            "
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 md:h-6 md:w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>

        {/* ================= DOTS ================= */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {videos.map((video, index) => (
            <button
              key={video.id}
              type="button"
              onClick={() => {
                setIsTransitioning(true);
                setCurrentIndex(index + visibleSlides);
              }}
              aria-label={`Go to video ${index + 1}`}
              className={`
                h-2.5 rounded-full transition-all duration-300
                ${
                  realIndex === index
                    ? "w-8 bg-teal-600"
                    : "w-2.5 bg-gray-300 hover:bg-gray-400"
                }
              `}
            />
          ))}
        </div>

      </div>
    </section>
  );
}