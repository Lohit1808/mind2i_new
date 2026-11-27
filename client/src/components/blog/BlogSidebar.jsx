// export default function BlogSidebar() {
//   const popularPosts = [
//     "Python Full Stack Developer Roadmap",
//     "Top 10 AI Tools for Students",
//     "Machine Learning Interview Questions",
//     "Data Science Career Guide",
//     "Cloud Computing Basics",
//   ];

//   const categories = [
//     "Python",
//     "Artificial Intelligence",
//     "Machine Learning",
//     "Data Science",
//     "Cloud Computing",
//     "Career Guidance",
//   ];

//   return (
//     <aside className="blog-sidebar">

//       {/* Search */}
//       <div className="sidebar-card">
//         <h3>Search</h3>

//         <input
//           type="text"
//           placeholder="Search blogs..."
//           className="sidebar-search"
//         />
//       </div>

//       {/* Categories */}
//       <div className="sidebar-card">
//         <h3>Categories</h3>

//         <ul className="sidebar-list">
//           {categories.map((item, index) => (
//             <li key={index}>
//               <a href="#">{item}</a>
//             </li>
//           ))}
//         </ul>
//       </div>

//       {/* Popular Posts */}
//       <div className="sidebar-card">
//         <h3>Popular Posts</h3>

//         <ul className="sidebar-list">
//           {popularPosts.map((post, index) => (
//             <li key={index}>
//               <a href="#">{post}</a>
//             </li>
//           ))}
//         </ul>
//       </div>

//       {/* Newsletter */}
//       <div className="sidebar-card newsletter">
//         <h3>Subscribe</h3>

//         <p>
//           Get the latest blogs, tutorials, and career tips directly in your
//           inbox.
//         </p>

//         <input
//           type="email"
//           placeholder="Enter your email"
//           className="newsletter-input"
//         />

//         <button className="primary-btn">
//           Subscribe
//         </button>
//       </div>

//     </aside>
//   );
// }

"use client";
import { useState } from "react";
import Link from "next/link";
export default function BlogSidebar({ blogs = [] }) {
  const [search,setSearch] = useState(""); 
  console.log(blogs);
  const filteredBlogs = blogs.filter((blog) =>
    blog.title.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <aside className="blog-sidebar">

      {/* Search */}
      <div className="sidebar-card">
        <h3>Search Blog</h3>

        <form>
          <input
            type="text"
            placeholder="Search blogs..."
            className="sidebar-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <ul className="search-results">
              {filteredBlogs.length > 0 ? (
                filteredBlogs.map((blog) => (
                  <li key={blog.id}>
                    <Link href={`/blogs/${blog.slug}`}>{blog.title}</Link>
                  </li>
                ))
              ) : (
                <li>No blogs found</li>
              )}
            </ul>
          )}

          <button
            type="submit"
            className="subscribe-btn"
          >
            Search
          </button>
        </form>
      </div>

      {/* Categories */}
      <div className="sidebar-card">
        <h3>Categories</h3>
        <ul>
          <li>Python</li>
          <li>Java</li>
          <li>React</li>
          <li>Data Science</li>
          <li>AI & ML</li>
        </ul>
      </div>

      {/* Popular Posts */}
      <div className="sidebar-card">
        <h3>Popular Posts</h3>
        <ul>
          <li>Python Roadmap</li>
          <li>React Interview Questions</li>
          <li>Java Full Stack Guide</li>
          <li>Data Science Career</li>
        </ul>
      </div>

      {/* Subscribe */}
      <div className="sidebar-card">
        <h3>Subscribe</h3>

        <input
          type="email"
          placeholder="Enter your email"
          className="sidebar-search"
        />

        <button className="subscribe-btn">
          Subscribe
        </button>
      </div>

    </aside>
  );
}