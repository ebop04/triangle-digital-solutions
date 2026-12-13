import type { Metadata } from "next";
import { PageLayout } from "@/components/layout/PageLayout";
import { ContactCTASection } from "@/components/sections/ContactCTASection";

export const metadata: Metadata = {
  title: "Contact Us",
};

export default function ContactPage() {
  return (
    <PageLayout>
      <ContactCTASection showContactDetails />
    </PageLayout>
  );
}
