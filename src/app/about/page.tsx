import type { Metadata } from "next";
import { PageLayout } from "@/components/layout/PageLayout";
import { IntroductionSection } from "@/components/sections/IntroductionSection";
import { OurStorySection } from "@/components/sections/OurStorySection";
import { WhyTriangleSection } from "@/components/sections/WhyTriangleSection";

export const metadata: Metadata = {
  title: "About Us",
};

export default function AboutPage() {
  return (
    <PageLayout>
      <IntroductionSection />
      <OurStorySection />
      <WhyTriangleSection />
    </PageLayout>
  );
}
