import GenAICourseHero from "@/components/courses/GenAI/GenAIHero";
import GenAIPersonas from "@/components/courses/GenAI/GenAIPersonas";
import GenAICurriculum from "@/components/courses/GenAI/GenAICurriculum";
import GenAIStats from "@/components/courses/GenAI/GenAIStats";
import GenAIWhyMind2i from "@/components/courses/GenAI/GenAIWhyMind2i";
import GenAIPlacement from "@/components/courses/GenAI/GenAIPlacement";
import GenAITrainer from "@/components/courses/GenAI/GenAITrainer";
import GenAIDetails from "@/components/courses/GenAI/GenAIDetails";
import GenAIReviews from "@/components/courses/GenAI/GenAIReviews";
import GenAIFAQ from "@/components/courses/GenAI/GenAIFAQ";
import GenAICTA from "@/components/courses/GenAI/GenAICTA";
export default function GenAICoursePage() {
  return (
    <main>
      <GenAICourseHero />
      <GenAIPersonas />
      <GenAICurriculum />
      <GenAIStats />
      <GenAIWhyMind2i />
      <GenAIPlacement />
      <GenAITrainer />
      <GenAIDetails />
      <GenAIReviews />
      <GenAIFAQ />
      <GenAICTA />  
    </main>
  );
}