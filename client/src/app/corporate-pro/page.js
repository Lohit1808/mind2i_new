import CorporateProHero from "@/components/corporate-pro/CorporateProHero";
import CorporateProPersona from "@/components/corporate-pro/CorporateProPersona";
import CorporateProMilestones from "@/components/corporate-pro/CorporateProMilestones";
import CorporateProWhy from "@/components/corporate-pro/CorporateProWhy";
import CorporateProCurriculum from "@/components/corporate-pro/CorporateProCurriculum";
import CorporateProPlacement from "@/components/corporate-pro/CorporateProPlacement";
import CorporateProStories from "@/components/corporate-pro/CorporateProStories";
import CorporateProCertificate from "@/components/corporate-pro/CorporateProCertificate";
import CorporateProFAQ from "@/components/corporate-pro/CorporateProFAQ";
import CorporateProBottomCTA from "@/components/corporate-pro/CorporateProBottomCTA";

export default function CorporateProPage() {
  return (
    <>
      <CorporateProHero />
      <CorporateProPersona />
      <CorporateProMilestones />
      <CorporateProWhy />
      <CorporateProCurriculum />
      <CorporateProPlacement />
      <CorporateProStories />
      <CorporateProCertificate />
      <CorporateProFAQ />
      <CorporateProBottomCTA />
    </>
  );
}