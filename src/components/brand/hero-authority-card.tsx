"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { CountUp, MOTION_EASE, MOTION_EASE_CURTAIN } from "@/components/ui/motion";

export function HeroAuthorityCard() {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-14, 18]
  );

  return (
    <div ref={cardRef} className="relative mx-auto w-full max-w-[420px] lg:max-w-[460px]">
      <motion.div
        style={{ y: parallaxY }}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.75,
          delay: prefersReducedMotion ? 0 : 0.14,
          ease: MOTION_EASE,
        }}
        className="relative will-change-transform"
      >
        {/* Moldura arquitetônica luminosa */}
        <div
          className="absolute -inset-px rounded-2xl bg-gradient-to-b from-brand-sky/35 via-white/[0.09] to-white/[0.03] pointer-events-none"
          aria-hidden="true"
        />

        {/* Painel Institucional Técnico com Fotografia Editorial */}
        <div className="group relative overflow-hidden rounded-2xl bg-[#111B22]/95 shadow-[0_32px_70px_-24px_rgba(0,0,0,0.88)] backdrop-blur-md">
          {/* Cantoneiras técnicas */}
          <span className="absolute top-3 left-3 w-3.5 h-3.5 border-t border-l border-brand-sky/60 pointer-events-none z-20" aria-hidden="true" />
          <span className="absolute top-3 right-3 w-3.5 h-3.5 border-t border-r border-brand-sky/60 pointer-events-none z-20" aria-hidden="true" />
          <span className="absolute bottom-3 left-3 w-3.5 h-3.5 border-b border-l border-white/20 pointer-events-none z-20" aria-hidden="true" />
          <span className="absolute bottom-3 right-3 w-3.5 h-3.5 border-b border-r border-white/20 pointer-events-none z-20" aria-hidden="true" />

          {/* Cabeçalho Visual com Fotografia + Escudo Criptográfico */}
          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { clipPath: "inset(16% 0% 0% 0%)", opacity: 0.2 }
            }
            animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.9,
              delay: prefersReducedMotion ? 0 : 0.18,
              ease: MOTION_EASE_CURTAIN,
            }}
            className="relative h-52 sm:h-56 w-full overflow-hidden border-b border-white/[0.09]"
          >
            <Image
              src="/images/seguranca-digital.jpg"
              alt="Circuito luminoso de alta precisão representando segurança digital e criptografia corporativa"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 460px"
              className="object-cover opacity-50 transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:group-hover:scale-100"
            />
            <div
              className="absolute inset-0 bg-gradient-to-b from-[#0E1524]/60 via-[#121E26]/65 to-[#111B22]"
              aria-hidden="true"
            />

            {/* Iluminação direcional contida atrás do emblema */}
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-brand-sky/[0.15] blur-3xl pointer-events-none"
              aria-hidden="true"
            />

            {/* Ilustração: Certificado Digital + Escudo com Cadeado */}
            <div className="relative z-10 h-full flex items-center justify-center">
              <div className="relative w-40 h-36 sm:w-44 sm:h-40 flex items-center justify-center">
                <div
                  className="absolute w-32 h-32 sm:w-36 sm:h-36 rounded-full border border-dashed border-brand-sky/25 pointer-events-none"
                  aria-hidden="true"
                />

                <svg
                  viewBox="0 0 220 180"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="relative w-full h-full drop-shadow-[0_14px_28px_rgba(135,206,235,0.28)] transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="notum-cert-bg" x1="26" y1="42" x2="128" y2="114" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#87CEEB" stopOpacity="0.38" />
                      <stop offset="55%" stopColor="#264D73" stopOpacity="0.58" />
                      <stop offset="100%" stopColor="#191A34" stopOpacity="0.86" />
                    </linearGradient>
                    <linearGradient id="notum-cert-border" x1="26" y1="42" x2="128" y2="114" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#E0F4FF" stopOpacity="0.75" />
                      <stop offset="100%" stopColor="#87CEEB" stopOpacity="0.22" />
                    </linearGradient>
                    <linearGradient id="notum-shield-outer" x1="78" y1="20" x2="178" y2="158" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#E0F4FF" />
                      <stop offset="45%" stopColor="#87CEEB" />
                      <stop offset="100%" stopColor="#285880" />
                    </linearGradient>
                    <linearGradient id="notum-shield-body" x1="84" y1="26" x2="172" y2="151" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#5BB7E0" />
                      <stop offset="48%" stopColor="#23486D" />
                      <stop offset="100%" stopColor="#191A34" />
                    </linearGradient>
                    <linearGradient id="notum-shield-sheen" x1="84" y1="26" x2="145" y2="110" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
                      <stop offset="100%" stopColor="#87CEEB" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="notum-lock-shackle" x1="115" y1="51" x2="141" y2="74" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#FFFFFF" />
                      <stop offset="100%" stopColor="#87CEEB" />
                    </linearGradient>
                    <linearGradient id="notum-lock-body" x1="108" y1="73" x2="148" y2="106" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#F2FAFF" />
                      <stop offset="55%" stopColor="#BAE6FB" />
                      <stop offset="100%" stopColor="#72B8D4" />
                    </linearGradient>
                  </defs>

                  <g transform="rotate(-7 76 80)">
                    <rect
                      x="26"
                      y="46"
                      width="102"
                      height="68"
                      rx="10"
                      fill="url(#notum-cert-bg)"
                      stroke="url(#notum-cert-border)"
                      strokeWidth="1.25"
                    />
                    <circle cx="48" cy="70" r="9" fill="#87CEEB" fillOpacity="0.35" stroke="#E0F4FF" strokeOpacity="0.6" strokeWidth="1" />
                    <rect x="64" y="64" width="34" height="4.5" rx="2.25" fill="#E0F4FF" fillOpacity="0.65" />
                    <rect x="64" y="73" width="24" height="4" rx="2" fill="#87CEEB" fillOpacity="0.45" />
                    <rect x="39" y="89" width="42" height="4" rx="2" fill="#E0F4FF" fillOpacity="0.4" />
                    <rect x="39" y="97" width="28" height="4" rx="2" fill="#87CEEB" fillOpacity="0.3" />
                  </g>

                  <path
                    d="M128 20 L178 39 V84 C178 121 153 147 128 158 C103 147 78 121 78 84 V39 L128 20 Z"
                    fill="url(#notum-shield-outer)"
                  />
                  <path
                    d="M128 25.5 L172.5 42.5 V84 C172.5 117.5 150.5 141 128 151.5 C105.5 141 83.5 117.5 83.5 84 V42.5 L128 25.5 Z"
                    fill="url(#notum-shield-body)"
                    stroke="#E0F4FF"
                    strokeOpacity="0.35"
                    strokeWidth="1"
                  />
                  <path
                    d="M83.5 42.5 L128 25.5 L154 35.5 C127 56 102 82 83.5 111 V42.5 Z"
                    fill="url(#notum-shield-sheen)"
                  />
                  <path
                    d="M115 74 V64 C115 56.82 120.82 51 128 51 C135.18 51 141 56.82 141 64 V74"
                    stroke="url(#notum-lock-shackle)"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                  />
                  <rect
                    x="108"
                    y="72"
                    width="40"
                    height="34"
                    rx="8"
                    fill="url(#notum-lock-body)"
                    stroke="#FFFFFF"
                    strokeOpacity="0.7"
                    strokeWidth="1.2"
                  />
                  <circle cx="128" cy="86" r="3.8" fill="#18242A" />
                  <path d="M126.2 88 H129.8 L130.6 96.5 H125.4 Z" fill="#18242A" />
                </svg>
              </div>
            </div>
          </motion.div>

          {/* Corpo Editorial + Métricas com Contagem Animada */}
          <div className="p-6 sm:p-8">
            <div className="relative text-center space-y-2.5">
              <h2 className="font-display text-2xl sm:text-[1.65rem] font-medium tracking-[-0.02em] text-white">
                Confiabilidade &amp; Autenticidade
              </h2>
              <p className="text-sm text-slate-300/90 leading-relaxed max-w-xs mx-auto">
                &quot;Notum&quot;, do latim: <strong className="text-brand-sky font-medium">certificar</strong>. Investigação técnica rigorosa e processos sem fricção.
              </p>
            </div>

            <div className="relative mt-7 pt-6 border-t border-white/[0.09] grid grid-cols-2 divide-x divide-white/[0.09]">
              <div className="pr-4 sm:pr-5 text-left">
                <span className="block font-display text-3xl sm:text-[2.25rem] font-medium tabular-nums tracking-[-0.03em] text-white leading-none">
                  <CountUp to={7} suffix="+" duration={1.15} />
                </span>
                <span className="block font-mono-tech text-[11px] uppercase tracking-[0.14em] text-slate-400 mt-2">
                  Anos de atuação
                </span>
              </div>
              <div className="pl-4 sm:pl-6 text-left">
                <span className="block font-display text-3xl sm:text-[2.25rem] font-medium tabular-nums tracking-[-0.03em] text-brand-sky leading-none">
                  <CountUp to={100} suffix="%" duration={1.3} />
                </span>
                <span className="block font-mono-tech text-[11px] uppercase tracking-[0.14em] text-slate-400 mt-2">
                  Suporte direto
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
