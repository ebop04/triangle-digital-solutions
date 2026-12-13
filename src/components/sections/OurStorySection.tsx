"use client";

import { useLanguage } from "@/context/LanguageContext";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion";

/**
 * "Our Story" card shown on the About page between Who We Are and Why Triangle.
 * The card shell intentionally reuses the Who We Are card styling.
 */
export function OurStorySection() {
  const { t } = useLanguage();
  const { heading, tagline, paragraphs, closing } = t.ourStory;

  return (
    <section className="relative overflow-hidden bg-transparent pb-20 pt-8 sm:pb-24 sm:pt-10 lg:pb-28 lg:pt-12 text-brand-white">
      <Container size="wide" className="relative z-10">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Right-aligned card, matching the Who We Are card width */}
          <FadeIn delay={0.1} className="lg:col-span-6 lg:col-start-4">
            <div className="relative rounded-2xl border border-black/90 ring-1 ring-amber-400/25 bg-gradient-to-br from-amber-500/[0.13] via-amber-950/[0.28] to-black/[0.45] p-6 sm:p-8 lg:p-10 backdrop-blur-md shadow-[0_0_28px_rgba(245,158,11,0.28),0_0_60px_rgba(251,191,36,0.14),inset_0_1px_0_rgba(251,191,36,0.28),0_20px_50px_rgba(0,0,0,0.55)]">
              <div className="flex flex-col gap-3">
                <h2 className="font-heading text-3xl font-bold tracking-tight text-brand-gold-light sm:text-4xl">
                  {heading}
                </h2>
                <div
                  aria-hidden="true"
                  className="h-px w-20 bg-gradient-to-r from-amber-400 via-amber-300/60 to-transparent"
                />
              </div>

              <p className="mt-5 font-heading text-lg font-semibold leading-snug text-[#FFD700] sm:text-xl">
                {tagline}
              </p>

              <div className="mt-5 sm:mt-6 space-y-4 text-sm sm:text-[15px] lg:text-base leading-relaxed text-[#FFFFFF]">
                {paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <p className="mt-6 border-t border-amber-400/20 pt-5 font-heading text-base font-semibold leading-relaxed text-[#FFD700] sm:text-lg">
                {closing}
              </p>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
