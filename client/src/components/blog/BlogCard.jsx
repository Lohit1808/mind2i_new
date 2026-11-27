// import Image from "next/image";

// export default function BlogCard({ blog }) {
//   return (
//     <article className="blog-card">

//       <div className="blog-card-image">
//         <Image
//           src={blog.image}
//           alt={blog.title}
//           width={500}
//           height={300}
//         />
//       </div>

//       <div className="blog-card-content">

//         <span className="blog-category">
//           {blog.category}
//         </span>

//         <h3>{blog.title}</h3>

//         <p>{blog.description}</p>

//         <div className="blog-footer">

//           <div className="blog-info">
//             <span>{blog.date}</span>
//             <span>•</span>
//             <span>{blog.readTime}</span>
          
//           <button className="read-btn">
//             Read More →
//           </button>
//         </div>

//          import Link from "next/link";

// // ...

// <Link href={`/blog/${blog.id}`} className="read-btn">
//   Read More →
// </Link>

//         </div>

//       </div>

//     </article>
//   );
// }

import Image from "next/image";
import Link from "next/link";

export default function BlogCard({ blog }) {
  return (
    <article className="blog-card">
      <div className="blog-card-image">
        <Image
          src={blog.image}
          alt={blog.title}
          width={500}
          height={300}
        />
      </div>

      <div className="blog-card-content">
        <span className="blog-category">{blog.category}</span>

        <h3>{blog.title}</h3>

        <p>{blog.description}</p>

        <div className="blog-footer">
          <div className="blog-info">
            <span>{blog.date}</span>
            <span>•</span>
            <span>{blog.readTime}</span>
          </div>

          {/* <Link
            href={`/blogs/${blog.id}`}
            className="read-btn">
              Read Article →
          </Link> */}
          <Link href="/blogs/python-roadmap"
          className="read-btn">
            Read Article →
          </Link>
        </div>
      </div>
    </article>
  );
}
 