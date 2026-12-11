"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import { cn } from "@/lib/utils";

export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;
export const MOTION_EASE_CURTAIN = [0.16, 1, 0.3, 1] as const;

export const MOTION_VIEWPORT = {
  once: true,
  amount: 0.14 as const,
};

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  y?: number;
  scale?: number;
  amount?: number | "some" | "all";
}

/**
 * Entrada expressiva ao rolar a página (fade + subida suave + leve escala).
 * Anima apenas opacity e transform (translateY / scale), disparando uma única vez.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  duration = 0.65,
  y = 26,
  scale = 0.97,
  amount = 0.14,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y, scale }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount }}
      transition={{
        duration: prefersReducedMotion ? 0 : duration,
        delay: prefersReducedMotion ? 0 : delay,
        ease: MOTION_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGroupProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  delayChildren?: number;
  amount?: number | "some" | "all";
}

/**
 * Container para entrada escalonada em cascata de blocos, títulos ou cards.
 */
export function StaggerGroup({
  children,
  className,
  staggerDelay = 0.09,
  delayChildren = 0.05,
  amount = "some",
}: StaggerGroupProps) {
  const prefersReducedMotion = useReducedMotion();

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : staggerDelay,
        delayChildren: prefersReducedMotion ? 0 : delayChildren,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial={prefersReducedMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
  y?: number;
  scale?: number;
  duration?: number;
}

/**
 * Item filho de StaggerGroup. Anima opacity, translateY e leve scale.
 */
export function StaggerItem({
  children,
  className,
  y = 24,
  scale = 0.97,
  duration = 0.6,
}: StaggerItemProps) {
  const prefersReducedMotion = useReducedMotion();

  const itemVariants: Variants = {
    hidden: prefersReducedMotion
      ? { opacity: 1, y: 0, scale: 1 }
      : { opacity: 0, y, scale },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: prefersReducedMotion ? 0 : duration,
        ease: MOTION_EASE,
      },
    },
  };

  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
}

interface HeroEntranceProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  delayChildren?: number;
}

/**
 * Entrada em cascata acima da dobra para o conteúdo do Hero.
 */
export function HeroEntrance({
  children,
  className,
  staggerDelay = 0.08,
  delayChildren = 0.04,
}: HeroEntranceProps) {
  const prefersReducedMotion = useReducedMotion();

  const variants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : staggerDelay,
        delayChildren: prefersReducedMotion ? 0 : delayChildren,
      },
    },
  };

  return (
    <motion.div
      variants={variants}
      initial={prefersReducedMotion ? false : "hidden"}
      animate="visible"
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface HeroItemProps {
  children: React.ReactNode;
  className?: string;
  y?: number;
  scale?: number;
  duration?: number;
}

/**
 * Item filho de HeroEntrance com subida suave e leve escala.
 */
export function HeroItem({
  children,
  className,
  y = 20,
  scale = 0.98,
  duration = 0.62,
}: HeroItemProps) {
  const prefersReducedMotion = useReducedMotion();

  const variants: Variants = {
    hidden: prefersReducedMotion
      ? { opacity: 1, y: 0, scale: 1 }
      : { opacity: 0, y, scale },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: prefersReducedMotion ? 0 : duration,
        ease: MOTION_EASE,
      },
    },
  };

  return (
    <motion.div variants={variants} className={className}>
      {children}
    </motion.div>
  );
}

interface ParallaxLayerProps {
  children: React.ReactNode;
  className?: string;
  offset?: number;
}

/**
 * Camada de parallax vertical sutil ligada ao scroll (anima apenas transform translateY).
 * Desabilitada automaticamente com prefers-reduced-motion.
 */
export function ParallaxLayer({
  children,
  className,
  offset = 36,
}: ParallaxLayerProps) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-offset, offset]
  );

  return (
    <div ref={ref} className={cn("relative", className)}>
      <motion.div style={{ y }} className="relative w-full h-full will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

interface CurtainRevealProps {
  children: React.ReactNode;
  className?: string;
  direction?: "up" | "left" | "right";
  delay?: number;
  duration?: number;
  amount?: number | "some" | "all";
}

/**
 * Revelação editorial em cortina via clip-path combinada com opacity e leve escala.
 * Executa uma única vez ao entrar na tela e respeita prefers-reduced-motion.
 */
export function CurtainReveal({
  children,
  className,
  direction = "up",
  delay = 0,
  duration = 0.85,
  amount = 0.08,
}: CurtainRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, { once: true, amount });

  const hiddenClip =
    direction === "left"
      ? "inset(0% 100% 0% 0%)"
      : direction === "right"
        ? "inset(0% 0% 0% 100%)"
        : "inset(16% 0% 0% 0%)";

  const hiddenState = {
    clipPath: hiddenClip,
    opacity: 0.25,
    y: direction === "up" ? 18 : 0,
    scale: 0.985,
  };

  const visibleState = {
    clipPath: "inset(0% 0% 0% 0%)",
    opacity: 1,
    y: 0,
    scale: 1,
  };

  return (
    <div ref={containerRef} className={className}>
      <motion.div
        initial={prefersReducedMotion ? false : hiddenState}
        animate={prefersReducedMotion || isInView ? visibleState : hiddenState}
        transition={{
          duration: prefersReducedMotion ? 0 : duration,
          delay: prefersReducedMotion ? 0 : delay,
          ease: MOTION_EASE_CURTAIN,
        }}
        className="relative w-full h-full"
      >
        {children}
      </motion.div>
    </div>
  );
}

