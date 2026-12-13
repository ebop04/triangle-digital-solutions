import * as React from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  withArrow?: boolean;
}

const variantClasses: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-gradient-to-r from-amber-500 to-amber-400 text-brand-dark font-bold shadow-[0_0_24px_rgba(245,158,11,0.3)] hover:brightness-110 hover:shadow-[0_0_32px_rgba(251,191,36,0.5)] focus-visible:ring-brand-gold",
  secondary:
    "bg-brand-white text-brand-dark shadow-lg hover:bg-brand-light focus-visible:ring-brand-gold",
  outline:
    "border border-white/20 bg-white/[0.05] text-brand-white backdrop-blur-md hover:border-brand-gold hover:bg-white/[0.1] hover:text-brand-gold-light focus-visible:ring-brand-gold",
  ghost:
    "bg-transparent text-current hover:bg-white/10 focus-visible:ring-brand-gold",
};

const sizeClasses: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "h-9 px-4 text-xs tracking-wider",
  md: "h-11 px-6 text-sm tracking-wide",
  lg: "h-12 px-7 text-sm tracking-wide",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      withArrow = false,
      children,
      type = "button",
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          "group inline-flex items-center justify-center gap-2 rounded-lg font-heading font-semibold transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-dark disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        {...props}
      >
        <span>{children}</span>
        {withArrow && (
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        )}
      </button>
    );
  }
);

Button.displayName = "Button";
