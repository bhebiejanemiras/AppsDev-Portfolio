import { Section } from "@/components/common/section";

const education = [
  {
    year: "2009–2016",
    level: "Elementary",
    school: "Actin Elementary School",
    details: "",
  },
  {
    year: "2016–2020",
    level: "Junior High School",
    school: "Cordova National High School",
    details: "",
  },
  {
    year: "2020–2022",
    level: "Senior High School",
    school: "Cordova National High School",
    details: "Accountancy, Business and Management (ABM) Strand",
  },
  {
    year: "2024–Present",
    level: "College • 3rd Year",
    school: "Cordova Public College",
    details: "Bachelor of Science in Information Technology (BSIT)",
  },
];

export function EducationSection() {
  return (
    <Section className="bg-[#FDF4F4] py-16 md:py-24">
      <div className="space-y-10">
        {/* Section Heading */}
        <div className="text-center">
          <p className="text-sm font-medium tracking-[0.3em] text-[#7F1416]">
            EDUCATION
          </p>

          <h2 className="mt-3 text-4xl md:text-5xl font-serif font-bold text-black">
            My Educational Journey
          </h2>
        </div>

        {/* Education Timeline */}
        <div className="max-w-3xl mx-auto">
          <div className="relative border-l-2 border-[#E8BFC2] ml-3 md:ml-6">
            {education.map((item) => (
              <div
                key={item.year}
                className="relative pl-8 pb-10 last:pb-0"
              >
                {/* Timeline Dot */}
                <div className="absolute -left-[9px] top-1 h-4 w-4 rounded-full bg-[#7F1416] border-4 border-[#FDF4F4]" />

                {/* Education Content */}
                <div>
                  <p className="text-sm font-semibold text-[#7F1416]">
                    {item.year}
                  </p>

                  <h3 className="mt-1 text-xl md:text-2xl font-serif font-bold text-black">
                    {item.level}
                  </h3>

                  <p className="mt-1 text-gray-700">
                    {item.school}
                  </p>

                  {item.details && (
                    <p className="mt-1 text-sm text-gray-600">
                      {item.details}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}