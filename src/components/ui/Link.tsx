import NextLink, { type LinkProps as NextLinkProps } from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AppLinkProps extends NextLinkProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "editorial" | "muted";
  external?: boolean;
  withArrow?: boolean;
}

export function AppLink({
  href,
  children,
  className,
  variant = "default",
  external = false,
  withArrow = false,
  ...props
}: AppLinkProps) {
  const baseStyles = cn(
    "group inline-flex items-center gap-1.5 font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan",
    variant === "default" && "text-brand-white hover:text-brand-cyan",
    variant === "editorial" &&
      "font-heading font-semibold text-brand-cyan underline decoration-brand-cyan/40 underline-offset-4 hover:decoration-brand-cyan",
    variant === "muted" && "text-brand-muted hover:text-brand-white",
    className
  );

  if (external && typeof href === "string") {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={baseStyles}
      >
        <span>{children}</span>
        {withArrow && (
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        )}
      </a>
    );
  }

  return (
    <NextLink href={href} className={baseStyles} {...props}>
      <span>{children}</span>
      {withArrow && (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </NextLink>
  );
}
