import React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "navy";
  size?: "sm" | "md" | "lg" | "xl";
  href?: string;
  target?: string;
  rel?: string;
  isExternal?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      href,
      target,
      rel,
      isExternal,
      leftIcon,
      rightIcon,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "relative overflow-hidden inline-flex items-center justify-center text-center max-w-full font-semibold tracking-[0.01em] transition-[transform,box-shadow,background-color,border-color,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[2px] active:translate-y-0 active:scale-[0.985] motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-sky focus-visible:ring-offset-2 focus-visible:ring-offset-brand-petroleum disabled:pointer-events-none disabled:opacity-50 select-none group";

    const sizeStyles = {
      sm: "text-xs px-4 py-2 min-h-[44px] lg:min-h-[38px] rounded-lg gap-1.5",
      md: "text-sm px-5 py-2.5 min-h-[44px] lg:min-h-[42px] rounded-lg gap-2",
      lg: "text-sm sm:text-[15px] px-6 sm:px-7 py-3.5 min-h-[48px] rounded-lg gap-2.5",
      xl: "text-base sm:text-[17px] px-6 sm:px-8 py-4 min-h-[52px] rounded-xl gap-3 font-bold",
    };

    const variantStyles = {
      primary:
        "bg-brand-sky text-[#0C161B] hover:bg-[#9CE0FA] active:bg-[#73BAD7] border border-[#C7EEFD]/65 shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_12px_28px_-10px_rgba(135,206,235,0.45)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_18px_38px_-10px_rgba(135,206,235,0.65)]",
      secondary:
        "bg-[#162229]/90 text-white border border-white/[0.14] hover:border-brand-sky/60 hover:bg-[#1C2C35] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_10px_24px_-14px_rgba(0,0,0,0.65)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_16px_32px_-14px_rgba(135,206,235,0.22)] active:bg-[#131E24]",
      outline:
        "bg-transparent text-brand-sky border border-brand-sky/55 hover:border-brand-sky hover:bg-brand-sky/12 hover:shadow-[0_14px_28px_-12px_rgba(135,206,235,0.35)] active:bg-brand-sky/15",
      navy:
        "bg-[#15172E] text-white border border-brand-sky/30 hover:border-brand-sky/70 hover:bg-[#1C1F3E] shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_14px_30px_-14px_rgba(0,0,0,0.75)]",
      ghost:
        "bg-transparent text-slate-300 hover:text-white hover:bg-white/[0.06] hover:translate-y-0",
    };

    const sheenSpan =
      variant !== "ghost" ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full motion-reduce:hidden"
        />
      ) : null;

    const combinedClassName = cn(
      baseStyles,
      sizeStyles[size],
      variantStyles[variant],
      className
    );

    if (href) {
      return (
        <a
          href={href}
          target={isExternal ? "_blank" : target}
          rel={isExternal ? "noopener noreferrer" : rel}
          className={combinedClassName}
        >
          {sheenSpan}
          {leftIcon && (
            <span className="relative z-10 flex-shrink-0 transition-transform duration-200 ease-out group-hover:scale-105 motion-reduce:group-hover:scale-100">
              {leftIcon}
            </span>
          )}
          <span className="relative z-10">{children}</span>
          {rightIcon && (
            <span className="relative z-10 flex-shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0">
              {rightIcon}
            </span>
          )}
        </a>
      );
    }

    return (
      <button ref={ref} className={combinedClassName} {...props}>
        {sheenSpan}
        {leftIcon && (
          <span className="relative z-10 flex-shrink-0 transition-transform duration-200 ease-out group-hover:scale-105 motion-reduce:group-hover:scale-100">
            {leftIcon}
          </span>
        )}
        <span className="relative z-10">{children}</span>
        {rightIcon && (
          <span className="relative z-10 flex-shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0">
            {rightIcon}
          </span>
        )}
      </button>
    );
  }
);

Button.displayName = "Button";
