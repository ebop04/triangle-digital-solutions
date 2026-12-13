import * as React from "react";
import { cn } from "@/lib/utils";
import type { ThemeVariant } from "@/types";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: ThemeVariant;
  interactive?: boolean;
}

export function Card({
  variant = "dark",
  interactive = false,
  className,
  children,
  ...props
}: CardProps) {
  const isDark = variant === "dark";

  return (
    <div
      className={cn(
        "rounded-sm border p-6 sm:p-8 transition-all duration-300",
        isDark
          ? "border-white/10 bg-brand-dark-elevated text-brand-white"
          : "border-slate-200 bg-brand-white text-brand-ink",
        interactive &&
          (isDark
            ? "hover:border-brand-cyan/60 hover:-translate-y-1"
            : "hover:border-brand-violet/50 hover:shadow-lg hover:-translate-y-1"),
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
