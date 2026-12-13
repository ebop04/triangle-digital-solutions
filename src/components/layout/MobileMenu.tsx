"use client";

import * as React from "react";
import Link from "next/link";
import { GMAIL_COMPOSE_URL } from "@/data/contact";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Globe } from "lucide-react";
import { mainNavigation } from "@/data/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";
import { BrandLogo } from "./BrandLogo";

export interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  pathname: string;
}

export function MobileMenu({ isOpen, onClose, pathname }: MobileMenuProps) {
  const { locale, setLocale, t } = useLanguage();
  const nav = t?.nav;

  React.useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          id="mobile-navigation"
          className="fixed top-20 right-0 bottom-0 z-50 w-1/2 overflow-hidden border-l border-white/10 bg-brand-dark/96 shadow-[-24px_0_50px_rgba(0,0,0,0.6)] backdrop-blur-2xl flex flex-col lg:hidden sm:top-24"
          role="dialog"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-wrap items-center justify-between gap-1 border-b border-white/10 px-3 py-3 min-h-20">
            <Link href="/" onClick={onClose}>
              <BrandLogo variant="dark" size="sm" />
            </Link>
          </div>

          <nav className="flex-1 overflow-y-auto overflow-x-hidden overscroll-contain px-4 py-6">
            <ul className="flex flex-col gap-2">
              {mainNavigation.map((item, idx) => {
                const isActive = pathname === item.href;
                return (
                  <motion.li
                    key={item.key}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.25 }}
                  >
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className={cn(
                        "flex items-center justify-between rounded-lg px-4 py-3.5 font-heading text-lg font-semibold transition-colors",
                        isActive
                          ? "glass-dark text-brand-gold-light border-l-2 border-brand-gold"
                          : "text-brand-white hover:bg-white/[0.05] hover:text-brand-gold-light"
                      )}
                    >
                      <span>{nav?.[item.key] ?? item.key}</span>
                      <ArrowRight className="h-4 w-4 opacity-60" />
                    </Link>
                  </motion.li>
                );
              })}
            </ul>

            <div className="mt-8 border-t border-white/10 pt-6 flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-xs font-heading uppercase tracking-widest text-brand-muted">
                  <Globe className="h-4 w-4 text-brand-gold-light" />
                  Language
                </span>
                <div
                  className="inline-flex rounded-lg border border-white/15 bg-white/[0.05] p-1"
                  role="group"
                  aria-label="Language selector"
                >
                  <button
                    type="button"
                    onClick={() => setLocale("en")}
                    className={cn(
                      "px-3 py-1.5 text-xs font-heading font-semibold rounded-md transition-colors cursor-pointer",
                      locale === "en"
                        ? "bg-gradient-to-r from-amber-500 to-amber-400 text-brand-dark"
                        : "text-brand-muted hover:text-brand-white"
                    )}
                  >
                    {nav?.switchToEnglish ?? "EN"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setLocale("am")}
                    className={cn(
                      "px-3 py-1.5 text-xs font-heading font-semibold rounded-md transition-colors cursor-pointer",
                      locale === "am"
                        ? "bg-gradient-to-r from-amber-500 to-amber-400 text-brand-dark"
                        : "text-brand-muted hover:text-brand-white"
                    )}
                  >
                    {nav?.switchToAmharic ?? "አማርኛ"}
                  </button>
                </div>
              </div>

              <a
                href={GMAIL_COMPOSE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-amber-500 to-amber-400 px-6 font-heading text-sm font-bold text-brand-dark shadow-[0_0_24px_rgba(245,158,11,0.35)] hover:brightness-110 transition-all active:scale-[0.98]"
              >
                <span>{nav?.letsTalk ?? "Let's Talk"}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
