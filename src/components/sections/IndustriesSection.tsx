"use client";

import {
  Briefcase,
  Building2,
  GraduationCap,
  Hotel,
  Rocket,
  ShoppingBag,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn, StaggerGroup, StaggerItem } from "@/components/motion";

const sectorIcons = [
  ShoppingBag,
  GraduationCap,
  Hotel,
  Briefcase,
  Building2,
  Rocket,
];

export function IndustriesSection() {
  const { t } = useLanguage();

  return (
    <section
      id="industries"
      className="relative overflow-hidden bg-transparent py-20 sm:py-24 lg:py-28 text-brand-white"
    >
      <Container size="wide" className="relative z-10">
        <FadeIn className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <SectionHeading
            eyebrow={t.industries.eyebrow}
            title={t.industries.title}
            description={t.industries.description}
            variant="dark"
          />
          <p className="max-w-xs text-xs font-medium uppercase tracking-wider text-brand-muted border-l-2 border-brand-gold pl-3">
            {t.industries.note}
          </p>
        </FadeIn>

        <StaggerGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.industries.items.map((sector, idx) => {
            const Icon = sectorIcons[idx] ?? Briefcase;
            return (
              <StaggerItem key={sector.title}>
                <div
                  style={{
                    backgroundImage:
                      "linear-gradient(180deg, rgba(10,10,10,0.68) 0%, rgba(10,10,10,0.82) 50%, rgba(10,10,10,0.94) 100%), url('/images/db.jpg')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                  className="glass-dark group relative h-full overflow-hidden rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/50"
                >
                  <div
                    aria-hidden="true"
                    className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-amber-500 via-amber-300 to-zinc-300 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/15 border border-amber-400/35 text-brand-gold-light transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-heading text-xs font-bold text-brand-muted">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 font-heading text-lg font-bold text-brand-gold-light group-hover:text-brand-gold-light transition-colors">
                    {sector.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                    {sector.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </Container>
    </section>
  );
}
