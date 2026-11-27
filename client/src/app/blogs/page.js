
import api from "@/services/api";
import Link from "next/link";
import BlogSearch from "./blog-search";
import Newsletter from "./newsletter";
import "./blog.css";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Mind2i Blog | Learn, Build & Grow",
  description:
    "Explore AI, Python, Data Science, Full Stack Development, career roadmaps, projects, interview preparation and technology insights from Mind2i.",
};

/* ============================================================
   CATEGORY CONFIGURATION
   ============================================================ */

const categories = [
  "All",
  "AI & ML",
  "Data Science",
  "Python",
  "Development",
  "Projects",
  "Career",
  "Interview",
];

const categoryIds = {
  "AI & ML": "ai-ml",
  "Data Science": "data-science",
  Python: "python",
  Development: "development",
  Projects: "projects",
  Career: "career",
  Interview: "interview",
};

function getCategoryId(category) {
  return (
    categoryIds[category] ||
    category.toLowerCase().replace(/\s+/g, "-")
  );
}

/* ============================================================
   FREE RESOURCES
   ============================================================ */

const resources = [
  {
    icon: "🗺️",
    title: "Career Roadmaps",
    description: "Step-by-step paths to your dream tech career.",
    link: "blogs#career-goals",
  },
  {
    icon: "🚀",
    title: "Project Ideas",
    description:
      "Build practical projects that strengthen your portfolio.",
    link: "/#projects",
  },
  {
    icon: "📚",
    title: "Cheat Sheets",
    description:
      "Quick references for programming and technology.",
    link: "/",  
  },
];

/* ============================================================
   BLOG PAGE
   ============================================================ */

