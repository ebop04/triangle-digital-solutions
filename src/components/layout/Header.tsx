"use client";

import * as React from "react";
import Link from "next/link";
import { GMAIL_COMPOSE_URL } from "@/data/contact";
import { usePathname } from "next/navigation";
import { ArrowRight, Globe, Menu, X } from "lucide-react";
import { mainNavigation } from "@/data/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { BrandLogo } from "./BrandLogo";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { locale, setLocale, t } = useLanguage();
  const nav = t?.nav;
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [pastHero, setPastHero] = React.useState(false);
  const headerRef = React.useRef<HTMLElement>(null);
  const showLargeLogo = isHome && !pastHero;

  // The header now lives in the root layout and stays mounted across routes,
  // so reset its per-page UI state whenever the route changes.
  React.useEffect(() => {
    setMobileOpen(false);
    setScrolled(false);
    setPastHero(false);
  }, [pathname]);

  React.useEffect(() => {
    let hero: HTMLElement | null = null;
    let frame = 0;

    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 12);

      if (!isHome) {
        hero = null;
        return;
      }

      if (!hero || !hero.isConnected) {
        hero = document.querySelector<HTMLElement>("main > section");
      }

      const headerHeight = headerRef.current?.offsetHeight ?? 96;
      setPastHero(!hero || hero.getBoundingClientRect().bottom <= headerHeight);
    };

    // Coalesce scroll/resize events into a single read per animation frame so
    // scrolling stays smooth on low-powered phones.
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isHome]);

  return (
    <>
      <header
        ref={headerRef}
        className={cn(
          "sticky top-0 z-40 w-full overflow-visible border-b transition-all duration-300 backdrop-blur-2xl",
          scrolled
            ? "border-white/15 bg-brand-dark/95 shadow-[0_12px_40px_rgba(0,0,0,0.75)]"
            : "border-white/10 bg-brand-dark/85"
        )}
      >
        <Container size="wide">
          <div className="flex h-20 sm:h-24 items-center justify-between gap-4">
            {/* Official Brand Logo */}
            <Link
              href="/"
              className={cn(
                "relative z-20 shrink-0 rounded-md transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold",
                showLargeLogo
                  ? "self-start translate-y-1.5 sm:translate-y-2 lg:translate-y-2.5"
                  : "self-center"
              )}
            >
              <BrandLogo variant="dark" size={showLargeLogo ? "header" : "sm"} />
            </Link>

            {/* Desktop Navigation */}
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-1 xl:gap-2"
            >
              {mainNavigation.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    className={cn(
                      "relative px-3 py-2 text-[13px] font-medium tracking-wide transition-colors duration-200 rounded-md whitespace-nowrap",
                      "after:absolute after:bottom-1 after:left-3 after:right-3 after:h-[2px] after:origin-left after:rounded-full after:bg-gradient-to-r after:from-amber-400 after:to-amber-200 after:transition-transform after:duration-200",
                      isActive
                        ? "text-brand-white font-semibold after:scale-x-100"
                        : "text-brand-muted hover:text-brand-white after:scale-x-0 hover:after:scale-x-100"
                    )}
                  >
                    {nav?.[item.key] ?? item.key}
                  </Link>
                );
              })}
            </nav>

            {/* Right Controls */}
            <div className="flex items-center gap-3">
              {/* Glass Language Switcher */}
              <div
                className="hidden sm:inline-flex items-center rounded-lg border border-white/15 bg-white/[0.04] p-1 backdrop-blur-md"
                role="group"
                aria-label="Language switcher"
              >
                <Globe
                  className="ml-1.5 mr-1.5 h-3.5 w-3.5 text-brand-gold-light shrink-0"
                  aria-hidden="true"
                />
                <button
                  type="button"
                  onClick={() => setLocale("en")}
                  aria-pressed={locale === "en"}
                  className={cn(
                    "px-2.5 py-1 text-[11px] font-heading font-semibold rounded-md transition-all duration-200 active:scale-95 cursor-pointer",
                    locale === "en"
                      ? "bg-gradient-to-r from-amber-500 to-amber-400 text-brand-dark shadow-[0_0_14px_rgba(245,158,11,0.4)]"
                      : "text-brand-muted hover:text-brand-white"
                  )}
                >
                  {nav?.switchToEnglish ?? "EN"}
                </button>
                <button
                  type="button"
                  onClick={() => setLocale("am")}
                  aria-pressed={locale === "am"}
                  className={cn(
                    "px-2.5 py-1 text-[11px] font-heading font-semibold rounded-md transition-all duration-200 active:scale-95 cursor-pointer",
                    locale === "am"
                      ? "bg-gradient-to-r from-amber-500 to-amber-400 text-brand-dark shadow-[0_0_14px_rgba(245,158,11,0.4)]"
                      : "text-brand-muted hover:text-brand-white"
                  )}
                >
                  {nav?.switchToAmharic ?? "አማርኛ"}
                </button>
              </div>

              {/* Gold Primary CTA */}
              <a
                href={GMAIL_COMPOSE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group hidden md:inline-flex h-10 items-center gap-2 rounded-lg bg-gradient-to-r from-amber-500 to-amber-400 px-5 font-heading text-xs font-bold uppercase tracking-wider text-brand-dark shadow-[0_0_24px_rgba(245,158,11,0.3)] transition-all duration-200 hover:brightness-110 hover:shadow-[0_0_32px_rgba(251,191,36,0.5)] active:scale-[0.98] whitespace-nowrap"
              >
                <span>{nav?.letsTalk ?? "Let's Talk"}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              {/* Mobile Menu Toggle — hamburger when closed, close X when open */}
              {mobileOpen ? (
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label={nav?.menuClose ?? "Close navigation menu"}
                  aria-expanded={mobileOpen}
                  aria-controls="mobile-navigation"
                  className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-brand-white backdrop-blur-md hover:border-brand-gold hover:text-brand-gold-light transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setMobileOpen(true)}
                  aria-label={nav?.menuOpen ?? "Open navigation menu"}
                  aria-expanded={mobileOpen}
                  aria-controls="mobile-navigation"
                  className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-brand-white backdrop-blur-md hover:border-brand-gold hover:text-brand-gold-light transition-colors cursor-pointer"
                >
                  <Menu className="h-5 w-5" />
                </button>
              )}
            </div>
          </div>
        </Container>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        pathname={pathname}
      />
    </>
  );
}
