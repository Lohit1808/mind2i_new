// "use client";

// import Link from "next/link";
// import { ChevronDown } from "lucide-react";

// const programs = {
//   skills: [
//     {
//       icon: "🐍",
//       title: "Python Full Stack",
//       slug: "python-full-stack",
//       badge: "BESTSELLER",
//       badgeColor: "bg-red-100 text-red-600",
//       desc: "6 months · 25 projects · internship",
//       color: "bg-blue-50",
//     },
//     {
//       icon: "🤖",
//       title: "Artificial Intelligence",
//       slug: "artificial-intelligence",
//       badge: "HOT",
//       badgeColor: "bg-orange-100 text-orange-600",
//       desc: "5 months · 20 projects · placement",
//       color: "bg-orange-50",
//     },
//     {
//       icon: "📊",
//       title: "Data Analytics & Power BI",
//       slug: "data-analytics-power-bi",
//       desc: "4 months · 15 projects · internship",
//       color: "bg-green-50",
//     },
//     {
//       icon: "🧠",
//       title: "Machine Learning",
//       slug: "machine-learning",
//       badge: "TRENDING",
//       badgeColor: "bg-purple-100 text-purple-600",
//       desc: "5 months · 18 projects",
//       color: "bg-purple-50",
//     },
//     {
//       icon: "☁️",
//       title: "Generative AI",
//       slug: "gen-ai",
//       desc: "5 months · LLMs · RAG · AI Projects",
//       color: "bg-purple-50",
//     },
//   ],

//   goals: [
//     {
//       icon: "🎓",
//       title: "Student Pro",
//       desc: "I am a Student",
//       color: "bg-green-50",
//     },
//     {
//       icon: "💼",
//       title: "Corporate Pro",
//       desc: "I am a Working Professional",
//       color: "bg-blue-50",
//     },
//     {
//       icon: "🔄",
//       title: "Industry Pro",
//       desc: "I Want to Switch Careers",
//       color: "bg-orange-50",
//     },
//     {
//       icon: "🏢",
//       title: "Corporate Training",
//       desc: "Team upskilling for companies",
//       color: "bg-pink-50",
//     },
//   ],
// };

// const dropdowns = {
//   outcomes: [
//     { label: "🏆 Placement Stories", href: "/placements" },
//     { label: "📈 Placement Stats", href: "#" },
//     { label: "👨‍💼 Hiring Partners (150+)", href: "#" },
//     { label: "💻 Student Projects", href: "#" },
//   ],

//   resources: [
//     { label: "📝 Blog & Career Guides", href: "/blogs" },
//     { label: "🎓 Python Internship", href: "#" },
//     { label: "❓ FAQ", href: "#" },
//     { label: "▶️ YouTube Channel", href: "#" },
//   ],
  

//   about: [
//     { label: "🏢 Our Story", href: "/about" },
//     { label: "👨‍🏫 Meet the Mentors", href: "#" },
//     { label: "🤝 Hiring Partners", href: "#" },
//     { label: "📞 Contact Us", href: "/contact" },
//   ],
// };

// export default function MegaMenu({ title, type }) {
//   if (type === "programs") {
//     return (
//       <li className="group relative list-none">
//         <button className="flex items-center gap-1 font-medium hover:text-blue-600">
//           {title}
//           <ChevronDown size={18} />
//         </button>

//         <div className="invisible absolute left-1/2 top-full z-50 mt-5 w-[780px] -translate-x-1/2 rounded-2xl border bg-white p-8 opacity-0 shadow-2xl transition-all duration-300 group-hover:visible group-hover:opacity-100">

//           <div className="grid grid-cols-2 gap-10">

//             {/* By Skill */}

//             <div>
//               <h4 className="mb-5 text-lg font-bold">
//                 Courses
//               </h4>

//               {programs.skills.map((item) => (
//                 <Link
//                   key={item.title}
//                   href={`/courses/${item.slug}`}
    
//                   className="mb-2 flex items-center gap-4 rounded-xl p-3 transition hover:bg-slate-50"
//                 >
//                   <div
//                     className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl ${item.color}`}
//                   >
//                     {item.icon}
//                   </div>

//                   <div>
//                     <div className="flex items-center gap-2 font-semibold">
//                       {item.title}

//                       {item.badge && (
//                         <span
//                           className={`rounded-full px-2 py-1 text-[10px] font-bold ${item.badgeColor}`}
//                         >
//                           {item.badge}
//                         </span>
//                       )}
//                     </div>

//                     <p className="text-sm text-gray-500">
//                       {item.desc}
//                     </p>
//                   </div>
//                 </Link>
//               ))}
//             </div>

//             {/* By Goal */}

//             <div>
//               <h4 className="mb-5 text-lg font-bold">
//                 Programs
//               </h4>

//               {programs.goals.map((item) => (
//                 <Link
//                   key={item.title}
//                   href={item.title === "Student Pro" ? "/student-pro" : item.title === "Corporate Pro" ? "/corporate-pro" : item.title === "Industry Pro" ? "/industry-pro" : "#audience"}
//                   className="mb-2 flex items-center gap-4 rounded-xl p-3 transition hover:bg-slate-50"
//                 >
//                   <div
//                     className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl ${item.color}`}
//                   >
//                     {item.icon}
//                   </div>

