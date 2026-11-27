"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  getNewsletterArticles,
  getFeaturedNewsletter,
  getNewsletterCategories,
  subscribeToNewsletter,
} from "../../services/newsletter";

const fallbackImage = "/images/courses/ai.jpg";
const PAGE_SIZE = 9;

function formatDate(date) {
  if (!date) return "Recently published";

  return new Date(date).toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
  });
}

export default function NewsletterPage() {
  const [articles, setArticles] = useState([]);
  const [featured, setFeatured] = useState(null);
  const [categories, setCategories] = useState([]);

  const [selectedCategory, setSelectedCategory] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalArticles, setTotalArticles] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [email, setEmail] = useState("");
  const [subscriptionMessage, setSubscriptionMessage] = useState("");
  const [subscribing, setSubscribing] = useState(false);

  // Load featured article and categories
  useEffect(() => {
    getFeaturedNewsletter()
      .then((response) => {
        setFeatured(response.data?.[0] || null);
      })
      .catch((err) => console.error("Featured article error:", err));

    getNewsletterCategories()
      .then((response) => {
        setCategories(response.data || []);
      })
      .catch((err) => console.error("Category error:", err));
  }, []);

  // Load articles whenever search, category or page changes
  useEffect(() => {
    let active = true;

    async function loadArticles() {
      setLoading(true);
      setError("");

      try {
        const params = {
          page: currentPage,
          page_size: PAGE_SIZE,
        };

        if (selectedCategory) {
          params.category = selectedCategory;
        }

        if (searchQuery.trim()) {
          params.search = searchQuery.trim();
        }

        const response = await getNewsletterArticles(params);
        const data = response.data;

        if (active) {
          setArticles(data.results || []);
          setTotalArticles(data.count || 0);
          setTotalPages(
            Math.max(1, Math.ceil((data.count || 0) / PAGE_SIZE))
          );
        }
      } catch (err) {
        if (active) {
          setError("Unable to load newsletters. Please try again.");
          console.error("Newsletter articles error:", err);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadArticles();

    return () => {
      active = false;
    };
  }, [selectedCategory, searchQuery, currentPage]);

  // Search submission
  function handleSearch(event) {
    event.preventDefault();
    setCurrentPage(1);
    setSearchQuery(searchInput.trim());
  }

  // Clear search and filters
  function clearFilters() {
    setSearchInput("");
    setSearchQuery("");
    setSelectedCategory("");
    setCurrentPage(1);
  }

  // Category selection
  function handleCategoryChange(category) {
    setSelectedCategory(category);
    setCurrentPage(1);
  }

  // Newsletter subscription
  async function handleSubscribe(event) {
    event.preventDefault();
    setSubscriptionMessage("");

    if (!email.trim()) {
      setSubscriptionMessage("Please enter your email address.");
      return;
    }

    setSubscribing(true);

    try {
      const response = await subscribeToNewsletter(email.trim());
      setSubscriptionMessage(response.data.message);
      setEmail("");
    } catch (err) {
      setSubscriptionMessage(
        err.response?.data?.email?.[0] ||
        err.response?.data?.message ||
        "Subscription failed. Please try again."
      );
    } finally {
      setSubscribing(false);
    }
  }

  return (
    <div className="bg-slate-50 min-h-screen">

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-r from-teal-600 to-cyan-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-24 text-center">

          <span className="inline-block bg-white/15 border border-white/20 rounded-full px-5 py-2 text-sm font-semibold mb-7">
            THE MIND2I MONTHLY
          </span>

          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
            Ideas. Innovation. Insights.
          </h1>

          <p className="text-lg md:text-xl text-teal-50 max-w-3xl mx-auto leading-8">
            Stay ahead of the curve with the latest technology trends,
            artificial intelligence breakthroughs, career advice and
            industry insights from Mind2i.
          </p>

          <a
            href="#latest"
            className="inline-flex mt-9 bg-white text-teal-700 font-semibold px-8 py-4 rounded-lg hover:bg-teal-50 transition shadow-lg"
          >
            Explore Latest Issues →
          </a>

          <p className="mt-6 text-sm text-teal-100">
            Knowledge worth sharing. Insights worth reading.
          </p>
        </div>
      </section>

      {/* FEATURED ARTICLE */}
      {featured && (
        <section className="max-w-7xl mx-auto px-6 pt-16">

          <div className="flex items-center gap-3 mb-8">
            <span className="w-1.5 h-9 bg-teal-600 rounded-full" />

            <div>
              <p className="text-sm text-teal-600 font-semibold uppercase tracking-wider">
                Editor's Choice
              </p>

              <h2 className="text-3xl font-bold text-slate-900">
                Featured Issue
              </h2>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-md overflow-hidden grid lg:grid-cols-2">

            <div className="relative min-h-[280px] lg:min-h-[420px]">
              <img
                src={featured.cover_image || fallbackImage}
                alt={featured.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>

            <div className="p-8 md:p-12 flex flex-col justify-center">

              <span className="bg-teal-100 text-teal-700 text-sm font-semibold px-4 py-2 rounded-full w-fit mb-6">
                {featured.category?.name || "Mind2i"}
              </span>

              <p className="text-sm text-gray-500 mb-4">
                {formatDate(featured.published_at)} · {featured.read_time}
              </p>

              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight mb-5">
                {featured.title}
              </h2>

              <p className="text-gray-600 leading-8 mb-7">
                {featured.summary}
              </p>

              <Link
                href={`/newsletter/${featured.slug}`}
                className="text-teal-600 font-bold hover:text-teal-700 transition"
              >
                Read Full Article →
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* LATEST ARTICLES */}
      <section id="latest" className="max-w-7xl mx-auto px-6 py-20">

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-10">

          <div>
            <p className="text-sm text-teal-600 font-semibold uppercase tracking-wider mb-2">
              Stay Informed
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              Latest Newsletters
            </h2>

            <p className="text-gray-500 mt-3">
              Fresh perspectives and valuable insights from Mind2i.
            </p>
          </div>

          <span className="text-gray-500 text-sm">
            Discover our latest publications
          </span>
        </div>

        {/* SEARCH BAR */}
        <form
          onSubmit={handleSearch}
          className="max-w-2xl mb-8"
        >
          <div className="flex flex-col sm:flex-row gap-3">

            <input
              type="search"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Search articles, topics and insights..."
              aria-label="Search newsletters"
              className="flex-1 min-w-0 px-5 py-4 bg-white border border-gray-200 rounded-lg text-slate-800 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
            />

            <button
              type="submit"
              className="bg-teal-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-teal-700 transition"
            >
              Search
            </button>

          </div>

          {searchQuery && (
            <div className="flex flex-wrap items-center gap-3 mt-4">

              <p className="text-sm text-gray-600">
                Search results for:
                <strong className="text-slate-900 ml-1">
                  {searchQuery}
                </strong>
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="text-sm text-teal-600 font-semibold hover:text-teal-800 underline"
              >
                Clear Search
              </button>

            </div>
          )}
        </form>

        {/* CATEGORY FILTERS */}
        <div className="flex flex-wrap gap-3 mb-10">

          <button
            type="button"
            onClick={() => handleCategoryChange("")}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold transition ${
              !selectedCategory
                ? "bg-teal-600 text-white"
                : "bg-white text-gray-600 border border-gray-200 hover:border-teal-500 hover:text-teal-600"
            }`}
          >
            All Issues
          </button>

          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => handleCategoryChange(category.slug)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition ${
                selectedCategory === category.slug
                  ? "bg-teal-600 text-white"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-teal-500 hover:text-teal-600"
              }`}
            >
              {category.name}
            </button>
          ))}

        </div>

        {/* RESULT COUNT */}
        {!loading && !error && (
          <p className="text-sm text-gray-500 mb-6">
            Showing {articles.length} of {totalArticles} newsletters
          </p>
        )}

        {/* ARTICLES */}
        {loading ? (

          <div className="text-center py-16 text-gray-500">
            Loading newsletters...
          </div>

        ) : error ? (

          <div className="text-center py-16 text-red-600">
            {error}
            <button
              type="button"
              onClick={() => setCurrentPage((page) => page)}
              className="block mx-auto mt-4 text-teal-600 underline"
            >
              Please refresh the page to try again.
            </button>
          </div>

        ) : articles.length === 0 ? (

          <div className="text-center py-16 bg-white rounded-2xl">

            <h3 className="text-xl font-semibold text-slate-800">
              {searchQuery
                ? "No matching newsletters found"
                : "No newsletters published yet"}
            </h3>

            <p className="text-gray-500 mt-2">
              {searchQuery
                ? "Try another search term or clear your filters."
                : "Please check back soon for new insights."}
            </p>

            {(searchQuery || selectedCategory) && (
              <button
                type="button"
                onClick={clearFilters}
                className="mt-6 bg-teal-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-teal-700"
              >
                Show All Newsletters
              </button>
            )}

          </div>

        ) : (

          <>
            {/* NEWSLETTER CARDS */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

              {articles.map((article) => (
                <article
                  key={article.id}
                  className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300 group"
                >

                  <div className="relative h-60 overflow-hidden">
                    <img
                      src={article.cover_image || fallbackImage}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                  </div>

                  <div className="p-7">

                    <span className="inline-block bg-teal-100 text-teal-700 text-xs font-semibold px-4 py-2 rounded-full mb-5">
                      {article.category?.name || "Mind2i"}
                    </span>

                    <p className="text-gray-400 text-sm mb-3">
                      {formatDate(article.published_at)} · {article.read_time}
                    </p>

                    <h3 className="text-xl font-bold text-slate-900 mb-4 leading-snug group-hover:text-teal-600 transition">
                      {article.title}
                    </h3>

                    <p className="text-gray-600 leading-7 mb-6">
                      {article.summary}
                    </p>

                    <Link
                      href={`/newsletter/${article.slug}`}
                      className="inline-flex items-center gap-2 text-teal-600 font-semibold hover:text-teal-700"
                    >
                      Read Article →
                    </Link>

                  </div>
                </article>
              ))}

            </div>

            {/* PAGINATION */}
            {totalPages > 1 && (
              <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mt-14">

                <button
                  type="button"
                  disabled={currentPage === 1 || loading}
                  onClick={() => {
                    setCurrentPage((page) => Math.max(1, page - 1));
                    document.getElementById("latest")?.scrollIntoView({
                      behavior: "smooth",
                    });
                  }}
                  className="px-6 py-3 rounded-lg border border-gray-300 bg-white text-slate-700 font-semibold hover:border-teal-500 hover:text-teal-600 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  ← Previous
                </button>

                <span className="text-sm text-gray-600 font-medium">
                  Page {currentPage} of {totalPages}
                </span>

                <button
                  type="button"
                  disabled={currentPage >= totalPages || loading}
                  onClick={() => {
                    setCurrentPage((page) => Math.min(totalPages, page + 1));
                    document.getElementById("latest")?.scrollIntoView({
                      behavior: "smooth",
                    });
                  }}
                  className="px-6 py-3 rounded-lg border border-gray-300 bg-white text-slate-700 font-semibold hover:border-teal-500 hover:text-teal-600 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Next →
                </button>

              </div>
            )}

          </>
        )}

      </section>

      {/* SUBSCRIPTION */}
      <section id="subscribe" className="max-w-7xl mx-auto px-6 pb-20">

        <div className="bg-gradient-to-r from-teal-700 to-cyan-700 rounded-3xl px-7 py-14 md:px-16 md:py-16 text-center text-white">

          <p className="text-sm font-semibold text-teal-100 uppercase tracking-widest mb-4">
            Stay Connected
          </p>

          <h2 className="text-3xl md:text-4xl font-bold mb-5">
            Never Miss an Insight!
          </h2>

          <p className="text-teal-50 max-w-2xl mx-auto leading-8 mb-9">
            Subscribe to the Mind2i newsletter and receive valuable
            technology insights, learning resources and career updates
            directly in your inbox.
          </p>

          <form
            onSubmit={handleSubscribe}
            className="max-w-xl mx-auto flex flex-col sm:flex-row gap-3"
          >

            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your email address"
              aria-label="Email address"
              required
              className="flex-1 min-w-0 px-5 py-4 rounded-lg text-slate-900 bg-white outline-none focus:ring-4 focus:ring-teal-300"
            />

            <button
              type="submit"
              disabled={subscribing}
              className="bg-slate-900 text-white px-8 py-4 rounded-lg font-semibold hover:bg-slate-800 transition disabled:opacity-60"
            >
              {subscribing ? "Subscribing..." : "Subscribe"}
            </button>

          </form>

          {subscriptionMessage && (
            <p className="mt-5 text-sm text-white" role="status">
              {subscriptionMessage}
            </p>
          )}

          <p className="text-xs text-teal-100 mt-5">
            Stay informed. Stay inspired. Grow with Mind2i.
          </p>

        </div>
      </section>

    </div>
  );
}