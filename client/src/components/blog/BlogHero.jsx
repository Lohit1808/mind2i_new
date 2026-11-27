export default function BlogHero({ blog }) {
  return (
    <section className="blog-hero-detail">
      <div className="blog-detail-container">

        <p className="breadcrumb">
          Home / Blogs / {blog.category}
        </p>

        <h1>{blog.title}</h1>

        <div className="blog-author">
          <span>By {blog.author}</span>
          <span>•</span>
          <span>{blog.date}</span>
          <span>•</span>
          <span>{blog.readTime}</span>
        </div>

        <img
          src={blog.image}
          alt={blog.title}
          className="hero-image"
        />

      </div>
    </section>
  );
}