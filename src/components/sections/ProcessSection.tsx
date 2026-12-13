"use client";

import { useLanguage } from "@/context/LanguageContext";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn, StaggerGroup, StaggerItem } from "@/components/motion";

export function ProcessSection() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-transparent py-20 sm:py-24 lg:py-28 text-brand-white border-t border-white/10">
      <Container size="wide" className="relative z-10">
        <FadeIn>
          <SectionHeading
            eyebrow={t.process.eyebrow}
            title={t.process.title}
            description={t.process.description}
            variant="dark"
          />
        </FadeIn>

        <div className="relative mt-14">
          {/* Desktop glowing gold-to-silver timeline connector */}
          <div
            aria-hidden="true"
            className="hidden xl:block absolute top-11 left-8 right-8 h-[2px] bg-gradient-to-r from-amber-500 via-amber-300 to-zinc-400 opacity-45"
          />

          <StaggerGroup className="relative z-10 flex flex-wrap justify-center gap-6">
            {t.process.steps.map((step) => (
              <StaggerItem
                key={step.number}
                className="w-full sm:w-[calc(50%-0.75rem)] md:w-[calc(33.333%-1rem)] xl:w-[calc(20%-1.2rem)]"
              >
                <div className="glass-dark group h-full rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/45 flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-amber-400 font-heading text-sm font-bold text-brand-dark shadow-[0_0_20px_rgba(245,158,11,0.35)]">
                      {step.number}
                    </span>
                    <span
                      className="h-2 w-2 rounded-full bg-amber-400/50 group-hover:bg-amber-300 transition-colors"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-brand-gold-light group-hover:text-brand-gold-light transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-brand-muted">
                    {step.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </Container>
    </section>
  );
}
