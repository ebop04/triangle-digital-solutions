import { HeroSection } from "@/components/sections/HeroSection";
import { IntroductionSection } from "@/components/sections/IntroductionSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhyTriangleSection } from "@/components/sections/WhyTriangleSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ContactCTASection } from "@/components/sections/ContactCTASection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <IntroductionSection />
      <ServicesSection />
      <WhyTriangleSection />
      <IndustriesSection />
      <ProcessSection />
      <ContactCTASection />
    </>
  );
}
