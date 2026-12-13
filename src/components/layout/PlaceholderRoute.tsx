"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { NavKey } from "@/data/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";

export interface PlaceholderRouteProps {
  navKey: NavKey;
}

export function PlaceholderRoute({ navKey }: PlaceholderRouteProps) {
  const { t } = useLanguage();

  return (
    <div className="flex min-h-screen flex-col text-brand-white">
      <Header />
      <main className="flex-1 flex items-center py-24 sm:py-32">
        <Container size="narrow">
          <div className="glass-dark rounded-2xl p-8 sm:p-12 flex flex-col gap-6">
            <Badge variant="cyan" className="w-fit">
              {t.placeholderPage.badge}
            </Badge>
            <h1 className="font-heading text-3xl font-bold sm:text-5xl text-brand-white">
              {t.nav[navKey]}
            </h1>
            <p className="text-base leading-relaxed text-brand-muted sm:text-lg">
              {t.placeholderPage.subtitle}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/"
                className="inline-flex h-11 items-center gap-2 rounded-sm bg-brand-violet px-6 font-heading text-sm font-semibold text-brand-white hover:bg-brand-indigo transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>{t.placeholderPage.backHome}</span>
              </Link>
              <Link
                href="/#services"
                className="inline-flex h-11 items-center gap-2 rounded-sm border border-white/20 px-6 font-heading text-sm font-semibold text-brand-white hover:border-brand-cyan hover:text-brand-cyan transition-colors"
              >
                <span>{t.placeholderPage.exploreServices}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
