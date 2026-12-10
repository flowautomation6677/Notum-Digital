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
      "relative inline-flex items-center justify-center text-center max-w-full font-semibold tracking-[0.01em] transition-[transform,box-shadow,background-color,border-color,color] duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-sky focus-visible:ring-offset-2 focus-visible:ring-offset-brand-petroleum disabled:pointer-events-none disabled:opacity-50 select-none group";

    const sizeStyles = {
      sm: "text-xs px-4 py-2 min-h-[44px] lg:min-h-[38px] rounded-lg gap-1.5",
      md: "text-sm px-5 py-2.5 min-h-[44px] lg:min-h-[42px] rounded-lg gap-2",
      lg: "text-sm sm:text-[15px] px-6 sm:px-7 py-3.5 min-h-[48px] rounded-lg gap-2.5",
      xl: "text-base sm:text-[17px] px-6 sm:px-8 py-4 min-h-[52px] rounded-xl gap-3 font-bold",
    };

    const variantStyles = {
      primary:
        "bg-brand-sky text-[#0C161B] hover:bg-[#9CE0FA] active:bg-[#73BAD7] border border-[#C7EEFD]/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_12px_28px_-10px_rgba(135,206,235,0.45)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_16px_34px_-10px_rgba(135,206,235,0.6)]",
      secondary:
        "bg-[#162229]/90 text-white border border-white/[0.14] hover:border-brand-sky/55 hover:bg-[#1C2C35] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_10px_24px_-14px_rgba(0,0,0,0.65)] active:bg-[#131E24]",
      outline:
        "bg-transparent text-brand-sky border border-brand-sky/55 hover:border-brand-sky hover:bg-brand-sky/10 hover:shadow-[0_10px_24px_-12px_rgba(135,206,235,0.3)] active:bg-brand-sky/15",
      navy:
        "bg-[#15172E] text-white border border-brand-sky/30 hover:border-brand-sky/65 hover:bg-[#1C1F3E] shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_12px_26px_-14px_rgba(0,0,0,0.7)]",
      ghost:
        "bg-transparent text-slate-300 hover:text-white hover:bg-white/[0.06] hover:translate-y-0",
    };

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
          {leftIcon && <span className="flex-shrink-0">{leftIcon}</span>}
          <span>{children}</span>
          {rightIcon && (
            <span className="flex-shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0">
              {rightIcon}
            </span>
          )}
        </a>
      );
    }

    return (
      <button ref={ref} className={combinedClassName} {...props}>
        {leftIcon && <span className="flex-shrink-0">{leftIcon}</span>}
        <span>{children}</span>
        {rightIcon && (
          <span className="flex-shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0">
            {rightIcon}
          </span>
        )}
      </button>
    );
  }
);

Button.displayName = "Button";