interface EditorialPhotoProps {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  aspectClassName?: string;
  sizes?: string;
  priority?: boolean;
  parallaxOffset?: number;
  direction?: "up" | "left" | "right";
  delay?: number;
  showCorners?: boolean;
  showBrandMark?: boolean;
  overlayTone?: "petroleum" | "navy" | "subtle";
  children?: React.ReactNode;
}

/**
 * Moldura fotográfica editorial da Notum:
 * - Revelação em cortina (clip-path) ao entrar na tela
 * - Acomodação suave de escala na foto + micro-zoom no hover
 * - Parallax vertical sutil ligado ao scroll (transform-only)
 * - Tratamento cromático coerente com petróleo #18242A e navy #191A34
 */
export function EditorialPhoto({
  src,
  alt,
  className,
  imageClassName,
  aspectClassName = "aspect-[16/10]",
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px",
  priority = false,
  parallaxOffset = 22,
  direction = "up",
  delay = 0.06,
  showCorners = true,
  showBrandMark = false,
  overlayTone = "petroleum",
  children,
}: EditorialPhotoProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.08 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-parallaxOffset, parallaxOffset]
  );

  const hiddenClip =
    direction === "left"
      ? "inset(0% 100% 0% 0%)"
      : direction === "right"
        ? "inset(0% 0% 0% 100%)"
        : "inset(14% 0% 0% 0%)";

  const hiddenFrameState = {
    clipPath: hiddenClip,
    opacity: 0.2,
    scale: 0.985,
  };

  const visibleFrameState = {
    clipPath: "inset(0% 0% 0% 0%)",
    opacity: 1,
    scale: 1,
  };

  const overlayClass =
    overlayTone === "navy"
      ? "bg-gradient-to-tr from-[#0E1324]/85 via-[#18242A]/35 to-[#87CEEB]/10"
      : overlayTone === "subtle"
        ? "bg-gradient-to-t from-[#0D151B]/75 via-[#18242A]/20 to-transparent"
        : "bg-gradient-to-t from-[#0D151B]/85 via-[#18242A]/30 to-[#191A34]/20";

  return (
    <div ref={containerRef} className={cn("relative group", className)}>
      <motion.div
        initial={prefersReducedMotion ? false : hiddenFrameState}
        animate={prefersReducedMotion || isInView ? visibleFrameState : hiddenFrameState}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.9,
          delay: prefersReducedMotion ? 0 : delay,
          ease: MOTION_EASE_CURTAIN,
        }}
        className={cn(
          "relative w-full overflow-hidden rounded-2xl border border-white/[0.11] bg-[#0D151B] shadow-[0_28px_64px_-24px_rgba(0,0,0,0.85)]",
          aspectClassName
        )}
      >
        {/* Camada de imagem com parallax suave e acomodação de escala */}
        <motion.div
          style={{ y: parallaxY }}
          initial={prefersReducedMotion ? false : { scale: 1.14 }}
          animate={prefersReducedMotion || isInView ? { scale: 1.07 } : { scale: 1.14 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 1.1,
            delay: prefersReducedMotion ? 0 : delay,
            ease: MOTION_EASE_CURTAIN,
          }}
          className="absolute -inset-y-6 inset-x-0 will-change-transform"
        >
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes}
            className={cn(
              "object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:group-hover:scale-100",
              imageClassName
            )}
          />
        </motion.div>

        {/* Tratamento cromático petróleo/navy */}
        <div className={cn("absolute inset-0 pointer-events-none", overlayClass)} aria-hidden="true" />

        {/* Borda interna luminosa sutil */}
        <div
          className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/[0.08] group-hover:ring-brand-sky/30 transition-colors duration-300 pointer-events-none"
          aria-hidden="true"
        />

        {/* Cantoneiras técnicas da marca */}
        {showCorners && (
          <>
            <span
              className="absolute top-3 left-3 w-3.5 h-3.5 border-t border-l border-brand-sky/60 pointer-events-none z-10"
              aria-hidden="true"
            />
            <span
              className="absolute top-3 right-3 w-3.5 h-3.5 border-t border-r border-brand-sky/60 pointer-events-none z-10"
              aria-hidden="true"
            />
            <span
              className="absolute bottom-3 left-3 w-3.5 h-3.5 border-b border-l border-white/25 pointer-events-none z-10"
              aria-hidden="true"
            />
            <span
              className="absolute bottom-3 right-3 w-3.5 h-3.5 border-b border-r border-white/25 pointer-events-none z-10"
              aria-hidden="true"
            />
          </>
        )}

        {/* Assinatura óptica discreta do símbolo N */}
        {showBrandMark && (
          <div
            className="absolute top-3.5 right-3.5 w-8 h-8 rounded-lg bg-[#0D151B]/75 backdrop-blur-md border border-brand-sky/30 flex items-center justify-center p-1.5 pointer-events-none z-10"
            aria-hidden="true"
          >
            <div className="relative w-full h-full">
              <Image
                src="/brand/logo/simbolo-fundo-escuro.png"
                alt=""
                fill
                sizes="24px"
                className="object-contain"
              />
            </div>
          </div>
        )}

        {children}
      </motion.div>
    </div>
  );
}

