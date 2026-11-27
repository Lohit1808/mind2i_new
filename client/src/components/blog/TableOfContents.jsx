// export default function TableOfContents({ blog }) {
//   return (
//     <div>
//         Table of Contents
//     </div>
//   );
// }

export default function TableOfContents() {
  return (
    <aside className="table-of-contents">
      <h3>Table of Contents</h3>

      <ol>
        <li><a href="#intro">Introduction</a></li>
        <li><a href="#what">What is Python Full Stack?</a></li>
        <li><a href="#frontend">Frontend Technologies</a></li>
        <li><a href="#backend">Backend Technologies</a></li>
        <li><a href="#database">Database</a></li>
        <li><a href="#frameworks">Frameworks</a></li>
        <li><a href="#career">Career Opportunities</a></li>
        <li><a href="#conclusion">Conclusion</a></li>
      </ol>
    </aside>
  );
}