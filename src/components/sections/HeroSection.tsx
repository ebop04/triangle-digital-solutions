"use client";

import { GMAIL_COMPOSE_URL } from "@/data/contact";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { Container } from "@/components/ui/Container";
import { Hero3DScene } from "./Hero3DScene";

export function HeroSection() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-transparent pt-14 pb-16 sm:pt-20 sm:pb-20 lg:pt-24 lg:pb-24 text-brand-white">
      <Container size="wide" className="relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="inline-flex items-center gap-2.5 rounded-full border border-amber-400/35 bg-amber-500/10 px-3.5 py-1.5 font-heading text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold-light backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-gold-light" aria-hidden="true" />
                {t.hero.eyebrow}
              </span>
            </motion.div>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-heading text-4xl font-bold leading-[1.06] sm:text-5xl xl:text-[3.75rem] text-brand-white"
            >
              {t.hero.headline}
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-xl text-base leading-relaxed text-brand-muted sm:text-lg"
            >
              {t.hero.description}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 flex flex-wrap items-center gap-4"
            >
              <a
                href="#services"
                className="group inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-amber-500 to-amber-400 px-6 font-heading text-xs font-bold text-brand-dark shadow-[0_0_28px_rgba(245,158,11,0.35)] transition-all duration-200 hover:brightness-110 hover:shadow-[0_0_36px_rgba(251,191,36,0.55)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold sm:h-12 sm:px-7 sm:text-sm"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1 sm:h-4 sm:w-4" />
              </a>

              <a
                href={GMAIL_COMPOSE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center rounded-lg border border-white/20 bg-white/[0.04] px-7 font-heading text-sm font-semibold text-brand-white backdrop-blur-md transition-all duration-200 hover:border-brand-gold hover:bg-white/[0.08] hover:text-brand-gold-light active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
              >
                {t.hero.secondaryCta}
              </a>
            </motion.div>

            {/* Official Tagline Strip with Gold Horizon Accent */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="mt-4 pt-5 relative flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-heading uppercase tracking-[0.16em] text-brand-muted"
            >
              <div
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-amber-400/70 via-white/20 to-transparent"
              />
              <span>{t.hero.baseLabel}</span>
              <span className="hidden sm:inline text-white/20">|</span>
              <span className="text-brand-gold-light">&ldquo;{t.hero.slogan}&rdquo;</span>
            </motion.div>
          </div>

          {/* Dominant Real Photography + 3D Glass Frame */}
          <div className="lg:col-span-6">
            <Hero3DScene />
          </div>
        </div>

      </Container>
    </section>
  );
}
