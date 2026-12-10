"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Lock, ShieldCheck, KeyRound } from "lucide-react";
import { MOTION_EASE, MOTION_EASE_CURTAIN } from "@/components/ui/motion";

/**
 * Painel gráfico autoral da Notum para ilustrar controle de uso e governança
 * de certificado digital — combina fotografia de circuito criptográfico,
 * símbolo N da lupa e elementos gráficos técnicos sem inventar textos.
 */
export function ControlGovernanceVisual() {
  const prefersReducedMotion = useReducedMotion();

  const barHeights = [38, 64, 48, 82, 56, 92, 68, 76];

  return (
    <motion.div
      initial={
        prefersReducedMotion
          ? false
          : { clipPath: "inset(14% 0% 0% 0%)", opacity: 0.25, scale: 0.985 }
      }
      whileInView={{
        clipPath: "inset(0% 0% 0% 0%)",
        opacity: 1,
        scale: 1,
      }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.85,
        ease: MOTION_EASE_CURTAIN,
      }}
      className="relative w-full h-36 sm:h-40 rounded-xl overflow-hidden border border-white/[0.1] bg-[#0D151B] group"
      aria-hidden="true"
    >
      {/* Fundo fotográfico de segurança digital com tratamento navy/petróleo */}
      <Image
        src="/images/seguranca-digital.jpg"
        alt=""
        fill
        sizes="(max-width: 1024px) 100vw, 520px"
        className="object-cover opacity-35 transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:group-hover:scale-100"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0C141A]/95 via-[#131C2D]/82 to-[#0E181F]/70" />

      {/* Cantoneiras técnicas */}
      <span className="absolute top-2.5 left-2.5 w-3 h-3 border-t border-l border-brand-sky/55" />
      <span className="absolute top-2.5 right-2.5 w-3 h-3 border-t border-r border-brand-sky/55" />
      <span className="absolute bottom-2.5 left-2.5 w-3 h-3 border-b border-l border-white/20" />
      <span className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b border-r border-white/20" />

      {/* Composição gráfica: Lupa N + barras de auditoria + escudo */}
      <div className="relative z-10 h-full px-5 sm:px-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full border border-brand-sky/35 bg-[#0D161D]/85 flex items-center justify-center p-3 shadow-[0_0_28px_rgba(135,206,235,0.16)]">
            <div className="relative w-full h-full">
              <Image
                src="/brand/logo/simbolo-fundo-escuro.png"
                alt=""
                fill
                sizes="48px"
                className="object-contain"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-brand-sky/12 border border-brand-sky/30 flex items-center justify-center text-brand-sky">
              <KeyRound className="w-4 h-4" />
            </span>
            <span className="w-8 h-8 rounded-lg bg-white/[0.05] border border-white/[0.12] flex items-center justify-center text-slate-200">
              <Lock className="w-4 h-4" />
            </span>
            <span className="w-8 h-8 rounded-lg bg-brand-sky/12 border border-brand-sky/30 flex items-center justify-center text-brand-sky">
              <ShieldCheck className="w-4 h-4" />
            </span>
          </div>
        </div>

        {/* Barras geométricas animadas simbolizando registro contínuo */}
        <div className="hidden sm:flex items-end gap-1.5 h-16 pr-1">
          {barHeights.map((h, i) => (
            <motion.span
              key={i}
              initial={prefersReducedMotion ? false : { scaleY: 0.25, opacity: 0.2 }}
              whileInView={{ scaleY: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.65,
                delay: prefersReducedMotion ? 0 : 0.1 + i * 0.055,
                ease: MOTION_EASE,
              }}
              style={{ height: `${h}%`, transformOrigin: "bottom" }}
              className={`w-2 rounded-sm will-change-transform ${
                i === 5 || i === 3
                  ? "bg-brand-sky shadow-[0_0_12px_rgba(135,206,235,0.45)]"
                  : "bg-brand-sky/35"
              }`}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/**
 * Emblema arquitetônico da lupa N em grande escala para composição editorial
 * em seções institucionais. Puramente visual (sem textos inventados).
 */
export function NotumLensEmblem({ className = "" }: { className?: string }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: MOTION_EASE }}
      className={`relative flex items-center justify-center ${className}`}
      aria-hidden="true"
    >
      <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full border border-brand-sky/25 bg-[#0D161D]/80 backdrop-blur-md flex items-center justify-center shadow-[0_24px_56px_-18px_rgba(0,0,0,0.85)]">
        <div className="absolute inset-2.5 rounded-full border border-dashed border-brand-sky/25" />
        <div className="absolute inset-6 rounded-full bg-brand-sky/[0.08] blur-xl" />
        <div className="relative w-16 h-16 sm:w-20 sm:h-20">
          <Image
            src="/brand/logo/simbolo-fundo-escuro.png"
            alt=""
            fill
            sizes="80px"
            className="object-contain drop-shadow-[0_8px_20px_rgba(135,206,235,0.28)]"
          />
        </div>
      </div>
    </motion.div>
  );
}
