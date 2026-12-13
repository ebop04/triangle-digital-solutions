"use client";

import * as React from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { Sparkles } from "lucide-react";

export function Hero3DScene() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = React.useRef<HTMLDivElement>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const [videoFailed, setVideoFailed] = React.useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 110, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 110, damping: 22 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4, 4]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [3.5, -3.5]);

  React.useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.play().catch(() => {
      // Autoplay may be deferred by browser power-saving policy
    });
  }, []);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto w-full max-w-2xl lg:max-w-none flex items-center justify-center [perspective:1200px]"
    >
      {/* Subtle Gold & Platinum Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-amber-500/20 via-amber-400/10 to-white/10 blur-2xl opacity-80"
      />

      {/* Subtle Floating 3D Spheres Behind Frame */}
      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 7.5, ease: "easeInOut" }}
        aria-hidden="true"
        className="sphere-3d-gold hidden sm:block pointer-events-none absolute -bottom-6 -left-6 h-24 w-24 rounded-full opacity-90"
      />
      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [0, 7, 0] }}
        transition={{ duration: 6.5, ease: "easeInOut" }}
        aria-hidden="true"
        className="sphere-3d-silver hidden sm:block pointer-events-none absolute -top-5 -right-4 h-12 w-12 rounded-full opacity-90"
      />

      {/* Signature Digital Pixel Trail Motif (Echoing Official Logo) */}
      <div
        aria-hidden="true"
        className="hidden sm:grid grid-cols-3 gap-1.5 pointer-events-none absolute -top-6 right-12 opacity-75"
      >
        <span className="h-2 w-2 rounded-[2px] bg-amber-400" />
        <span className="h-2 w-2 rounded-[2px] bg-zinc-300" />
        <span className="h-2 w-2 rounded-[2px] bg-amber-500/70" />
        <span className="h-2 w-2 rounded-[2px] bg-transparent" />
        <span className="h-2 w-2 rounded-[2px] bg-amber-300" />
        <span className="h-2 w-2 rounded-[2px] bg-zinc-400/70" />
      </div>

      {/* Interactive 3D Glassmorphic Video Frame */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
        }
        className="glass-dark relative w-full rounded-2xl p-2 sm:p-2.5 shadow-[0_28px_70px_rgba(0,0,0,0.85)]"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-brand-dark-elevated">
          {videoFailed ? (
            <Image
              src="/images/hero-video-poster.jpg"
              alt="Triangle Digital Solutions studio showcase"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          ) : (
            <video
              ref={videoRef}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              onError={() => setVideoFailed(true)}
              aria-label="Triangle Digital Solutions studio showcase video"
              className="h-full w-full object-cover object-center"
            >
              <source src="/videos/hero-studio.mp4?v=3" type="video/mp4" />
            </video>
          )}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-dark/75 via-transparent to-brand-dark/15"
          />

          {/* Minimal Top-Right Glass Pill */}
          <div className="hidden sm:flex absolute top-3.5 right-3.5 items-center gap-2 rounded-full border border-white/20 bg-brand-dark/75 px-3.5 py-1.5 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-gold-light" aria-hidden="true" />
            <span className="font-heading text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-white">
              Creative Studio
            </span>
          </div>

          {/* Minimal Bottom-Left Glass Pill */}
          <div className="absolute bottom-3.5 left-3.5 flex items-center gap-2.5 rounded-xl border border-amber-400/30 bg-brand-dark/80 px-4 py-2 backdrop-blur-md shadow-lg">
            <Sparkles className="h-3.5 w-3.5 text-brand-gold-light shrink-0" aria-hidden="true" />
            <span className="font-heading text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-100">
              Digital Growth · Smart Technology
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
