import { Section } from "@/components/common/section";
import { ExperienceCard } from "@/components/features/about/experience-card";

const experiences = [
  {
    title: "Billing",
    description: "Insurance billing and claims support",
    items: [
      "Insurance Eligibility",
      "Predetermination Processing",
      "Claims Submission",
      "Appeals Processing",
      "Explanation of Benefits Review",
      "Insurance Documentation",
    ],
  },
  {
    title: "Front Desk Support",
    description: "Customer and administrative support",
    items: [
      "Answering Phone Calls",
      "Customer Communication",
      "Appointment Scheduling",
      "Calendar Coordination",
    ],
  },
  {
    title: "Back Office Support",
    description: "Administrative and documentation support",
    items: [
      "Documentation",
      "Paperwork Processing",
      "Record Management",
      "File Organization",
    ],
  },
  {
    title: "Lead Generation",
    description: "Supporting lead generation activities",
    items: [
        "Search Leads",
        "Excel Data Entry",
        "Lead List Management",
    ],
  },
];

export function ExperienceSection() {
  return (
    <Section className="bg-[#FDF4F4] py-16 md:py-24">
      <div className="space-y-10">
        {/* Section Heading */}
        <div className="text-center">
          <p className="text-sm font-medium tracking-[0.3em] text-[#7F1416]">
            EXPERIENCE
          </p>

          <h2 className="mt-3 text-4xl md:text-5xl font-serif font-bold text-black">
            What I&apos;ve Learned Through Experience
          </h2>
        </div>

        {/* Experience Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {experiences.map((experience) => (
            <ExperienceCard
              key={experience.title}
              title={experience.title}
              description={experience.description}
              items={experience.items}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}