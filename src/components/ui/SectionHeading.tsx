import { cn } from "@/lib/utils";
import type { ThemeVariant } from "@/types";

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  variant?: ThemeVariant;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  variant = "dark",
  className,
}: SectionHeadingProps) {
  const isDark = variant === "dark";

  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" ? "mx-auto max-w-3xl text-center items-center" : "max-w-3xl",
        className
      )}
    >
      {eyebrow && (
        <span
          className={cn(
            "inline-flex items-center gap-2 font-heading text-base font-semibold uppercase tracking-[0.2em] sm:text-lg lg:text-xl",
            isDark ? "text-brand-gold-light" : "text-brand-violet"
          )}
        >
          <span className="h-1.5 w-1.5 bg-current" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          "font-heading text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl",
          isDark ? "text-brand-white" : "text-brand-ink"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "text-base leading-relaxed sm:text-lg",
            isDark ? "text-brand-muted" : "text-slate-600"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