export default async function BlogPage() {
  /* ============================================================
     FETCH BLOGS & CAREER PATHS FROM DJANGO
     ============================================================ */

  let blogs = [];
  let careerGoals = [];

  try {
    const response = await api.get("/api/blogs/");

    blogs = Array.isArray(response.data)
      ? response.data
      : response.data.results || [];
  } catch (error) {
    console.error("Failed to fetch blogs:", error);
  }

  try {
    const careerGoalsResponse = await api.get("/api/blogs/career-goals/");

    careerGoals = Array.isArray(careerGoalsResponse.data)
      ? careerGoalsResponse.data
      : careerGoalsResponse.data.results || [];
  } catch (error) {
    console.error("Failed to fetch career goals:", error);
  }

  /* ============================================================
     FEATURED BLOG
     ============================================================ */

  const featuredBlog =
    blogs.find((blog) => blog.is_featured) || blogs[0];

  /* ============================================================
     IF NO BLOGS ARE AVAILABLE
     ============================================================ */

  if (!featuredBlog) {
    return (
      <main className="blog-page">
        <section className="blog-hero">
          <div className="container">
            <span className="hero-eyebrow">
              MIND2I LEARNING CENTER
            </span>

            <h1>
              Learn. Build.
              <span> Grow.</span>
            </h1>

            <p>
              Practical insights, tutorials, project guides and
              career resources to help you build the skills for
              your future.
            </p>
          </div>
        </section>

        <section className="latest-section">
          <div className="container">
            <div className="no-search-results">
              <h3>No published articles yet</h3>

              <p>
                We're preparing useful articles and learning
                resources for you. Please check back soon.
              </p>
            </div>
          </div>
        </section>
      </main>
    );
  }

  /* ============================================================
     TRENDING BLOGS
     ============================================================ */

  const trendingBlogs = blogs
    .filter((blog) => blog.is_trending)
    .slice(0, 3);

  /* ============================================================
     LATEST BLOGS
     ============================================================ */

  const latestBlogs = blogs.filter(
    (blog) => blog.id !== featuredBlog.id
  );

  /* ============================================================
     CATEGORY BLOG GROUPS
     ============================================================ */

  const categoryBlogs = categories
    .filter((category) => category !== "All")
    .map((category) => ({
      category,

      blogs: latestBlogs.filter(
        (blog) =>
          blog.category?.name?.toLowerCase() ===
          category.toLowerCase()
      ),
    }))
    .filter((group) => group.blogs.length > 0);

  /* ============================================================
     POPULAR BLOGS
     ============================================================ */

  const popularBlogs = [...blogs]
    .sort((a, b) => (b.views || 0) - (a.views || 0))
    .slice(0, 5);

  return (
    <main className="blog-page">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="blog-hero">
        <div className="container">

          <span className="hero-eyebrow">
            MIND2I LEARNING CENTER
          </span>

          <h1>
            Learn. Build.
            <span> Grow.</span>
          </h1>

          <p>
            Practical insights, tutorials, project guides and
            career resources to help you build the skills for
            your future.
          </p>

          <BlogSearch blogs={blogs} />

          {/* POPULAR TOPICS */}

          <div className="hero-popular">

            <span>Popular:</span>

            <Link href="#ai-ml">
              AI
            </Link>

            <Link href="#python">
              Python
            </Link>

            <Link href="#data-science">
              Data Science
            </Link>

            <Link href="#development">
              Full Stack
            </Link>

            <Link href="#interview">
              Interview
            </Link>
            
            <Link href="#career">
              Career
            </Link>

          </div>

        </div>
      </section>

      {/* =====================================================
          CATEGORY NAVIGATION
      ===================================================== */}

      <section className="category-nav">

        <div className="container">

          <div className="category-scroll">

            {categories.map((category) => {

              const targetId =
                category === "All"
                  ? "latest-articles"
                  : getCategoryId(category);

              return (
                <a
                  key={category}
                  href={`#${targetId}`}
                >
                  {category}
                </a>
              );

            })}

          </div>

        </div>

      </section>

      {/* =====================================================
          FEATURED ARTICLE
      ===================================================== */}

      <section className="featured-section">

        <div className="container">

          <div className="section-heading">

            <div>

              <span className="section-label">
                EDITOR'S PICK
              </span>

              <h2>
                Featured Article
              </h2>

            </div>

            <Link
              href="#latest-articles"
              className="view-all"
            >
              View all articles →
            </Link>

          </div>

          <article className="featured-card">

            <div className="featured-image">

              <img
                src={featuredBlog.image}
                alt={featuredBlog.title}
              />

              <span className="featured-badge">
                Featured
              </span>

            </div>

            <div className="featured-info">

              <div className="article-category">
                {featuredBlog.category?.name ||
                  "Career"}
              </div>

              <h3>
                {featuredBlog.title}
              </h3>

              <p>
                {featuredBlog.description ||
                  "Discover practical insights, strategies and skills you need to build your technology career."}
              </p>

              <div className="article-meta">

                <span>
                  👤 {featuredBlog.author ||
                    "Mind2i Team"}
                </span>

                <span>•</span>

                <span>
                  {featuredBlog.date ||
                    "September 2026"}
                </span>

                <span>•</span>

                <span>
                  {featuredBlog.readTime ||
                    "8"} min read
                </span>

              </div>

              <Link
                href={`/blogs/${featuredBlog.slug}`}
                className="read-article-btn"
              >
                Read Article
                <span>→</span>
              </Link>

            </div>

          </article>

        </div>

      </section>

      {/* =====================================================
          TRENDING
      ===================================================== */}

      {trendingBlogs.length > 0 && (

        <section className="trending-section">

          <div className="container">

            <div className="section-heading">

              <div>

                <span className="section-label">
                  TRENDING NOW
                </span>

                <h2>
                  What learners are reading
                </h2>

              </div>

            </div>

            <div className="trending-grid">

              {trendingBlogs.map(
                (blog, index) => (

                  <Link
                    href={`/blogs/${blog.slug}`}
                    className="trending-card"
                    key={blog.id}
                  >

                    <div className="trending-image">

                      <img
                        src={blog.image}
                        alt={blog.title}
                      />

                      <span className="trending-number">
                        0{index + 1}
                      </span>

                    </div>

                    <div className="trending-content">

                      <span className="article-category">
                        {blog.category?.name ||
                          "Technology"}
                      </span>

                      <h3>
                        {blog.title}
                      </h3>

                      <div className="small-meta">
                        {blog.readTime || 8} min read
                      </div>

                    </div>

                  </Link>

                )
              )}

            </div>

          </div>

        </section>

      )}

      {/* =====================================================
          LATEST ARTICLES
      ===================================================== */}

      <section
        className="latest-section"
        id="latest-articles"
      >

        <div className="container">

          <div className="section-heading">

            <div>

              <span className="section-label">
                EXPLORE
              </span>

              <h2>
                Latest Articles
              </h2>

              <p className="section-description">
                Stay updated with the latest tutorials,
                technology trends, projects and career
                insights.
              </p>

            </div>

          </div>

          <div className="latest-layout">

            <div className="latest-main">

              {/* QUICK CATEGORY LINKS */}

              <div className="filter-row">

                <a
                  href="#latest-articles"
                  className="filter-active"
                >
                  All Articles
                </a>

                <a href="#ai-ml">
                  AI & ML
                </a>

                <a href="#python">
                  Python
                </a>

                <a href="#data-science">
                  Data Science
                </a>

                <a href="#career">
                  Career
                </a>

                <a href="#interview">
                  Interview
                </a>

              </div>

              {/* CATEGORY SECTIONS */}

              <div className="category-sections">

                {categoryBlogs.map(
                  ({
                    category,
                    blogs: categoryBlogList,
                  }) => {

                    const sectionId =
                      getCategoryId(category);

                    return (

                      <section
                        key={category}
                        id={sectionId}
                        className="blog-category-section"
                      >

                        <div className="category-section-heading">

                          <div>

                            <span className="section-label">
                              CATEGORY
                            </span>

                            <h2>
                              {category}
                            </h2>

                          </div>

                          <a
                            href="#latest-articles"
                            className="back-to-top"
                          >
                            Back to categories ↑
                          </a>

                        </div>

                        <div className="blog-grid">

                          {categoryBlogList.map(
                            (blog) => (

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
{/* 
                                      <span>
                                        {blog.date ||
                                          "September 2026"}
                                      </span>

                                      <span>
                                        •
                                      </span>

                                      <span>
                                        {blog.readTime ||
                                          8} min read
                                      </span> */}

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

                            )
                          )}

                        </div>

                      </section>

                    );

                  }
                )}

              </div>

              {/* LOAD MORE */}

              <div className="load-more-wrapper">

                <button className="load-more">
                  Load More Articles
                </button>

              </div>

            </div>

            {/* =================================================
                SIDEBAR
            ================================================= */}

            <aside className="blog-sidebar">

              <div className="sidebar-card">

                <span className="sidebar-label">
                  MOST READ
                </span>

                <h3>
                  Popular Articles
                </h3>

                <div className="popular-list">

                  {popularBlogs.map(
                    (blog, index) => (

                      <Link
                        href={`/blogs/${blog.slug}`}
                        key={blog.id}
                        className="popular-item"
                      >

                        <span className="popular-number">
                          {index + 1}
                        </span>

                        <div>

                          <strong>
                            {blog.title}
                          </strong>

                          <small>
                            {blog.readTime ||
                              8} min read
                          </small>

                        </div>

                      </Link>

                    )
                  )}

                </div>

              </div>

              {/* NEWSLETTER */}

<Newsletter />

            </aside>

          </div>

        </div>

      </section>

      {/* =====================================================
          CAREER PATHS
      ===================================================== */}

<section 
  id="career-goals"
  className="career-section">

  <div className="container">

    <div className="section-heading centered">

      <div>

        <span className="section-label">
          YOUR NEXT STEP
        </span>

        <h2>
          Learn by Career Goal
        </h2>

        <p className="section-description">
          Not sure where to start? Explore resources
          based on the career you want to build.
        </p>

      </div>

    </div>


    <div className="career-grid">

      {careerGoals.map((career) => (

        <Link
          href={career.link || "#"}
          className="career-card"
          key={career.id}
        >

          {/* Career Image */}
          {career.image ? (
            <div className="career-icon career-image">
              <img
                src={career.image}
                alt={career.title}
              />
            </div>
          ) : (
            <div className="career-icon">
              💼
            </div>
          )}


          {/* Career Title */}
          <h3>
            {career.title}
          </h3>


          {/* Career Description */}
          <p>
            {career.description}
          </p>


          {/* Roadmap Link */}
          <span>
            Explore roadmap →
          </span>

        </Link>

      ))}

    </div>

  </div>

</section>
      {/* =====================================================
          RESOURCES
      ===================================================== */}

      <section className="resources-section">

        <div className="container">

          <div className="resource-header">

            <div>

              <span className="section-label">
                FREE RESOURCES
              </span>

              <h2>
                Learn something useful today
              </h2>

            </div>

            <Link
              href="#"
              className="view-all light-link"
            >
              Explore all resources →
            </Link>

          </div>

          <div className="resources-grid">

            {resources.map(
              (resource) => (

                <Link
                  href={resource.link}
                  className="resource-card"
                  key={resource.title}
                >

                  <div className="resource-icon">
                    {resource.icon}
                  </div>

                  <div>

                    <h3>
                      {resource.title}
                    </h3>

                    <p>
                      {resource.description}
                    </p>

                    <span>
                      Explore →
                    </span>

                  </div>

                </Link>

              )
            )}

          </div>

        </div>

      </section>

      {/* =====================================================
          CTA
      ===================================================== */}

      <section className="blog-cta">

        <div className="container">

          <span className="cta-label">
            READY TO LEVEL UP?
          </span>

          <h2>
            Turn knowledge into real-world skills.
          </h2>

          <p>
            Learn from industry experts, build practical
            projects and take the next step toward your
            technology career.
          </p>

          <div className="cta-actions">

            <Link
              href="/"
              className="cta-primary"
            >
              Explore Programs
              <span>→</span>
            </Link>

            <Link
              href="/contact"
              className="cta-secondary"
            >
              Book a Free Demo
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}