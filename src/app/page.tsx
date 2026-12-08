import { HeroSection } from "@/components/sections/HeroSection";
import { ImpactSection } from "@/components/sections/ImpactSection";
import { TransformationsSection } from "@/components/sections/TransformationsSection";
import { CaseStudiesSection } from "@/components/sections/CaseStudiesSection";
import { TimelineSection } from "@/components/sections/TimelineSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { EducationSection } from "@/components/sections/EducationSection";
import {
  AskTanviPlaceholder,
  BeyondWorkSection,
  MyStorySection,
  TestimonialsSection,
} from "@/components/sections/PlaceholderSections";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ImpactSection />
      <TransformationsSection />
      <CaseStudiesSection />
      <TimelineSection />
      <SkillsSection />
      <CertificationsSection />
      <EducationSection />

      {/* Placeholder sections: automatically hidden while data in src/data/site.ts is empty or TODO */}
      <MyStorySection />
      <BeyondWorkSection />
      <TestimonialsSection />
      <AskTanviPlaceholder />

      <ContactSection />
    </>
  );
}
