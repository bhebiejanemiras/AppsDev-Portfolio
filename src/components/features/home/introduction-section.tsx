import { NavLink } from "react-router";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/common/section";

export function IntroductionSection() {
  return (
    <Section className="bg-white py-16 md:py-24">
      <div className="max-w-3xl mx-auto text-center">
        <p className="text-sm font-medium tracking-[0.3em] text-[#7F1416] mb-4">
          INTRODUCTION
        </p>

        <h2 className="text-4xl md:text-5xl font-serif font-bold text-black">
          Hello, I'm Jane!
        </h2>

        <p className="mt-6 text-base md:text-lg leading-relaxed text-gray-700">
          An Information Technology student and Virtual Assistant with a passion for technology, 
          creativity, and continuous learning. I enjoy building modern, user-friendly websites and 
          turning ideas into clean, functional designs. My experience in both web development and virtual assistance 
          has strengthened my problem-solving, communication, and organizational skills.
        </p>

        <div className="mt-8">
          <NavLink to="/about">
            <Button className="bg-[#7F1416] hover:bg-[#5C0D0F]">
              Learn More
            </Button>
          </NavLink>
        </div>
      </div>
    </Section>
  );
}