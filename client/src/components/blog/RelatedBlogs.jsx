import Link from "next/link";
import blogs from "@/data/blogs";

export default function RelatedBlogs({ currentBlog }) {
  const relatedBlogs = blogs.filter(
    (blog) => blog.id !== currentBlog.id
  );

  return (
    <section className="related-blogs">
      <div className="blog-page-container">

        <h2>Related Blogs</h2>

        <div className="blog-grid">
          {relatedBlogs.map((blog) => (
            <div key={blog.id} className="blog-card">

              <img
                src={blog.image}
                alt={blog.title}
              />

              <div className="blog-card-content">
                <h3>{blog.title}</h3>

                <p>{blog.description}</p>

                <Link href={`/blogs/${blog.id}`}>
                  Read Article →
                </Link>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}