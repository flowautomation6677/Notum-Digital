"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { MOTION_EASE } from "@/components/ui/motion";

export function AboutSymbolCard() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.5, ease: MOTION_EASE }}
      className="relative flex items-center justify-center w-full max-w-full pb-6"
    >
      {/* Retícula arquitetônica externa sutil */}
      <div
        className="relative w-full max-w-[292px] aspect-square sm:w-[344px] sm:h-[344px] sm:max-w-none rounded-2xl border border-white/[0.1] bg-[#0D151A] shadow-[0_28px_70px_-24px_rgba(0,0,0,0.85)] flex items-center justify-center p-7 sm:p-9"
      >
        {/* Cantoneiras técnicas de precisão */}
        <span className="absolute -top-2 -left-2 w-4 h-4 border-t border-l border-brand-sky/55 pointer-events-none" aria-hidden="true" />
        <span className="absolute -top-2 -right-2 w-4 h-4 border-t border-r border-brand-sky/55 pointer-events-none" aria-hidden="true" />
        <span className="absolute -bottom-2 -left-2 w-4 h-4 border-b border-l border-brand-sky/30 pointer-events-none" aria-hidden="true" />
        <span className="absolute -bottom-2 -right-2 w-4 h-4 border-b border-r border-brand-sky/30 pointer-events-none" aria-hidden="true" />

        {/* Anéis de calibração óptica (referência à lupa da marca) */}
        <div
          className="absolute inset-5 rounded-full border border-white/[0.05] pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute inset-10 rounded-full border border-dashed border-brand-sky/15 pointer-events-none"
          aria-hidden="true"
        />

        {/* Luz interna contida */}
        <div
          className="absolute inset-12 rounded-full bg-brand-sky/[0.09] blur-2xl pointer-events-none"
          aria-hidden="true"
        />

        {/* Símbolo oficial da Notum */}
        <div className="relative aspect-square w-full h-full">
          <Image
            src="/brand/logo/simbolo-fundo-escuro.png"
            alt="Símbolo oficial da Notum: lupa com a letra N"
            fill
            sizes="(min-width: 640px) 264px, 224px"
            className="object-contain drop-shadow-[0_14px_26px_rgba(135,206,235,0.22)]"
          />
        </div>

        {/* Rótulo Editorial Inferior */}
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap max-w-[calc(100%-1rem)] bg-[#0E181E] border border-brand-sky/40 px-4 sm:px-5 py-2 rounded-md shadow-xl font-mono-tech text-[11px] font-medium text-brand-sky tracking-[0.16em] uppercase">
          Origem do Nome: Notum
        </div>
      </div>
    </motion.div>
  );
}
