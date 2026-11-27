// export default function BlogContent({ blog }) {
//     return (
//         <div>
//             {blog.content}     
//        </div>
//     );
// }
// export default function BlogContent({ blog }) {
//   return (
//     <section className="blog-content">
//       <div className="container">

//         <h2>Introduction</h2>

//         <p>{blog.content}</p>

//         <h2>What is Python Full Stack Development?</h2>

//         <p>
//           Python Full Stack Development involves building both the frontend
//           and backend of web applications using technologies like HTML,
//           CSS, JavaScript, React, Python, Django and MySQL.
//         </p>

//         <h2>Skills Required</h2>

//         <ul>
//           <li>HTML</li>
//           <li>CSS</li>
//           <li>JavaScript</li>
//           <li>React JS</li>
//           <li>Python</li>
//           <li>Django</li>
//           <li>MySQL</li>
//           <li>Git & GitHub</li>
//         </ul>

//         <h2>Conclusion</h2>

//         <p>
//           Learning Python Full Stack Development opens opportunities in web
//           development, software engineering and full stack application
//           development.
//         </p>

//       </div>
//     </section>
//   );
// }

import Image from "next/image";

export default function BlogContent({ blog }) {
  return (
    <section className="blog-content-section">
      <div className="blog-content-wrapper">


        <h2 id="intro" style={{ scrollMarginTop: "100px" }}>
          Introduction
        </h2>

        <p>{blog.introduction}</p>

        <h2 id="what" style={{ scrollMarginTop: "100px" }}>
          What is Python Full Stack?
        </h2>

        <p>
          Python Full Stack Development combines frontend technologies like
          HTML, CSS, JavaScript and React with backend technologies like
          Python, Django and MySQL.
        </p>

        <h2 id="frontend" style={{ scrollMarginTop: "100px" }}>
          Frontend Technologies
        </h2>

        <Image
          src="/images/blog/frontend.jpg"
          alt="Frontend Technologies"
          width={900}
          height={500}
          className="content-image"
        />

        <p>{blog.frontend}</p>

        <ul>
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
          <li>React JS</li>
        </ul>

        <h2 id="backend" style={{ scrollMarginTop: "100px" }}>
          Backend Technologies
        </h2>

        <Image
          src="/images/blog/backend.jpg"
          alt="Backend Technologies"
          width={900}
          height={500}
          className="content-image"
        />

        <p>{blog.backend}</p>

        <ul>
          <li>Python</li>
          <li>Django</li>
          <li>REST APIs</li>
        </ul>

        <h2 id="database" style={{ scrollMarginTop: "100px" }}>
          Database
        </h2>

        <Image
          src="/images/blog/database.jpg"
          alt="Database"
          width={900}
          height={500}
          className="content-image"
        />

        <p>{blog.database}</p>

        <h2 id="frameworks" style={{ scrollMarginTop: "100px" }}>
          Frameworks
        </h2>

        <p>{blog.frameworks}</p>

        <h2 id="career" style={{ scrollMarginTop: "100px" }}>
          Career Opportunities
        </h2>

        <p>{blog.career}</p>

        <h2 id="conclusion" style={{ scrollMarginTop: "100px" }}>
          Conclusion
        </h2>

        <p>{blog.conclusion}</p>

      </div>
    </section>
  );
}