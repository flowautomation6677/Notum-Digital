"use client";

import React from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;

export const MOTION_VIEWPORT = {
  once: true,
  amount: 0.12 as const,
};

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  y?: number;
  amount?: number | "some" | "all";
}

/**
 * Entrada suave ao rolar a página (fade + leve deslocamento vertical).
 * Anima apenas opacity e transform (translateY), disparando uma única vez.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  duration = 0.45,
  y = 16,
  amount = 0.12,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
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
 * Container para entrada escalonada de cards ou itens do mesmo grupo.
 * Recebe diretamente as classes de layout (grid/flex) sem alterar a estrutura visual.
 */
export function StaggerGroup({
  children,
  className,
  staggerDelay = 0.07,
  delayChildren = 0.04,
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
  duration?: number;
}

/**
 * Item filho de StaggerGroup. Anima apenas opacity e translateY.
 */
export function StaggerItem({
  children,
  className,
  y = 16,
  duration = 0.45,
}: StaggerItemProps) {
  const prefersReducedMotion = useReducedMotion();

  const itemVariants: Variants = {
    hidden: prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y },
    visible: {
      opacity: 1,
      y: 0,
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
 * Entrada discreta acima da dobra para o conteúdo do Hero.
 * Executa imediatamente no mount sem bloquear leitura nem atrasar o conteúdo principal.
 */
export function HeroEntrance({
  children,
  className,
  staggerDelay = 0.06,
  delayChildren = 0.02,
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
  duration?: number;
}

/**
 * Item filho de HeroEntrance.
 */
export function HeroItem({
  children,
  className,
  y = 12,
  duration = 0.42,
}: HeroItemProps) {
  const prefersReducedMotion = useReducedMotion();

  const variants: Variants = {
    hidden: prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y },
    visible: {
      opacity: 1,
      y: 0,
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