//                   <div>
//                     <div className="font-semibold">
//                       {item.title}
//                     </div>

//                     <p className="text-sm text-gray-500">
//                       {item.desc}
//                     </p>
//                   </div>
//                 </Link>
//               ))}

//               <div className="mt-6 rounded-xl bg-slate-50 p-4">
//                 <p className="text-xs text-gray-500">
//                   Not sure which path fits?
//                 </p>

//                 <Link
//                   href="#advisor"
//                   className="mt-2 inline-block font-semibold text-blue-600 hover:text-blue-700"
//                 >
//                   Take our free career quiz →
//                 </Link>
//               </div>
//             </div>

//           </div>
//         </div>
//       </li>
//     );
//   }

//   return (
//     <li className="group relative list-none">
//       <button className="flex items-center gap-1 font-medium hover:text-blue-600">
//         {title}
//         <ChevronDown size={18} />
//       </button>

//       <div className="invisible absolute top-full mt-4 w-64 rounded-xl border bg-white py-2 opacity-0 shadow-xl transition-all group-hover:visible group-hover:opacity-100">
//         {dropdowns[type].map((item) => (
//           <Link
//             key={item.label}
//             href={item.href}
//             className="block px-5 py-3 hover:bg-blue-50"
//           >
//             {item.label}
//           </Link>
//         ))}
//       </div>
//     </li>
//   );
// }

"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";

const programs = {
  goals: [
    {
      icon: "🎓",
      title: "Student Pro",
      desc: "I am a Student",
      color: "bg-green-50",
      href: "/student-pro",
    },
    {
      icon: "💼",
      title: "Corporate Pro",
      desc: "I am a Working Professional",
      color: "bg-blue-50",
      href: "/corporate-pro",
    },
    {
      icon: "🔄",
      title: "Industry Pro",
      desc: "I Want to Switch Careers",
      color: "bg-orange-50",
      href: "/industry-pro",
    },
    {
      icon: "🏢",
      title: "Corporate Training",
      desc: "Team upskilling for companies",
      color: "bg-pink-50",
      href: "#audience",
    },
  ],
};

const dropdowns = {
  outcomes: [
    { label: "🏆 Placement Stories", href: "/placements" },
    { label: "📈 Placement Stats", href: "#" },
    { label: "👨‍💼 Hiring Partners (150+)", href: "#" },
    { label: "💻 Student Projects", href: "#" },
  ],

  resources: [
    { label: "📝 Blog & Career Guides", href: "/blogs" },
    { label: "🎓 Python Internship", href: "#" },
    { label: "❓ FAQ", href: "#" },
    { label: "▶️ YouTube Channel", href: "#" },
  ],

  about: [
    { label: "🏢 Our Story", href: "/about" },
    { label: "👨‍🏫 Meet the Mentors", href: "#" },
    { label: "🤝 Hiring Partners", href: "#" },
    { label: "📞 Contact Us", href: "/contact" },
  ],
};

export default function MegaMenu({ title, type }) {
  if (type === "programs") {
    return (
      <li className="group relative list-none">
        <button className="flex items-center gap-1 font-medium hover:text-blue-600">
          {title}
          <ChevronDown size={18} />
        </button>

        {/* Programs Dropdown - Only Programs */}
        <div className="invisible absolute left-1/2 top-full z-50 mt-5 w-[350px] -translate-x-1/2 rounded-2xl border bg-white p-6 opacity-0 shadow-2xl transition-all duration-300 group-hover:visible group-hover:opacity-100">

          {/* Programs Heading */}
          <h4 className="mb-5 text-lg font-bold">
            BY YOUR GOAL
          </h4>

          {/* Program Items */}
          {programs.goals.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="mb-2 flex items-center gap-3 rounded-xl p-3 transition hover:bg-slate-50"
            >
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl ${item.color}`}
              >
                {item.icon}
              </div>

              <div>
                <div className="font-semibold">
                  {item.title}
                </div>

                <p className="text-sm text-gray-500">
                  {item.desc}
                </p>
              </div>
            </Link>
          ))}

          {/* Career Quiz */}
          <div className="mt-4 rounded-xl bg-slate-50 p-4">
            <p className="text-xs text-gray-500">
              Not sure which path fits?
            </p>

            <Link
              href="#advisor"
              className="mt-2 inline-block font-semibold text-blue-600 hover:text-blue-700"
            >
              Take our free career quiz →
            </Link>
          </div>

        </div>
      </li>
    );
  }

  return (
    <li className="group relative list-none">
      <button className="flex items-center gap-1 font-medium hover:text-blue-600">
        {title}
        <ChevronDown size={18} />
      </button>

      <div className="invisible absolute top-full mt-4 w-64 rounded-xl border bg-white py-2 opacity-0 shadow-xl transition-all group-hover:visible group-hover:opacity-100">
        {dropdowns[type].map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="block px-5 py-3 hover:bg-blue-50"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </li>
  );
}
