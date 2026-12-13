"use client";

import { GMAIL_COMPOSE_URL } from "@/data/contact";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion";

export interface ContactCTASectionProps {
  showContactDetails?: boolean;
}

export function ContactCTASection({
  showContactDetails = false,
}: ContactCTASectionProps) {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-transparent py-20 sm:py-24 lg:py-28 text-brand-white border-t border-white/10">
      <Container size="wide" className="relative z-10">
        <FadeIn>
          <div className="glass-dark mx-auto max-w-4xl rounded-3xl p-8 sm:p-12 lg:p-14 text-center flex flex-col items-center gap-6 border-amber-400/20">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-4 py-1 font-heading text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-light">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-gold-light" aria-hidden="true" />
              {t.cta.eyebrow}
            </span>
            <h2 className="font-heading text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl text-brand-white">
              {t.cta.headline}
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-brand-muted sm:text-lg">
              {t.cta.description}
            </p>
            <a
              href={GMAIL_COMPOSE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-2 inline-flex h-12 items-center justify-center gap-2.5 rounded-lg bg-gradient-to-r from-amber-500 to-amber-400 px-8 font-heading text-sm font-bold text-brand-dark shadow-[0_0_30px_rgba(245,158,11,0.35)] transition-all duration-200 hover:brightness-110 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
            >
              <span>{t.cta.button}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>

            {showContactDetails && (
              <div className="flex flex-col items-center gap-2 text-sm text-brand-muted sm:flex-row sm:gap-6">
                <a
                  href={`mailto:${t.footer.emailValue}`}
                  className="inline-flex max-w-full items-center gap-2 transition-colors hover:text-brand-gold-light"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-brand-gold-light"
                    aria-hidden="true"
                  />
                  <span className="break-all">{t.footer.emailValue}</span>
                </a>
                <a
                  href={`tel:${t.footer.phoneValue.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-brand-gold-light"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-brand-gold-light"
                    aria-hidden="true"
                  />
                  {t.footer.phoneValue}
                </a>
              </div>
            )}
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
