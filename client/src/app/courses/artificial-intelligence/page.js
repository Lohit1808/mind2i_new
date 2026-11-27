import AIHero from "@/components/courses/AI/AIHero";
import WhyAI from "@/components/courses/AI/WhyAI";
import AICurriculum from "@/components/courses/AI/AICurriculum";
import AIStatsSalary from "@/components/courses/AI/AIStatsSalary";
import AIRoles from "@/components/courses/AI/AIRoles";
import AITestimonials from "@/components/courses/AI/Testimonials";
import Mentors from "@/components/courses/AI/Mentors";
import Projects from "@/components/courses/AI/Projects";
import Timeline from "@/components/courses/AI/Timeline";
import AIBatches from "@/components/courses/AI/AIBatches";
import AIComparison from "@/components/courses/AI/AIComparison";
import FAQAndCTA from "@/components/courses/AI/FAQAndCTA";

export default function ArtificialIntelligencePage() {
  return (
    <main>
      <AIHero />
      <WhyAI />
      <AICurriculum />
      <AIStatsSalary />
      <AIRoles />
      <AITestimonials />
      <Mentors />
      <Projects />
      <Timeline />
      <AIBatches />
      <AIComparison />
      <FAQAndCTA />
      {/* AI course sections */}
    </main>
  );
}