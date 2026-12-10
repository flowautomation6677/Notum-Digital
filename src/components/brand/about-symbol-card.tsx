"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { MOTION_EASE, MOTION_EASE_CURTAIN } from "@/components/ui/motion";

export function AboutSymbolCard() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const bgParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-20, 20]
  );
  const fgParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [12, -14]
  );

  return (
    <div
      ref={containerRef}
      className="relative flex items-center justify-center w-full max-w-full pb-8 pt-2"
    >
      <div className="relative w-full max-w-[390px] sm:max-w-[430px]">
        {/* Plano Fotográfico Arquitetônico de Fundo (Cortina + Parallax) */}
        <motion.div
          initial={
            prefersReducedMotion
              ? false
              : { clipPath: "inset(16% 0% 0% 0%)", opacity: 0.2, scale: 0.97 }
          }
          whileInView={{
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            scale: 1,
          }}
          viewport={{ once: true, amount: 0.16 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.9,
            ease: MOTION_EASE_CURTAIN,
          }}
          className="relative aspect-[4/4.6] w-full rounded-2xl overflow-hidden border border-white/[0.11] bg-[#0D151A] shadow-[0_30px_70px_-24px_rgba(0,0,0,0.88)] group"
        >
          <motion.div
            style={{ y: bgParallaxY }}
            className="absolute -inset-y-6 inset-x-0 will-change-transform"
          >
            <Image
              src="/images/arquitetura-solidez.jpg"
              alt="Fachada arquitetônica moderna em vidro e aço representando solidez corporativa"
              fill
              sizes="(max-width: 640px) 92vw, 430px"
              className="object-cover opacity-55 transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
            />
          </motion.div>

          {/* Tratamento cromático petróleo + navy */}
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#0E1620]/70 via-[#101A22]/75 to-[#0B1218]/95"
            aria-hidden="true"
          />

          {/* Cantoneiras técnicas de precisão */}
          <span className="absolute top-3.5 left-3.5 w-4 h-4 border-t border-l border-brand-sky/60 pointer-events-none z-20" aria-hidden="true" />
          <span className="absolute top-3.5 right-3.5 w-4 h-4 border-t border-r border-brand-sky/60 pointer-events-none z-20" aria-hidden="true" />
          <span className="absolute bottom-3.5 left-3.5 w-4 h-4 border-b border-l border-brand-sky/35 pointer-events-none z-20" aria-hidden="true" />
          <span className="absolute bottom-3.5 right-3.5 w-4 h-4 border-b border-r border-brand-sky/35 pointer-events-none z-20" aria-hidden="true" />

          {/* Centro Óptico da Marca: Símbolo N da Lupa com Retícula */}
          <motion.div
            style={{ y: fgParallaxY }}
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.75,
              delay: prefersReducedMotion ? 0 : 0.14,
              ease: MOTION_EASE,
            }}
            className="relative z-10 h-full flex items-center justify-center p-8 sm:p-10 will-change-transform"
          >
            <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-full bg-[#0D151B]/82 backdrop-blur-md border border-brand-sky/30 shadow-[0_24px_56px_-18px_rgba(0,0,0,0.88),inset_0_1px_0_rgba(255,255,255,0.08)] flex items-center justify-center p-9 sm:p-11">
              {/* Anéis de calibração óptica */}
              <div
                className="absolute inset-3 rounded-full border border-white/[0.07] pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="absolute inset-6 rounded-full border border-dashed border-brand-sky/25 pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="absolute inset-10 rounded-full bg-brand-sky/[0.12] blur-2xl pointer-events-none"
                aria-hidden="true"
              />

              {/* Símbolo oficial da Notum */}
              <div className="relative aspect-square w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:group-hover:scale-100">
                <Image
                  src="/brand/logo/simbolo-fundo-escuro.png"
                  alt="Símbolo oficial da Notum: lupa com a letra N"
                  fill
                  sizes="(min-width: 640px) 180px, 150px"
                  className="object-contain drop-shadow-[0_14px_26px_rgba(135,206,235,0.28)]"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Rótulo Editorial Inferior */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.55,
            delay: prefersReducedMotion ? 0 : 0.24,
            ease: MOTION_EASE,
          }}
          className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap max-w-[calc(100%-1rem)] bg-[#0E181E] border border-brand-sky/45 px-4 sm:px-5 py-2 rounded-md shadow-xl font-mono-tech text-[11px] font-medium text-brand-sky tracking-[0.16em] uppercase z-20"
        >
          Origem do Nome: Notum
        </motion.div>
      </div>
    </div>
  );
}
