"use client";

import Image from "next/image";
import { Send } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion";

/**
 * Founder photos and social links (names and roles live in translations).
 * Order: 1. Ebisa Milkeso  2. Fuad Ture  3. Ebsa Sherif
 */
const founderProfiles = [
  {
    image: "/images/ebisa3.jpg",
    instagram: "https://www.instagram.com/ebop04/",
    telegram: "https://t.me/ebop04",
  },
  {
    image: "/images/fuad1.jpg",
    instagram: "https://www.instagram.com/fuadmika7/",
    telegram: "https://t.me/Fuad_t1",
  },
  {
    image: "/images/ebsa2.jpg",
    instagram: "https://www.instagram.com/ebasvt/",
    telegram: "https://t.me/EbsaVLRS_Official",
  },
];

/** Clean brand-style Instagram glyph (Lucide no longer ships brand icons). */
function InstagramGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.4" />
      <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IntroductionSection() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-transparent py-20 sm:py-24 lg:py-28 text-brand-white">
      <Container size="wide" className="relative z-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 items-center">
          {/* Left: golden "Who We Are" company introduction card */}
          <FadeIn delay={0.1} className="lg:col-span-6">
            <div className="relative rounded-2xl border border-black/90 ring-1 ring-amber-400/25 bg-gradient-to-br from-amber-500/[0.13] via-amber-950/[0.28] to-black/[0.45] p-6 sm:p-8 lg:p-10 backdrop-blur-md shadow-[0_0_28px_rgba(245,158,11,0.28),0_0_60px_rgba(251,191,36,0.14),inset_0_1px_0_rgba(251,191,36,0.28),0_20px_50px_rgba(0,0,0,0.55)]">
              <div className="flex flex-col gap-3">
                <h2 className="font-heading text-3xl font-bold tracking-tight text-brand-gold-light sm:text-4xl">
                  {t.intro.heading}
                </h2>
                <div
                  aria-hidden="true"
                  className="h-px w-20 bg-gradient-to-r from-amber-400 via-amber-300/60 to-transparent"
                />
              </div>

              <div className="mt-5 sm:mt-6 space-y-4 text-sm sm:text-[15px] lg:text-base leading-relaxed text-[#FFFFFF]">
                {t.intro.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Right: one wide black card with the three founders side by side */}
          <div className="lg:col-span-6">
            <FadeIn>
              <div className="mb-5 flex flex-col items-center gap-2 text-center">
                <span className="inline-flex items-center gap-2.5 font-heading text-lg font-semibold uppercase leading-tight tracking-[0.14em] text-brand-gold-light sm:text-xl lg:text-2xl">
                  <span className="h-2 w-2 bg-current" aria-hidden="true" />
                  {t.intro.founders.eyebrow}
                </span>
                <div
                  aria-hidden="true"
                  className="h-px w-20 bg-gradient-to-r from-amber-400 via-amber-300/60 to-transparent sm:w-24"
                />
              </div>
            </FadeIn>

            <FadeIn delay={0.08}>
              <div className="relative overflow-hidden rounded-2xl border border-amber-400/25 bg-black/60 p-3 shadow-[0_0_28px_rgba(245,158,11,0.14),0_18px_40px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(251,191,36,0.18)] backdrop-blur-md sm:p-6">
                {/* Soft golden ambience inside the black card */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-amber-500/10 blur-3xl"
                />

                <div className="relative grid grid-cols-3 divide-x divide-amber-400/15">
                  {t.intro.founders.members.map((name, index) => {
                    const profile = founderProfiles[index];

                    return (
                      <div
                        key={name}
                        className="group flex min-w-0 flex-col items-center px-1.5 py-0 sm:px-4 sm:py-2"
                      >
                        {/* Large, natural-colour portrait */}
                        <div className="relative mx-auto aspect-[4/5] w-full min-w-0 overflow-hidden rounded-md bg-brand-dark/60">
                          <Image
                            src={profile.image}
                            alt={`${name} — founder portrait`}
                            fill
                            sizes="(max-width: 1024px) 30vw, 185px"
                            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                          />
                        </div>

                        <h3 className="mt-2.5 text-center font-heading text-xs font-bold leading-tight text-brand-white sm:mt-4 sm:text-sm sm:leading-snug">
                          {name}
                        </h3>
                        <p className="mt-1 text-center text-[10px] font-medium leading-tight text-brand-gold-light/90 sm:mt-1.5 sm:text-[11px] sm:leading-snug">
                          {t.intro.founders.roles[index]}
                        </p>

                        <div className="mt-2 flex items-center justify-center gap-1 sm:mt-3 sm:gap-2">
                          {/* Opens this founder's Instagram profile in a new tab */}
                          <a
                            href={profile.instagram}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${name} on Instagram`}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-amber-400/30 bg-brand-dark/50 text-brand-gold-light transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-300/60 hover:text-amber-200 hover:shadow-[0_0_16px_rgba(245,158,11,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/50 sm:h-9 sm:w-9"
                          >
                            <InstagramGlyph className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                          </a>

                          {/* Opens this founder's Telegram profile in a new tab */}
                          <a
                            href={profile.telegram}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${name} on Telegram`}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-amber-400/30 bg-brand-dark/50 text-brand-gold-light transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-300/60 hover:text-amber-200 hover:shadow-[0_0_16px_rgba(245,158,11,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/50 sm:h-9 sm:w-9"
                          >
                            <Send className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </Container>
    </section>
  );
}
