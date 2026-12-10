"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MessageSquare, Menu, X, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MOTION_EASE } from "@/components/ui/motion";
import { getWhatsAppLink } from "@/lib/utils";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-[background-color,border-color,box-shadow,padding] duration-300 ease-out ${
        isScrolled
          ? "bg-brand-petroleum/95 backdrop-blur-md border-b border-brand-slate/20 py-2.5 sm:py-3 shadow-xl"
          : "bg-gradient-to-b from-brand-petroleum/90 via-brand-petroleum/60 to-transparent py-3.5 sm:py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group min-h-[44px] shrink-0">
            <div className="relative h-9 sm:h-10 w-36 sm:w-44 lg:w-40 xl:w-52">
              <Image
                src="/brand/logo/logo-horizontal-fundo-escuro.png"
                alt="Notum Tecnologia - Logotipo"
                fill
                priority
                className="object-contain object-left transition-transform duration-200 ease-out group-hover:scale-[1.02] motion-reduce:group-hover:scale-100"
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center lg:gap-4 xl:gap-8">
            <a
              href="#sobre"
              className="lg:text-xs xl:text-sm font-medium text-gray-300 hover:text-brand-sky transition-colors whitespace-nowrap"
            >
              Sobre a Notum
            </a>
            <a
              href="#servicos"
              className="lg:text-xs xl:text-sm font-medium text-gray-300 hover:text-brand-sky transition-colors whitespace-nowrap"
            >
              Serviços
            </a>
            <a
              href="#diferenciais"
              className="lg:text-xs xl:text-sm font-medium text-gray-300 hover:text-brand-sky transition-colors whitespace-nowrap"
            >
              Diferenciais
            </a>
            <a
              href="#avaliacoes"
              className="lg:text-xs xl:text-sm font-medium text-gray-300 hover:text-brand-sky transition-colors flex items-center gap-1 whitespace-nowrap"
            >
              <span>Avaliações</span>
              <span className="text-amber-400 text-xs">★ 5.0</span>
            </a>
            <a
              href="#faq"
              className="lg:text-xs xl:text-sm font-medium text-gray-300 hover:text-brand-sky transition-colors whitespace-nowrap"
            >
              FAQ
            </a>
            <Link
              href="/certificado-digital/"
              className="text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded border border-brand-sky/40 text-brand-sky bg-brand-sky/10 hover:bg-brand-sky/20 hover:-translate-y-0.5 hover:shadow-md hover:shadow-brand-sky/15 active:translate-y-0 motion-reduce:hover:translate-y-0 transition-[transform,background-color,border-color,box-shadow] duration-200 ease-out whitespace-nowrap"
            >
              LP Certificado Digital
            </Link>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <Button
              href={getWhatsAppLink("Olá! Vim pelo site institucional da Notum e gostaria de falar com um especialista.")}
              isExternal
              variant="primary"
              size="sm"
              className="whitespace-nowrap"
              leftIcon={<MessageSquare className="w-4 h-4" />}
            >
              Falar no WhatsApp
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <Button
              href={getWhatsAppLink("Olá! Vim pelo site institucional da Notum.")}
              isExternal
              variant="primary"
              size="sm"
              className="px-3.5 py-2 text-xs min-h-[44px] whitespace-nowrap"
            >
              WhatsApp
            </Button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="min-w-[44px] min-h-[44px] p-2 inline-flex items-center justify-center rounded-lg text-gray-300 hover:text-white hover:bg-brand-slate/20 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-brand-sky"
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
              className="lg:hidden mt-3 sm:mt-4 pt-3 pb-3 flex flex-col gap-1.5 bg-brand-petroleum-card rounded-xl p-4 shadow-2xl border border-brand-slate/30 max-h-[calc(100vh-5.5rem)] overflow-y-auto"
            >
              <a
                href="#sobre"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-gray-200 hover:text-brand-sky px-3 py-2.5 min-h-[44px] flex items-center rounded-lg hover:bg-brand-slate/20 transition-colors duration-200"
              >
                Sobre a Notum
              </a>
              <a
                href="#servicos"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-gray-200 hover:text-brand-sky px-3 py-2.5 min-h-[44px] flex items-center rounded-lg hover:bg-brand-slate/20 transition-colors duration-200"
              >
                Serviços
              </a>
              <a
                href="#diferenciais"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-gray-200 hover:text-brand-sky px-3 py-2.5 min-h-[44px] flex items-center rounded-lg hover:bg-brand-slate/20 transition-colors duration-200"
              >
                Diferenciais
              </a>
              <a
                href="#avaliacoes"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-gray-200 hover:text-brand-sky px-3 py-2.5 min-h-[44px] rounded-lg hover:bg-brand-slate/20 flex items-center justify-between gap-2 transition-colors duration-200"
              >
                <span>Avaliações no Google</span>
                <span className="text-amber-400 text-xs font-bold shrink-0">★ 5.0 (18)</span>
              </a>
              <a
                href="#faq"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-gray-200 hover:text-brand-sky px-3 py-2.5 min-h-[44px] flex items-center rounded-lg hover:bg-brand-slate/20 transition-colors duration-200"
              >
                FAQ
              </a>
              <Link
                href="/certificado-digital/"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-semibold text-brand-sky px-3 py-2.5 min-h-[44px] rounded-lg bg-brand-sky/10 border border-brand-sky/30 hover:bg-brand-sky/20 transition-colors duration-200 flex items-center justify-between gap-2"
              >
                <span>Landing: Certificado Digital</span>
                <ShieldCheck className="w-4 h-4 shrink-0" />
              </Link>
              <div className="pt-2">
                <Button
                  href={getWhatsAppLink("Olá! Vim pelo site institucional da Notum e gostaria de falar com um especialista.")}
                  isExternal
                  variant="primary"
                  size="md"
                  className="w-full justify-center"
                >
                  Falar com um especialista
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
