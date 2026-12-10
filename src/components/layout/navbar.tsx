"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X, ShieldCheck } from "lucide-react";
import { MOTION_EASE, ScrollProgressHairline } from "@/components/ui/motion";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-[background-color,border-color,box-shadow,padding] duration-300 ease-out ${
        isScrolled
          ? "bg-[#0E171D]/92 backdrop-blur-xl border-b border-white/[0.08] py-2.5 sm:py-3 shadow-[0_12px_40px_-16px_rgba(0,0,0,0.75)]"
          : "bg-gradient-to-b from-[#0E171D]/90 via-[#0E171D]/55 to-transparent py-3.5 sm:py-5 border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          {/* Logo (tamanho ampliado preservado) */}
          <Link href="/" className="flex items-center gap-3 group min-h-[44px] shrink-0 rounded-md">
            <div className="relative h-12 w-44 sm:h-14 sm:w-52 lg:h-14 lg:w-52 xl:h-16 xl:w-60">
              <Image
                src="/brand/logo/logo-horizontal-fundo-escuro-header.png"
                alt="Notum Tecnologia - Logotipo"
                fill
                sizes="(max-width: 640px) 176px, (max-width: 1280px) 208px, 240px"
                priority
                className="object-contain object-left transition-transform duration-200 ease-out group-hover:scale-[1.02] motion-reduce:group-hover:scale-100"
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Navegação principal" className="hidden lg:flex items-center lg:gap-5 xl:gap-8">
            <a
              href="#sobre"
              className="relative py-1 lg:text-xs xl:text-[13px] font-medium tracking-[0.01em] text-slate-300 hover:text-white transition-colors whitespace-nowrap after:content-[''] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-brand-sky after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 motion-reduce:after:transition-none"
            >
              Sobre a Notum
            </a>
            <a
              href="#servicos"
              className="relative py-1 lg:text-xs xl:text-[13px] font-medium tracking-[0.01em] text-slate-300 hover:text-white transition-colors whitespace-nowrap after:content-[''] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-brand-sky after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 motion-reduce:after:transition-none"
            >
              Serviços
            </a>
            <a
              href="#diferenciais"
              className="relative py-1 lg:text-xs xl:text-[13px] font-medium tracking-[0.01em] text-slate-300 hover:text-white transition-colors whitespace-nowrap after:content-[''] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-brand-sky after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 motion-reduce:after:transition-none"
            >
              Diferenciais
            </a>
            <a
              href="#avaliacoes"
              className="relative py-1 lg:text-xs xl:text-[13px] font-medium tracking-[0.01em] text-slate-300 hover:text-white transition-colors flex items-center gap-1.5 whitespace-nowrap after:content-[''] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-brand-sky after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 motion-reduce:after:transition-none"
            >
              <span>Avaliações</span>
              <span className="font-mono-tech text-amber-300 text-[11px] font-medium">★ 5.0</span>
            </a>
            <a
              href="#faq"
              className="relative py-1 lg:text-xs xl:text-[13px] font-medium tracking-[0.01em] text-slate-300 hover:text-white transition-colors whitespace-nowrap after:content-[''] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-brand-sky after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 motion-reduce:after:transition-none"
            >
              FAQ
            </a>
            <Link
              href="/certificado-digital/"
              className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.14em] px-3.5 py-2 rounded-lg border border-brand-sky/40 text-brand-sky bg-brand-sky/[0.08] hover:bg-brand-sky/15 hover:border-brand-sky/70 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-10px_rgba(135,206,235,0.45)] active:translate-y-0 motion-reduce:hover:translate-y-0 transition-[transform,background-color,border-color,box-shadow] duration-200 ease-out whitespace-nowrap"
            >
              LP Certificado Digital
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="min-w-[44px] min-h-[44px] p-2 inline-flex items-center justify-center rounded-lg text-slate-300 hover:text-white hover:bg-white/[0.06] border border-white/[0.08] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-sky"
              aria-label="Abrir menu de navegação"
              aria-expanded={mobileMenuOpen}
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileMenuOpen ? (
                  <motion.span
                    key="close"
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, rotate: -90, scale: 0.85 }}
                    animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, rotate: 0, scale: 1 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, rotate: 90, scale: 0.85 }}
                    transition={{ duration: prefersReducedMotion ? 0.01 : 0.2, ease: MOTION_EASE }}
                    className="inline-flex"
                  >
                    <X className="w-6 h-6" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, rotate: 90, scale: 0.85 }}
                    animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, rotate: 0, scale: 1 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, rotate: -90, scale: 0.85 }}
                    transition={{ duration: prefersReducedMotion ? 0.01 : 0.2, ease: MOTION_EASE }}
                    className="inline-flex"
                  >
                    <Menu className="w-6 h-6" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              key="mobile-dropdown"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: prefersReducedMotion ? 0.01 : 0.24, ease: MOTION_EASE }}
              style={{ transformOrigin: "top center" }}
              className="lg:hidden mt-3 sm:mt-4 flex flex-col gap-1 bg-[#111B22]/98 backdrop-blur-xl rounded-xl p-3.5 shadow-[0_24px_50px_-14px_rgba(0,0,0,0.8)] border border-white/[0.1] max-h-[calc(100vh-5.5rem)] overflow-y-auto"
            >
              <a
                href="#sobre"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-slate-200 hover:text-brand-sky px-3.5 py-2.5 min-h-[44px] flex items-center rounded-lg hover:bg-white/[0.05] transition-colors duration-200"
              >
                Sobre a Notum
              </a>
              <a
                href="#servicos"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-slate-200 hover:text-brand-sky px-3.5 py-2.5 min-h-[44px] flex items-center rounded-lg hover:bg-white/[0.05] transition-colors duration-200"
              >
                Serviços
              </a>
              <a
                href="#diferenciais"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-slate-200 hover:text-brand-sky px-3.5 py-2.5 min-h-[44px] flex items-center rounded-lg hover:bg-white/[0.05] transition-colors duration-200"
              >
                Diferenciais
              </a>
              <a
                href="#avaliacoes"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-slate-200 hover:text-brand-sky px-3.5 py-2.5 min-h-[44px] rounded-lg hover:bg-white/[0.05] flex items-center justify-between gap-2 transition-colors duration-200"
              >
                <span>Avaliações no Google</span>
                <span className="font-mono-tech text-amber-300 text-xs font-medium shrink-0">★ 5.0 (18)</span>
              </a>
              <a
                href="#faq"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-slate-200 hover:text-brand-sky px-3.5 py-2.5 min-h-[44px] flex items-center rounded-lg hover:bg-white/[0.05] transition-colors duration-200"
              >
                FAQ
              </a>
              <div className="pt-1.5 mt-1 border-t border-white/[0.08]">
                <Link
                  href="/certificado-digital/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-semibold text-brand-sky px-3.5 py-2.5 min-h-[44px] rounded-lg bg-brand-sky/10 border border-brand-sky/35 hover:bg-brand-sky/18 transition-colors duration-200 flex items-center justify-between gap-2"
                >
                  <span>Landing: Certificado Digital</span>
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <div className="absolute inset-x-0 bottom-0 overflow-hidden">
        <ScrollProgressHairline />
      </div>
    </header>
  );
}
