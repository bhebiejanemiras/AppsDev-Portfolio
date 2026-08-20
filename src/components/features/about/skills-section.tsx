import { Section } from "@/components/common/section";
import { SkillsCard } from "@/components/features/about/skills-card";

const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["HTML", "CSS", "JavaScript", "PHP", "Java", "C#"],
  },
  {
    title: "Frameworks & Libraries",
    skills: ["React.js", "Laravel", "Tailwind CSS", "Bootstrap"],
  },
  {
    title: "Tools & Technologies",
    skills: [
      "Git",
      "GitHub",
      "Visual Studio Code",
      "Postman",
      "Docker",
      "XAMPP",
      "Figma",
      "Canva",
    ],
  },
  {
    title: "Databases",
    skills: ["MySQL", "JSON"],
  },
];

export function SkillsSection() {
  return (
    <Section className="bg-white py-16 md:py-24">
      <div className="space-y-10">
        {/* Section Heading */}
        <div className="text-center">
          <p className="text-sm font-medium tracking-[0.3em] text-[#7F1416]">
            SKILLS
          </p>

          <h2 className="mt-3 text-4xl md:text-5xl font-serif font-bold text-black">
            Skills & Technologies
          </h2>

          <p className="mt-4 max-w-2xl mx-auto text-gray-600">
            Technologies and tools I have learned and used through my
            academic projects and experience.
          </p>
        </div>

        {/* Skill Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category) => (
            <SkillsCard
              key={category.title}
              title={category.title}
              skills={category.skills}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}