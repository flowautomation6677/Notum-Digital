import React from "react";
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "petroleum" | "navy" | "gradient" | "outline";
  glow?: boolean;
}

export function Card({
  className,
  variant = "petroleum",
  glow = false,
  children,
  ...props
}: CardProps) {
  const variantStyles = {
    petroleum: "bg-[#152027]/90 border border-white/[0.09] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]",
    navy: "bg-[#15172E]/90 border border-brand-sky/20 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]",
    gradient: "surface-notum-band text-white border border-brand-sky/30",
    outline: "bg-transparent border border-white/[0.12] text-white",
  };

  return (
    <div
      className={cn(
        "rounded-xl p-6 sm:p-8 transition-[transform,box-shadow,border-color,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] backdrop-blur-sm",
        variantStyles[variant],
        glow &&
          "hover:-translate-y-1 hover:border-brand-sky/50 hover:shadow-[0_24px_48px_-20px_rgba(0,0,0,0.8),0_0_0_1px_rgba(135,206,235,0.14)] motion-reduce:hover:translate-y-0",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("flex flex-col space-y-2 mb-4", className)} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn("font-display text-xl font-medium tracking-[-0.015em] text-white", className)}
      {...props}
    >
      {children}
    </h3>
  );
}

export function CardDescription({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("text-sm text-slate-300 leading-relaxed", className)}
      {...props}
    >
      {children}
    </p>
  );
}

export function CardContent({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("", className)} {...props}>{children}</div>;
}
