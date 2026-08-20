import { EducationSection } from "@/components/features/about/education-section";
import { ExperienceSection } from "@/components/features/about/experience-section";
import { SkillsSection } from "@/components/features/about/skills-section";

export default function AboutPage() {
  return (
    <>
      <ExperienceSection />
      <SkillsSection />
      <EducationSection />
    </>
  );
}