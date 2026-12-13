import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "violet" | "indigo" | "cyan" | "dark" | "light";
}

const badgeVariants: Record<NonNullable<BadgeProps["variant"]>, string> = {
  violet: "bg-amber-500/15 text-amber-300 border-amber-500/40",
  indigo: "bg-amber-400/15 text-amber-200 border-amber-400/40",
  cyan: "bg-amber-400/15 text-brand-gold-light border-amber-400/40",
  dark: "bg-white/5 text-brand-muted border-white/15",
  light: "bg-zinc-200/80 text-brand-ink border-zinc-300",
};

export function Badge({
  variant = "dark",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm border px-2.5 py-0.5 font-heading text-xs font-medium uppercase tracking-wider",
        badgeVariants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
