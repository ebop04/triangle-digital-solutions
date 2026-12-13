"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface StaggerGroupProps {
  children: React.ReactNode;
  staggerDelay?: number;
  className?: string;
  containerRef?: React.Ref<HTMLDivElement>;
}

export function StaggerGroup({
  children,
  staggerDelay = 0.08,
  className,
  containerRef,
}: StaggerGroupProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <div ref={containerRef} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={containerRef}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.05 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  ariaHidden,
}: {
  children: React.ReactNode;
  className?: string;
  ariaHidden?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <div className={className} aria-hidden={ariaHidden || undefined}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      aria-hidden={ariaHidden || undefined}
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
