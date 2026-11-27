"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import ReactMarkdown from "react-markdown";
import {
  getNewsletterArticle,
  getNewsletterArticles,
} from "../../../services/newsletter";

const fallbackImage = "/images/courses/ai.jpg";

function formatDate(date) {
  if (!date) return "Recently published";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function NewsletterArticlePage() {
  const params = useParams();
  const slug = params.slug;

  const [article, setArticle] = useState(null);
  const [relatedArticles, setRelatedArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!slug) return;

    let active = true;

    async function loadArticle() {
      setLoading(true);
      setError("");

      try {
        const [articleResponse, articlesResponse] = await Promise.all([
          getNewsletterArticle(slug),
          getNewsletterArticles(),
        ]);

        if (!active) return;

        const currentArticle = articleResponse.data;
        setArticle(currentArticle);

        const allArticles = articlesResponse.data.results || [];

        setRelatedArticles(
          allArticles
            .filter((item) => item.slug !== currentArticle.slug)
            .filter(
              (item) =>
                item.category?.slug === currentArticle.category?.slug
            )
            .slice(0, 3)
        );
      } catch (err) {
        if (active) {
          console.error("Article loading error:", err);

          setError(
            err.response?.status === 404
              ? "This article could not be found or is no longer available."
              : "Unable to load this article. Please try again."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadArticle();

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-50 flex items-center justify-center px-6">
        <p className="text-gray-500 text-lg">Loading article...</p>
      </main>
    );
  }

  if (error || !article) {
    return (
      <main className="min-h-screen bg-slate-50 flex items-center justify-center px-6">
        <div className="text-center max-w-lg">
          <h1 className="text-3xl font-bold text-slate-900 mb-4">
            Article unavailable
          </h1>
          <p className="text-gray-600 mb-8">
            {error || "The requested article could not be found."}
          </p>
          <Link
            href="/newsletter"
            className="inline-flex bg-teal-600 text-white px-7 py-3 rounded-lg font-semibold hover:bg-teal-700 transition"
          >
            Back to Newsletter
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-slate-50 min-h-screen pb-20">
      <div className="max-w-5xl mx-auto px-6 pt-8">
        <Link
          href="/newsletter"
          className="text-teal-600 font-semibold hover:text-teal-700"
        >
          ← Back to Newsletter
        </Link>
      </div>

      {/* ARTICLE HEADER */}
      <section className="max-w-5xl mx-auto px-6 pt-10">
        <div className="text-center">
          <span className="inline-block bg-teal-100 text-teal-700 text-sm font-semibold px-5 py-2 rounded-full mb-6">
            {article.category?.name || "Mind2i"}
          </span>

          <h1 className="text-3xl md:text-5xl font-bold text-slate-900 leading-tight mb-7">
            {article.title}
          </h1>

          <p className="text-gray-600 text-lg leading-8 max-w-3xl mx-auto mb-8">
            {article.summary}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-sm text-gray-500 mb-10">
            <span>
              By <strong className="text-slate-800">{article.author}</strong>
            </span>
            <span>•</span>
            <span>{formatDate(article.published_at)}</span>
            <span>•</span>
            <span>{article.read_time}</span>
          </div>
        </div>
      </section>

      {/* COVER IMAGE */}
      <section className="max-w-6xl mx-auto px-6">
        <div className="rounded-2xl overflow-hidden shadow-lg bg-white">
          <img
            src={article.cover_image || fallbackImage}
            alt={article.title}
            className="w-full max-h-[520px] object-cover"
          />
        </div>
      </section>

      {/* ARTICLE CONTENT */}
      <section className="max-w-4xl mx-auto px-6 pt-14">
        <article className="bg-white rounded-2xl shadow-sm p-7 md:p-12">
          <div className="text-slate-700 leading-8 text-base md:text-lg break-words
            [&_h1]:text-3xl [&_h1]:font-bold [&_h1]:text-slate-900 [&_h1]:mt-10 [&_h1]:mb-5
            [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-slate-900 [&_h2]:mt-10 [&_h2]:mb-5
            [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-slate-900 [&_h3]:mt-8 [&_h3]:mb-4
            [&_p]:mb-6
            [&_ul]:list-disc [&_ul]:pl-7 [&_ul]:mb-6
            [&_ol]:list-decimal [&_ol]:pl-7 [&_ol]:mb-6
            [&_li]:mb-2
            [&_strong]:font-bold [&_strong]:text-slate-900
            [&_a]:text-teal-600 [&_a]:underline
            [&_blockquote]:border-l-4 [&_blockquote]:border-teal-500 [&_blockquote]:pl-5 [&_blockquote]:italic [&_blockquote]:my-7
            [&_hr]:my-8 [&_hr]:border-gray-200"
          >
            <ReactMarkdown>
              {article.content || "Article content is not available."}
            </ReactMarkdown>
          </div>

          {/* TAGS */}
          {article.tags?.length > 0 && (
            <div className="border-t border-gray-200 mt-10 pt-8">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">
                Topics
              </h3>

              <div className="flex flex-wrap gap-3">
                {article.tags.map((tag) => (
                  <span
                    key={tag.id}
                    className="bg-teal-50 text-teal-700 px-4 py-2 rounded-full text-sm font-medium"
                  >
                    #{tag.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* SOURCES */}
          {article.sources?.length > 0 && (
            <div className="border-t border-gray-200 mt-8 pt-8">
              <h3 className="text-lg font-bold text-slate-900 mb-4">
                References and Sources
              </h3>

              <ul className="space-y-3">
                {article.sources.map((source, index) => (
                  <li key={index}>
                    <a
                      href={source.source_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-teal-600 hover:text-teal-800 underline"
                    >
                      {source.source_title || source.publisher}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </article>
      </section>

      {/* RELATED ARTICLES */}
      {relatedArticles.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 pt-20">
          <div className="mb-9">
            <p className="text-sm text-teal-600 font-semibold uppercase tracking-wider mb-2">
              Continue Exploring
            </p>
            <h2 className="text-3xl font-bold text-slate-900">
              Related Articles
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {relatedArticles.map((item) => (
              <Link
                href={`/newsletter/${item.slug}`}
                key={item.id}
                className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition group"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={item.cover_image || fallbackImage}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>

                <div className="p-6">
                  <span className="text-teal-600 text-xs font-semibold uppercase">
                    {item.category?.name || "Mind2i"}
                  </span>

                  <h3 className="text-lg font-bold text-slate-900 mt-3 mb-3 group-hover:text-teal-600">
                    {item.title}
                  </h3>

                  <p className="text-sm text-gray-500 leading-6">
                    {item.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* BOTTOM NAVIGATION */}
      <div className="max-w-5xl mx-auto px-6 pt-16 text-center">
        <Link
          href="/newsletter"
          className="inline-flex bg-teal-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-teal-700 transition"
        >
          Explore More Newsletters →
        </Link>
      </div>
    </main>
  );
}