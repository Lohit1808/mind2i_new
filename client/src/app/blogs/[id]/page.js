
import api from "@/services/api";
import Link from "next/link";
import "../blog.css"

export const dynamic = "force-dynamic";

export default async function BlogDetailPage({ params }) {
  const { id } = await params;

  let blog = null;

  try {
    const response = await api.get(`/api/blogs/${id}/`);
    blog = response.data;
  } catch (error) {
    console.error("Failed to fetch blog:", error);
  }

  if (!blog) {
    return (
      <main className="blog-detail-page">
        <section className="blog-detail-not-found">
          <div className="container">
            <div className="not-found-card">
              <span className="not-found-icon">📄</span>

              <h1>Article Not Found</h1>

              <p>
                The article you're looking for doesn't exist
                or is no longer available.
              </p>

              <Link href="/blogs" className="back-blog-button">
                ← Back to Blog
              </Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="blog-detail-page">

      {/* =========================
          ARTICLE HERO
      ========================= */}
      <section className="blog-detail-hero">
        <div className="container">

          {/* Breadcrumb */}
          <div className="blog-breadcrumb">
            <Link href="/">Home</Link>
            <span>›</span>
            <Link href="/blogs">Blogs</Link>
            <span>›</span>
            <span>{blog.category?.name || "Technology"}</span>
          </div>

          {/* Back link */}
          <Link href="/blogs" className="back-to-blog">
            ← Back to Blog
          </Link>

          {/* Category */}
          <div className="article-category">
            {blog.category?.name || "Technology"}
          </div>

          {/* Title */}
          <h1 className="article-title">
            {blog.title}
          </h1>

          {/* Description */}
          {blog.description && (
            <p className="article-description">
              {blog.description}
            </p>
          )}

          {/* Meta */}
          <div className="article-meta">

            <div className="article-author">
              <div className="author-avatar">
                {(blog.author || "M").charAt(0).toUpperCase()}
              </div>

              <div>
                <span className="meta-label">Written by</span>
                <strong>
                  {blog.author || "Mind2i Team"}
                </strong>
              </div>
            </div>

            <div className="meta-divider"></div>

            <div className="meta-item">
              <span className="meta-label">Published</span>
              <strong>
                {blog.date || "September 2026"}
              </strong>
            </div>

            <div className="meta-divider"></div>

            <div className="meta-item">
              <span className="meta-label">Reading time</span>
              <strong>
                {blog.readTime || 8} min read
              </strong>
            </div>

          </div>

        </div>
      </section>


      {/* =========================
          FEATURED IMAGE
      ========================= */}
      {blog.image && (
        <section className="blog-detail-image-section">
          <div className="container">

            <div className="blog-detail-image-wrapper">
              <img
                src={blog.image}
                alt={blog.title}
                className="blog-detail-image"
              />
            </div>

          </div>
        </section>
      )}


      {/* =========================
          ARTICLE CONTENT
      ========================= */}
      <section className="blog-detail-content-section">
        <div className="container">

          <div className="blog-detail-layout">

            {/* Main article */}
            <article className="blog-detail-content">

              <div className="article-content">
                {blog.content}
              </div>

              {/* Bottom navigation */}
              <div className="article-footer">
                <Link href="/blogs" className="back-blog-button">
                  ← Explore More Articles
                </Link>
              </div>

            </article>


            {/* Sidebar */}
            <aside className="blog-detail-sidebar">

              <div className="sidebar-card">

                <div className="sidebar-icon">
                  ✦
                </div>

                <h3>
                  Keep Learning
                </h3>

                <p>
                  Explore more practical articles, tutorials,
                  projects and career insights from Mind2i.
                </p>

                <Link
                  href="/blogs"
                  className="sidebar-button"
                >
                  Explore Blogs →
                </Link>

              </div>

            </aside>

          </div>

        </div>
      </section>

    </main>
  );
}

