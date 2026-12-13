"use client";

import {
  Building2,
  Code,
  Lightbulb,
  Network,
  Target,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Container } from "@/components/ui/Container";
import { FadeIn, StaggerGroup, StaggerItem } from "@/components/motion";

const differentiatorIcons: Record<string, LucideIcon> = {
  "01": Network,
  "02": Building2,
  "03": Target,
  "04": Lightbulb,
  "05": Code,
  "06": TrendingUp,
};

export function WhyTriangleSection() {
  const { t } = useLanguage();
  const { eyebrow, headline, intro, differentiators, promise } = t.whyTriangle;

  return (
    <section className="relative overflow-hidden bg-transparent py-20 sm:py-24 lg:py-28 text-brand-white">
      <Container size="wide" className="relative z-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left: introduction */}
          <FadeIn className="lg:col-span-5">
            <span className="inline-flex items-center gap-3 font-heading text-base font-semibold uppercase tracking-[0.22em] text-[#D4AF37] sm:text-lg lg:text-xl">
              <span className="h-px w-9 bg-[#D4AF37]/70" aria-hidden="true" />
              {eyebrow}
            </span>

            <h2 className="mt-5 font-heading text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
              {headline[0]}
              <br />
              <span className="text-[#FFD700]">{headline[1]}</span>
              <br />
              {headline[2]}
            </h2>

            {intro.map((paragraph, index) => (
              <p
                key={index}
                className={`mt-6 max-w-xl text-base leading-relaxed sm:text-lg ${
                  index === 0 ? "text-[#A1A1AA]" : "text-[#D4D4D4]"
                }`}
              >
                {paragraph}
              </p>
            ))}
          </FadeIn>

          {/* Right: six differentiators */}
          <div className="lg:col-span-7">
            <StaggerGroup className="grid gap-5 sm:grid-cols-2">
              {differentiators.map((item) => {
                const Icon = differentiatorIcons[item.number];
                return (
                  <StaggerItem key={item.number} className="h-full">
                    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#D4AF37]/20 bg-[#111111] p-6 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#D4AF37]/60 hover:shadow-[0_24px_60px_-24px_rgba(212,175,55,0.35)]">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      />
                      <div className="relative flex items-center gap-4">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-gradient-to-br from-[#D4AF37]/15 to-transparent">
                          <Icon
                            className="h-5 w-5 text-[#D4AF37] transition-transform duration-300 ease-out group-hover:scale-110 group-hover:text-[#FFD700]"
                            aria-hidden="true"
                          />
                        </div>
                        <div>
                          <span className="font-heading text-xs font-semibold tracking-[0.2em] text-[#D4AF37]/80">
                            {item.number}
                          </span>
                          <h3 className="mt-1 font-heading text-lg font-bold text-[#FFD700] transition-colors group-hover:text-[#FFD700]">
                            {item.title}
                          </h3>
                        </div>
                      </div>

                      <p className="relative mt-4 flex-1 text-sm leading-relaxed text-[#A1A1AA]">
                        {item.description}
                      </p>
                    </article>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>
          </div>

          {/* Our Promise */}
          <div className="lg:col-span-12 flex justify-start">
            <div className="relative w-full max-w-full overflow-hidden rounded-2xl border border-[#D4AF37]/40 bg-[#111111] px-6 py-10 sm:px-10 lg:w-fit">
              <span className="inline-flex items-center gap-3 font-heading text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
                <span className="h-px w-9 bg-[#D4AF37]/70" aria-hidden="true" />
                {promise.heading}
              </span>

              <h3 className="mt-5 max-w-3xl font-heading text-2xl font-bold leading-snug text-white sm:text-3xl">
                {promise.statement}
              </h3>

              <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#A1A1AA]">
                {promise.description}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
