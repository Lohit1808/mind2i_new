import PythonHero from "@/components/courses/PythonFullStack/PythonHero";
import PythonPersonas from "@/components/courses/PythonFullStack/PythonPersonas";
import PyrhonCurriculum from "@/components/courses/PythonFullStack/PythonCurriculum";
import PytthonWhyMind2i from "@/components/courses/PythonFullStack/PythonWhyMind2i";
import PythonPlacement from "@/components/courses/PythonFullStack/PythonPlacement";
import PythoonTrainer from "@/components/courses/PythonFullStack/PythonTrainer";
import PythonDetails from "@/components/courses/PythonFullStack/PythonDetails";
import PythonReviews from "@/components/courses/PythonFullStack/PythonReviews";
import PythonFAQ from "@/components/courses/PythonFullStack/PythonFAQ";
import PythonCTA from "@/components/courses/PythonFullStack/PythonCTA";

export default function CoursePage() {
  return (
    <main className="course-page">
      <PythonHero />
      <PythonPersonas />
      <PyrhonCurriculum />
      <PytthonWhyMind2i />
      <PythonPlacement />
      <PythoonTrainer />
      <PythonDetails />
      <PythonReviews />
      <PythonFAQ />
      <PythonCTA />
    </main>
  );
}