interface CountUpProps {
  to: number;
  from?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  decimalSeparator?: string;
  duration?: number;
  className?: string;
}

/**
 * Contagem numérica animada ao entrar na tela.
 * Suporta decimais em pt-BR (ex.: 5,0), prefixos (+15, +35) e sufixos (7+, 100%).
 * Respeita prefers-reduced-motion e preserva o valor final acessível para leitores de tela.
 */
export function CountUp({
  to,
  from = 0,
  prefix = "",
  suffix = "",
  decimals = 0,
  decimalSeparator = ",",
  duration = 1.25,
  className,
}: CountUpProps) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });

  const formatNumber = (val: number) => {
    const fixed = val.toFixed(decimals);
    return decimals > 0 ? fixed.replace(".", decimalSeparator) : fixed;
  };

  const finalLabel = `${prefix}${formatNumber(to)}${suffix}`;
  const [displayValue, setDisplayValue] = useState<string>(finalLabel);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayValue(finalLabel);
      return;
    }

    if (!isInView || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    setDisplayValue(`${prefix}${formatNumber(from)}${suffix}`);

    const controls = animate(from, to, {
      duration,
      ease: MOTION_EASE,
      onUpdate: (latest) => {
        setDisplayValue(`${prefix}${formatNumber(latest)}${suffix}`);
      },
      onComplete: () => {
        setDisplayValue(finalLabel);
      },
    });

    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isInView, prefersReducedMotion, to, from, duration, finalLabel]);

  return (
    <span ref={ref} className={cn("tabular-nums inline-block", className)}>
      <span className="sr-only">{finalLabel}</span>
      <span aria-hidden="true">{prefersReducedMotion ? finalLabel : displayValue}</span>
    </span>
  );
}

interface SectionDividerRevealProps {
  className?: string;
}

/**
 * Linha divisória técnica que se expande a partir do centro ao entrar na tela (transform scaleX).
 */
export function SectionDividerReveal({ className }: SectionDividerRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.9,
        ease: MOTION_EASE,
      }}
      style={{ transformOrigin: "center" }}
      className={cn("notum-hairline w-full will-change-transform", className)}
      aria-hidden="true"
    />
  );
}

interface TimelineProgressLineProps {
  className?: string;
}

/**
 * Linha de progresso horizontal para timelines (anima scaleX ao entrar na tela).
 */
export function TimelineProgressLine({ className }: TimelineProgressLineProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { scaleX: 0, opacity: 0.2 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 1.05,
        delay: prefersReducedMotion ? 0 : 0.15,
        ease: MOTION_EASE,
      }}
      style={{ transformOrigin: "left center" }}
      className={cn(
        "h-px bg-gradient-to-r from-brand-sky/75 via-brand-sky/35 to-brand-sky/80 will-change-transform",
        className
      )}
      aria-hidden="true"
    />
  );
}

/**
 * Barra fina de progresso de leitura acoplada ao topo/header (transform scaleX apenas).
 */
export function ScrollProgressHairline({ className }: { className?: string }) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  if (prefersReducedMotion) return null;

  return (
    <motion.div
      style={{ scaleX: scrollYProgress, transformOrigin: "left center" }}
      className={cn(
        "pointer-events-none h-[2px] w-full bg-gradient-to-r from-brand-sky/40 via-brand-sky to-[#BFE8F9] will-change-transform",
        className
      )}
      aria-hidden="true"
    />
  );
}
