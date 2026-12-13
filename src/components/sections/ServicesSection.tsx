"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Megaphone,
  Share2,
  Smartphone,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { serviceDivisions, type ServiceKey } from "@/data/services";
import { useLanguage } from "@/context/LanguageContext";
import { Container } from "@/components/ui/Container";
import { FadeIn, StaggerGroup, StaggerItem } from "@/components/motion";

const serviceIcons: Record<ServiceKey, LucideIcon> = {
  marketing: Megaphone,
  software: Code2,
  social: Share2,
  automation: Workflow,
  mobile: Smartphone,
};

/**
 * Inverted V: the outer cards anchor the row while the centre card sits
 * highest, with cards 02 and 04 at the midpoint. Applied to the wrapper via
 * `translate` so it never fights the card's hover transform or grid sizing.
 */
const staggerOffsets = [
  "xl:translate-y-0",
  "xl:translate-y-[-16px]",
  "xl:translate-y-[-32px]",
  "xl:translate-y-[-16px]",
  "xl:translate-y-0",
];

/**
 * Continuous idle icon motion. These are CSS keyframe animations rather than
 * Framer/WAAPI transforms so they can loop infinitely on the compositor while
 * remaining cheap on mobile. Each service has its own unique rhythm.
 */
const iconIdleClass: Record<ServiceKey, string> = {
  marketing: "tds-icon-marketing",
  software: "tds-icon-software",
  social: "tds-icon-social",
  automation: "tds-icon-automation",
  mobile: "tds-icon-mobile",
};

export interface ServicesSectionProps {
  /**
   * Mobile presentation of the cards. The Home page keeps the existing
   * swipeable carousel; the standalone Services page stacks them vertically.
   */
  mobileLayout?: "carousel" | "stacked";
}

