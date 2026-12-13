import type { Metadata } from "next";
import { PageLayout } from "@/components/layout/PageLayout";
import { IndustriesSection } from "@/components/sections/IndustriesSection";

export const metadata: Metadata = {
  title: "Industries",
};

export default function IndustriesPage() {
  return (
    <PageLayout>
      <IndustriesSection />
    </PageLayout>
  );
}
