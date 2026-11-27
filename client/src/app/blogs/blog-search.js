"use client";

import { useState } from "react";
import Link from "next/link";

export default function BlogSearch({ blogs = [] }) {
  const [query, setQuery] = useState("");
  const [searched, setSearched] = useState(false);

  const searchBlogs = () => {
    setSearched(true);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      searchBlogs();
    }
  };

  const normalizedQuery = query.trim().toLowerCase();

  const results = normalizedQuery
    ? blogs.filter((blog) => {
        const title = blog.title?.toLowerCase() || "";

        const description =
          blog.description?.toLowerCase() || "";

        const content =
          blog.content?.toLowerCase() || "";

        const category =
          blog.category?.name?.toLowerCase() || "";

        return (
          title.includes(normalizedQuery) ||
          description.includes(normalizedQuery) ||
          content.includes(normalizedQuery) ||
          category.includes(normalizedQuery)
        );
      })
    : [];

  return (
    <div className="blog-search-wrapper">

      {/* =====================================================
          SEARCH BAR
      ===================================================== */}

      <div className="hero-search">

        <span className="search-icon">
          ⌕
        </span>

        <input
          type="text"
          value={query}
          onChange={(event) =>
            setQuery(event.target.value)
          }
          onKeyDown={handleKeyDown}
          placeholder="Search articles, topics & guides..."
          aria-label="Search blog articles"
        />

        <button
          type="button"
          onClick={searchBlogs}
        >
          Search
        </button>

      </div>

      {/* =====================================================
          SEARCH RESULTS
      ===================================================== */}

      {searched && normalizedQuery && (

        <div className="search-results">

          <div className="search-results-heading">

            <h2>
              Search results for "{query.trim()}"
            </h2>

            <span>
              {results.length}{" "}
              {results.length === 1
                ? "article"
                : "articles"}{" "}
              found
            </span>

          </div>

          {/* =================================================
              RESULTS FOUND
          ================================================= */}

          {results.length > 0 ? (

            <div className="search-results-grid">

              {results.map((blog) => (

                <article
                  className="blog-card"
                  key={blog.id}
                >

                  <Link
                    href={`/blogs/${blog.slug}`}
                    className="blog-card-image"
                  >

                    <img
                      src={blog.image}
                      alt={blog.title}
                    />

                  </Link>

                  <div className="blog-card-content">

                    <span className="article-category">
                      {blog.category?.name ||
                        "Technology"}
                    </span>

                    <h3>

                      <Link
                        href={`/blogs/${blog.slug}`}
                      >
                        {blog.title}
                      </Link>

                    </h3>

                    <p>
                      {blog.description ||
                        "Explore practical insights and strategies to improve your technology skills."}
                    </p>

                    <div className="card-footer">

                      <div className="small-meta">

                        <span>
                          {blog.date ||
                            "September 2026"}
                        </span>

                        <span>
                          •
                        </span>

                        <span>
                          {blog.readTime || 8} min read
                        </span>

                      </div>

                      <Link
                        href={`/blogs/${blog.slug}`}
                        className="arrow-link"
                      >
                        →
                      </Link>

                    </div>

                  </div>

                </article>

              ))}

            </div>

          ) : (

            /* =================================================
               NO RESULTS
            ================================================= */

            <div className="no-search-results">

              <div className="no-results-icon">
                ⌕
              </div>

              <h3>
                No articles found
              </h3>

              <p>
                We couldn't find any articles matching
                "{query.trim()}". Try another keyword.
              </p>

              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setSearched(false);
                }}
              >
                Clear Search
              </button>

            </div>

          )}

        </div>

      )}

    </div>
  );
}