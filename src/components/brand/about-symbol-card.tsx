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
      className="relative flex items-center justify-center w-full max-w-full pb-5"
    >
      {/* Halo atmosférico suave ao redor do card */}
      <div
        className="absolute -inset-6 sm:-inset-8 rounded-full bg-gradient-to-tr from-brand-navy/40 via-brand-sky/20 to-brand-sky/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      {/* Partículas sutis de luz ao redor do quadrado */}
      <span
        className="absolute -top-4 left-6 w-1.5 h-1.5 rounded-full bg-brand-sky/70 blur-[0.5px] pointer-events-none"
        aria-hidden="true"
      />
      <span
        className="absolute top-10 -left-2 sm:-left-6 w-1 h-1 rounded-full bg-white/55 pointer-events-none"
        aria-hidden="true"
      />
      <span
        className="absolute -top-2 right-10 w-1 h-1 rounded-full bg-brand-sky/60 pointer-events-none"
        aria-hidden="true"
      />
      <span
        className="absolute top-1/2 -right-2 sm:-right-6 w-2 h-2 rounded-full bg-brand-sky/45 blur-[1px] pointer-events-none"
        aria-hidden="true"
      />
      <span
        className="absolute bottom-8 -left-2 sm:-left-4 w-1.5 h-1.5 rounded-full bg-brand-sky/50 blur-[0.5px] pointer-events-none"
        aria-hidden="true"
      />
      <span
        className="absolute bottom-2 right-4 w-1 h-1 rounded-full bg-white/50 pointer-events-none"
        aria-hidden="true"
      />

      {/* Card Quadrado Glassmórfico */}
      <div className="relative w-full max-w-[272px] aspect-square sm:w-80 sm:h-80 sm:max-w-none rounded-3xl border border-white/15 bg-gradient-to-br from-white/[0.11] via-[#1b2b38]/80 to-[#121c25]/95 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)] backdrop-blur-xl flex items-center justify-center p-6 sm:p-8">
        {/* Linha especular no topo do card */}
        <div
          className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-brand-sky/70 to-transparent pointer-events-none"
          aria-hidden="true"
        />

        {/* Luz interna atrás da lupa */}
        <div
          className="absolute inset-8 rounded-full bg-brand-sky/20 blur-2xl pointer-events-none"
          aria-hidden="true"
        />

        {/* Símbolo oficial da Notum */}
        <div className="relative aspect-square w-full h-full">
          <Image
            src="/brand/logo/simbolo-fundo-escuro.png"
            alt="Símbolo oficial da Notum: lupa com a letra N"
            fill
            sizes="(min-width: 640px) 256px, 224px"
            className="object-contain drop-shadow-[0_14px_30px_rgba(135,206,235,0.35)]"
          />
        </div>

        {/* Pílula Flutuante Inferior */}
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap max-w-[calc(100%-1rem)] bg-[#131e28]/95 border border-brand-sky/40 px-4 sm:px-5 py-2 rounded-full shadow-xl backdrop-blur-md text-[11px] font-bold text-brand-sky tracking-wider sm:tracking-widest uppercase">
          Origem do Nome: Notum
        </div>
      </div>
    </motion.div>
  );
}
