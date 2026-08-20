import heroImage from "@/assets/hero.png";
import { Section } from "@/components/common/section";

export function HomePageBannerSection() {
  return (
    <Section className="bg-[#7F1416] min-h-[calc(100vh-4rem)] flex items-center">
      <div className="w-full py-12 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-[0.9fr_1.1fr] items-center gap-8 md:gap-12">

          {/* Hero Image */}
          <div className="flex justify-center md:justify-center md:items-end">
            <img
              src={heroImage}
              alt="Bhebie Jane Miras"
              className="w-64 sm:w-72 md:w-80 lg:w-96 h-auto object-contain"
            />
          </div>

          {/* Hero Text */}
          <div className="text-center md:text-left">

            {/* Portfolio Title */}
            <p className="text-[#F4D6D8] text-2xl sm:text-3xl md:text-4xl font-serif tracking-[0.35em] mb-6">
              PORTFOLIO
            </p>

            {/* Name */}
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-bold text-white leading-[0.95]">
              <span className="whitespace-nowrap">BHEBIE JANE</span>
              <br />
              MIRAS
            </h1>

            {/* Description */}
            <p className="mt-8 text-lg md:text-xl text-white">
              BSIT Student
              <span className="text-[#F4D6D8] mx-2">•</span>
              Aspiring Developer
            </p>

          </div>
        </div>
      </div>
    </Section>
  );
}