import {
  FaLaptopCode,
  FaChalkboardTeacher,
  FaCertificate,
  FaUserGraduate,
} from "react-icons/fa";

const features = [
  {
    icon: <FaLaptopCode size={40} className="text-teal-600" />,
    title: "Industry-Focused Curriculum",
    description:
      "Learn Python, AI, Full Stack Development, and Data Science with practical, real-world projects.",
  },
  {
    icon: <FaChalkboardTeacher size={40} className="text-teal-600" />,
    title: "Expert Mentors",
    description:
      "Get guidance from experienced professionals with real industry expertise.",
  },
  {
    icon: <FaCertificate size={40} className="text-teal-600" />,
    title: "Certification",
    description:
      "Earn course completion certificates that strengthen your professional profile.",
  },
  {
    icon: <FaUserGraduate size={40} className="text-teal-600" />,
    title: "Career Support",
    description:
      "Receive resume reviews, interview preparation, and career guidance to help you achieve your goals.",
  },
];

export default function Features() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">

          <span className="text-teal-600 font-semibold uppercase tracking-wider">
            Why Choose Mind2i
          </span>

          <h2 className="text-4xl font-bold text-slate-900 mt-3">
            Learn Skills That Help You Grow
          </h2>

          <p className="mt-5 text-lg text-gray-600">
            Our courses are designed to bridge the gap between learning and
            real-world application through practical projects and expert guidance.
          </p>

        </div>

        {/* Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-slate-50 rounded-2xl p-8 hover:shadow-xl transition duration-300"
            >
              <div className="mb-6">
                {feature.icon}
              </div>

              <h3 className="text-xl font-semibold text-slate-900 mb-4">
                {feature.title}
              </h3>

              <p className="text-gray-600 leading-7">
                {feature.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}