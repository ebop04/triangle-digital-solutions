import type { Metadata } from "next";
import { PageLayout } from "@/components/layout/PageLayout";
import { OurWorkSection } from "@/components/sections/OurWorkSection";

export const metadata: Metadata = {
  title: "Our Work",
};

export default function OurWorkPage() {
  return (
    <PageLayout>
      <OurWorkSection />
    </PageLayout>
  );
}
