import type { Metadata } from "next";
import { PageLayout } from "@/components/layout/PageLayout";
import { ServicesSection } from "@/components/sections/ServicesSection";

export const metadata: Metadata = {
  title: "Services",
};

export default function ServicesPage() {
  return (
    <PageLayout>
      <ServicesSection mobileLayout="stacked" />
    </PageLayout>
  );
}
