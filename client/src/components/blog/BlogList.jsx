import BlogCard from "./BlogCard";
import blogs from "@/data/blogs";

export default function BlogList() {
  // Remove the first blog (Featured Article)
  const otherBlogs = blogs.slice(1);

  return (
    <div className="blog-grid">
      {otherBlogs.map((blog) => (
        <BlogCard key={blog.id} blog={blog} />
      ))}
    </div>
  );
}






































// const blogs = [
//   {
//     id: 1,
//     title: "Python Full Stack Developer Roadmap 2026",
//     category: "Python",
//     description:
//       "Learn the complete roadmap to become a Python Full Stack Developer from beginner to advanced.",
//     image: "/images/blog/python.jpg",
//     date: "July 10, 2026",
//     readTime: "8 min read",
//   },
//   {
//     id: 2,
//     title: "Top 10 AI Tools Every Student Should Know",
//     category: "Artificial Intelligence",
//     description:
//       "Discover the most popular AI tools that help students improve productivity and learning.",
//     image: "/images/blog/python.jpg",
//     date: "July 8, 2026",
//     readTime: "6 min read",
//   },
//   {
//     id: 3,
//     title: "How to Crack Python Interviews",
//     category: "Career",
//     description:
//       "Common interview questions, coding tips, and preparation strategies for Python developers.",
//     image: "/images/blog/python.jpg",
//     date: "July 5, 2026",
//     readTime: "7 min read",
//   },
//   {
//     id: 4,
//     title: "Machine Learning Basics for Beginners",
//     category: "Machine Learning",
//     description:
//       "Understand supervised learning, unsupervised learning, and real-world ML applications.",
//     image: "/images/blog/python.jpg",
//     date: "July 2, 2026",
//     readTime: "9 min read",
//   },
//   {
//     id: 5,
//     title: "Data Science Career Guide",
//     category: "Data Science",
//     description:
//       "Everything you need to know to start your career as a Data Scientist.",
//     image: "/images/blog/python.jpg",
//     date: "June 28, 2026",
//     readTime: "5 min read",
//   },
//   {
//     id: 6,
//     title: "Why Learn Cloud Computing?",
//     category: "Cloud",
//     description:
//       "Explore cloud platforms, certifications, and career opportunities in cloud computing.",
//     image: "/images/blog/python.jpg",
//     date: "June 25, 2026",
//     readTime: "6 min read",
//   },
// ];