export function ServicesSection({
  mobileLayout = "carousel",
}: ServicesSectionProps) {
  const { t } = useLanguage();
  const trackRef = useRef<HTMLDivElement>(null);
  const isStackedMobile = mobileLayout === "stacked";

  const titleWords = t.services.title.trim().split(" ");
  const titleAccent = titleWords.pop() ?? "";
  const titleLead = titleWords.join(" ");

  // Two identical sets let the mobile carousel wrap without a visible jump.
  // The stacked layout only renders the five real cards.
  const carouselItems = isStackedMobile
    ? serviceDivisions.map((service, index) => ({
        service,
        index,
        isClone: false,
      }))
    : [
        ...serviceDivisions.map((service, index) => ({
          service,
          index,
          isClone: false,
        })),
        ...serviceDivisions.map((service, index) => ({
          service,
          index,
          isClone: true,
        })),
      ];

  /**
   * Mobile-only automatic carousel. The five cards are rendered twice so the
   * loop can wrap with no visible jump. Autoplay starts on mount on phones
   * (unless reduced motion is preferred) and never waits for a gesture, hover,
   * focus or observer callback.
   */
  useEffect(() => {
    // The stacked mobile layout has no horizontal track to autoplay.
    if (isStackedMobile) return;

    const track = trackRef.current;
    if (!track) return;

    const mobileQuery = window.matchMedia("(max-width: 639px)");
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const SPEED = 55; // px per second
    const GESTURE_RESUME = 2400; // quiet time after a swipe before autoplay resumes
    const MOMENTUM_RESUME = 350; // once momentum scrolling stops, take over quickly
    const SAFETY_RESUME = 6000; // hard cap so a lost pointerup can never freeze playback
    const MEASURE_RETRY = 500; // throttle failed cycle measurements

    let frame = 0;
    let lastTime = 0;
    let lastMeasureAt = 0;
    let cycleWidth = 0;
    // Autoplay keeps its own fractional position. Some mobile browsers round
    // scrollLeft to whole pixels, which would swallow a sub-pixel step and
    // leave the row visibly frozen.
    let autoplayPos = 0;
    let needsSeed = true;
    let userPaused = false;
    let autoEnabled = false;
    let scrollListening = false;
    let viewportWidth = window.innerWidth;
    let resumeTimer: number | undefined;
    let watchdog: number | undefined;

    const measureCycle = () => {
      lastMeasureAt = performance.now();
      cycleWidth = 0;
      if (!mobileQuery.matches) return;

      const firstClone = track.children[serviceDivisions.length] as
        | HTMLElement
        | undefined;
      if (!firstClone) return;
      if (window.getComputedStyle(firstClone).display === "none") return;

      const trackRect = track.getBoundingClientRect();
      const cloneRect = firstClone.getBoundingClientRect();
      const width = cloneRect.left - trackRect.left + track.scrollLeft;

      if (Number.isFinite(width) && width > 0) cycleWidth = width;
    };

    const applyWrap = () => {
      if (!cycleWidth || userPaused) return;
      const x = track.scrollLeft;
      if (x >= cycleWidth || x < 0) {
        // Both copies are identical, so re-basing the scroll position by one
        // full cycle is visually seamless.
        track.scrollLeft = ((x % cycleWidth) + cycleWidth) % cycleWidth;
      }
    };

    const canRun = () => autoEnabled && !userPaused && !document.hidden;

    const tick = (now: number) => {
      frame = 0;

      if (!canRun()) {
        lastTime = 0;
        needsSeed = true;
        return;
      }

      if (needsSeed) {
        needsSeed = false;
        autoplayPos = track.scrollLeft;
        lastTime = now;
        frame = window.requestAnimationFrame(tick);
        return;
      }

      // Cap a single step so a stalled frame cannot skip across the row, but
      // keep the cap generous enough that low-frame-rate phones still advance
      // at the full speed instead of slowing down.
      const elapsed = Math.min(now - lastTime, 250);
      lastTime = now;
      // Never force layout every frame: retry a failed measurement at a low
      // frequency instead.
      if (!cycleWidth && now - lastMeasureAt > MEASURE_RETRY) measureCycle();

      autoplayPos += (elapsed / 1000) * SPEED;
      if (cycleWidth > 0) {
        autoplayPos = ((autoplayPos % cycleWidth) + cycleWidth) % cycleWidth;
      }
      // Writing a float position every frame keeps the motion smooth even when
      // the browser stores scrollLeft as an integer.
      track.scrollLeft = autoplayPos;
      frame = window.requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
      lastTime = 0;
      needsSeed = true;
    };

    const startLoop = () => {
      if (!autoEnabled) return;
      if (!cycleWidth) measureCycle();
      if (!frame && canRun()) {
        lastTime = 0;
        needsSeed = true;
        frame = window.requestAnimationFrame(tick);
      }
    };

    const scheduleResume = (delay: number) => {
      if (resumeTimer) window.clearTimeout(resumeTimer);
      resumeTimer = window.setTimeout(() => {
        userPaused = false;
        lastTime = 0;
        needsSeed = true;
        if (scrollListening) {
          track.removeEventListener("scroll", onScroll);
          scrollListening = false;
        }
        applyWrap();
        startLoop();
      }, delay);
    };

    const syncMode = () => {
      const wasAutoEnabled = autoEnabled;
      // Mobile autoplay is disabled when the visitor prefers reduced motion.
      autoEnabled = mobileQuery.matches && !reducedQuery.matches;
      measureCycle();

      if (autoEnabled) {
        // Autoplay begins immediately — no observer, hover, focus or gesture
        // is required to start it.
        if (!userPaused) applyWrap();
        lastTime = 0;
        needsSeed = true;
        startLoop();
        if (userPaused) scheduleResume(GESTURE_RESUME);
      } else {
        stopLoop();
        if (wasAutoEnabled && !mobileQuery.matches) track.scrollLeft = 0;
        userPaused = false;
        if (scrollListening) {
          track.removeEventListener("scroll", onScroll);
          scrollListening = false;
        }
        if (resumeTimer) {
          window.clearTimeout(resumeTimer);
          resumeTimer = undefined;
        }
      }
    };

    const holdForInteraction = () => {
      userPaused = true;
      stopLoop();
      // Only listen for scrolls while a gesture is in progress: during
      // autoplay these events would fire 60x/second with nothing to do.
      if (!scrollListening) {
        track.addEventListener("scroll", onScroll, { passive: true });
        scrollListening = true;
      }
      // Always schedule a wake-up, even if the matching pointerup/touchend is
      // never delivered (finger leaves the row, focus moves, etc.).
      scheduleResume(SAFETY_RESUME);
    };

    const releaseInteraction = () => {
      if (!userPaused) return;
      // Let touch momentum finish, then resume automatically.
      scheduleResume(GESTURE_RESUME);
    };

    const onScroll = () => {
      // While the visitor is swiping, every scroll event means the row is
      // still coasting. Wait for the momentum to stop before autoplay resumes.
      if (userPaused) scheduleResume(MOMENTUM_RESUME);
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        lastTime = 0;
        startLoop();
      }
    };

    // Mobile browsers fire `resize` when the address bar collapses during
    // vertical scrolling. Only react when the width (and therefore the card
    // cycle) actually changes, so page scrolling cannot force a re-measure.
    const onResize = () => {
      if (window.innerWidth === viewportWidth) return;
      viewportWidth = window.innerWidth;
      syncMode();
    };

    track.addEventListener("touchstart", holdForInteraction, { passive: true });
    track.addEventListener("touchend", releaseInteraction, { passive: true });
    track.addEventListener("touchcancel", releaseInteraction, { passive: true });
    track.addEventListener("pointerdown", holdForInteraction);
    track.addEventListener("pointerup", releaseInteraction);
    track.addEventListener("pointercancel", releaseInteraction);
    track.addEventListener("pointerleave", releaseInteraction);
    track.addEventListener("wheel", holdForInteraction, { passive: true });
    track.addEventListener("wheel", releaseInteraction, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("resize", onResize);

    // iOS 13 has no MediaQueryList.addEventListener; fall back to the legacy
    // listener API so an unsupported method can never abort the effect before
    // autoplay starts.
    const addMediaListener = (query: MediaQueryList, handler: () => void) => {
      if (typeof query.addEventListener === "function") {
        query.addEventListener("change", handler);
        return () => query.removeEventListener("change", handler);
      }
      if (typeof query.addListener === "function") {
        query.addListener(handler);
        return () => query.removeListener(handler);
      }
      return () => {};
    };

    const removeMobileListener = addMediaListener(mobileQuery, syncMode);
    const removeReducedListener = addMediaListener(reducedQuery, syncMode);

    // Fail-safe: if the frame loop is ever stopped while autoplay should be
    // running (lost event, browser quirk), start it again.
    watchdog = window.setInterval(() => {
      if (autoEnabled && !userPaused && !document.hidden && !frame) {
        startLoop();
      }
    }, 1500);

    syncMode();

    return () => {
      stopLoop();
      if (resumeTimer) window.clearTimeout(resumeTimer);
      if (watchdog) window.clearInterval(watchdog);
      track.removeEventListener("touchstart", holdForInteraction);
      track.removeEventListener("touchend", releaseInteraction);
      track.removeEventListener("touchcancel", releaseInteraction);
      track.removeEventListener("pointerdown", holdForInteraction);
      track.removeEventListener("pointerup", releaseInteraction);
      track.removeEventListener("pointercancel", releaseInteraction);
      track.removeEventListener("pointerleave", releaseInteraction);
      track.removeEventListener("wheel", holdForInteraction);
      track.removeEventListener("wheel", releaseInteraction);
      if (scrollListening) {
        track.removeEventListener("scroll", onScroll);
        scrollListening = false;
      }
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("resize", onResize);
      removeMobileListener();
      removeReducedListener();
    };
  }, [isStackedMobile]);

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-transparent py-20 text-brand-white sm:py-24 lg:py-28"
    >
      <Container size="wide" className="relative z-10">
        <FadeIn className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-3 font-heading text-base font-semibold uppercase tracking-[0.22em] text-[#D4AF37] sm:text-lg lg:text-xl">
              <span className="h-px w-9 bg-[#D4AF37]/70" aria-hidden="true" />
              {t.services.eyebrow}
            </span>

            <h2 className="mt-5 font-heading text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
              {titleLead}{" "}
              <span className="text-[#FFD700]">{titleAccent}</span>
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              {t.services.description}
            </p>
          </div>

          <div className="hidden shrink-0 items-center gap-3 pb-2 lg:flex">
            <span className="font-heading text-xs font-semibold tracking-[0.2em] text-[#D4AF37]/80">
              01
            </span>
            <span className="relative h-px w-28 bg-[#D4AF37]/25" aria-hidden="true">
              <span className="absolute inset-y-0 left-0 w-10 bg-[#D4AF37]" />
            </span>
            <span className="font-heading text-xs font-semibold tracking-[0.2em] text-[#D4AF37]/80">
              05
            </span>
          </div>
        </FadeIn>

        <StaggerGroup
          containerRef={trackRef}
          className={`tds-services-track mt-14 flex gap-5 pt-2 pb-10 ${
            isStackedMobile
              ? "flex-col sm:flex-row sm:snap-x sm:snap-mandatory sm:overflow-x-auto"
              : "snap-x snap-mandatory overflow-x-auto"
          } [scrollbar-color:rgba(212,175,55,0.35)_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:h-1 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#D4AF37]/35 lg:gap-6 xl:grid xl:grid-cols-5 xl:snap-none xl:overflow-visible xl:pt-0 xl:pb-0`}
        >
          {carouselItems.map(({ service, index, isClone }) => {
            const copy = t.services.items[service.key];
            const Icon = serviceIcons[service.key];

            return (
              <StaggerItem
                key={`${isClone ? "clone" : "card"}-${service.key}`}
                ariaHidden={isClone}
                className={`${isClone ? "tds-carousel-clone " : ""}tds-glow-host relative ${
                  isStackedMobile
                    ? "w-full sm:h-full sm:w-[340px] sm:shrink-0 sm:snap-start lg:w-[300px] xl:w-auto"
                    : "h-full w-[86vw] shrink-0 snap-start sm:w-[340px] lg:w-[300px] xl:w-auto"
                } ${staggerOffsets[index] ?? ""}`}
              >
                {/* Permanent golden under-card light — identical on every card */}
                <span
                  aria-hidden="true"
                  className="tds-card-glow pointer-events-none absolute inset-x-4 -bottom-6 h-20 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,215,0,0.26)_0%,rgba(212,175,55,0.18)_38%,rgba(212,175,55,0.06)_64%,transparent_80%)]"
                />

                <article
                  style={{
                    animationDuration: `${8.5 + index * 0.85}s, 7s`,
                    animationDelay: `${-(index * 1.3)}s, 0s`,
                    backgroundImage:
                      "linear-gradient(180deg, rgba(10,10,10,0.68) 0%, rgba(10,10,10,0.82) 50%, rgba(10,10,10,0.94) 100%), url('/images/db.jpg')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                  className="tds-service-card group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#D4AF37]/70 bg-[#111111] p-5 shadow-[inset_0_1px_0_rgba(212,175,55,0.28),0_20px_48px_-28px_rgba(212,175,55,0.26),0_0_30px_-22px_rgba(212,175,55,0.38)] transition-[translate,border-color,box-shadow] duration-300 ease-out hover:-translate-y-2 hover:border-[#D4AF37]/85 hover:shadow-[inset_0_1px_0_rgba(212,175,55,0.36),0_24px_56px_-26px_rgba(212,175,55,0.34),0_0_40px_-18px_rgba(212,175,55,0.48)] sm:p-6"
                >
                  {/* Ambient lighting and framing details */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/80 to-transparent opacity-100 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-0 h-10 w-10 border-t border-[#D4AF37]/60 transition-colors duration-300 group-hover:border-[#D4AF37]/80 ${
                      index % 2 === 0
                        ? "left-0 rounded-tl-2xl border-l"
                        : "right-0 rounded-tr-2xl border-r"
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute bottom-0 h-10 w-10 border-b border-[#D4AF37]/60 transition-colors duration-300 group-hover:border-[#D4AF37]/80 ${
                      index % 2 === 0
                        ? "right-0 rounded-br-2xl border-r"
                        : "left-0 rounded-bl-2xl border-l"
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    style={{
                      animationDuration: `${9 + index * 1.2}s`,
                      animationDelay: `${-(index * 1.7)}s`,
                    }}
                    className={`tds-service-sheen pointer-events-none absolute -top-14 h-32 w-32 rounded-full bg-[#D4AF37]/[0.06] blur-2xl transition-colors duration-500 group-hover:bg-[#D4AF37]/[0.12] ${
                      index % 2 === 0 ? "-left-14" : "-right-14"
                    }`}
                  />

                  {/* Icon + index */}
                  <div className="relative flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF37]/40 bg-gradient-to-br from-[#D4AF37]/15 to-transparent text-[#D4AF37] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-[scale,border-color,background-color] duration-300 group-hover:scale-110 group-hover:border-[#D4AF37]/75 group-hover:from-[#D4AF37]/25">
                      <span className={`tds-service-icon ${iconIdleClass[service.key]}`}>
                        <Icon
                          className="h-7 w-7 text-[#D4AF37] transition-colors duration-300 group-hover:text-[#FFD700]"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </span>
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <span
                        className="h-1 w-1 rotate-45 bg-[#D4AF37]/70"
                        aria-hidden="true"
                      />
                      <span className="font-heading text-xs font-semibold tracking-[0.2em] text-[#A1A1AA]">
                        {service.number}
                      </span>
                    </div>
                  </div>

                  <h3 className="relative mt-6 font-heading text-[1.05rem] font-bold leading-snug text-brand-gold-light">
                    {copy.title}
                  </h3>

                  <span
                    aria-hidden="true"
                    className="relative mt-4 block h-px w-8 bg-[#D4AF37]/50 transition-all duration-300 group-hover:w-14 group-hover:bg-[#FFD700]"
                  />

                  <p className="relative mt-4 flex-1 text-[0.8rem] leading-[1.65] text-[#A1A1AA]">
                    {copy.description}
                  </p>

                  <Link
                    href={service.slug}
                    tabIndex={isClone ? -1 : undefined}
                    className="group/link relative mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-[#D4AF37]/40 px-4 py-2 font-heading text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-[#FFD700] transition-colors duration-300 hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111111]"
                  >
                    <span>{t.services.learnMore}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover/link:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </Container>
    </section>
  );
}
