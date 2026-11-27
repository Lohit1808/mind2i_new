import Hero from "@/components/home/Hero";
import PressBar from "@/components/home/PressBar";
import HiringLogos from "@/components/home/HiringLogos";
import Accreditation from "@/components/home/Accreditation";
import WhoIsThisFor from "@/components/home/WhoIsThisFor";
import WhyMind2i from "@/components/home/WhyMind2i";
import Features from "@/components/home/Features";
import LearningOutcomes from "@/components/home/LearningOutcomes";
import FeaturedCourses from "@/components/home/FeaturedCourses";
import Stats from "@/components/home/Stats";
import GoogleReviews from "@/components/home/GoogleReviews";
import Testimonials from "@/components/home/Testimonials";
import ComparisonTable from "@/components/home/ComparisonTable";
import Mentors from "@/components/home/Mentors";
import HowItWorks from "@/components/home/HowItWorks";
import Projects from "@/components/home/Projects";
import FAQ from "@/components/home/FAQ";
import CTA from "@/components/home/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <PressBar />
      <HiringLogos />
      <Accreditation />
      <WhoIsThisFor />
      <WhyMind2i />
      {/* <Features /> */}
      <LearningOutcomes />
      {/* <FeaturedCourses /> */}
      <Stats />
      <GoogleReviews />
      <Testimonials />
      <ComparisonTable />
      <Mentors />
      <HowItWorks />
      <Projects />
      <FAQ />
      <CTA />
    </>
  );
}