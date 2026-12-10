"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { MOTION_EASE } from "@/components/ui/motion";
import { getWhatsAppLink } from "@/lib/utils";

function WhatsAppLogo({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.391c1.469.797 3.125 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm0 18.266c-1.484 0-2.938-.391-4.203-1.141l-.312-.172-3.125.812.828-3.047-.203-.312c-.828-1.312-1.266-2.844-1.266-4.422 0-4.578 3.719-8.297 8.297-8.297 2.219 0 4.297.859 5.859 2.438 1.563 1.563 2.422 3.656 2.422 5.875-.016 4.562-3.734 8.266-8.297 8.266zm4.547-6.203c-.25-.125-1.469-.734-1.703-.812-.234-.094-.391-.125-.563.125-.172.25-.641.812-.797.984-.141.172-.297.188-.547.063-.25-.125-1.047-.391-2-1.234-.734-.656-1.234-1.469-1.391-1.719-.141-.25-.016-.391.109-.516.109-.109.25-.297.375-.438.125-.141.172-.25.25-.422.078-.172.047-.312-.016-.438-.063-.125-.563-1.344-.766-1.844-.203-.484-.406-.422-.563-.422-.141 0-.312-.016-.484-.016s-.438.063-.672.312c-.234.25-.891.875-.891 2.125s.906 2.469 1.031 2.641c.125.172 1.797 2.75 4.359 3.844.609.266 1.078.422 1.453.547.609.188 1.172.156 1.609.094.484-.078 1.469-.609 1.688-1.188.203-.594.203-1.094.141-1.203-.063-.109-.234-.172-.484-.297z" />
    </svg>
  );
}

interface WhatsAppFloatingProps {
  message?: string;
  finalCtaElementId?: string;
}

export function WhatsAppFloating({
  message = "Olá! Vim pelo site da Notum Tecnologia e gostaria de mais informações.",
  finalCtaElementId = "final-cta-section",
}: WhatsAppFloatingProps) {
  const [isVisible, setIsVisible] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      const finalCtaEl = document.getElementById(finalCtaElementId);
      let isInsideFinalCta = false;

      if (finalCtaEl) {
        const ctaRect = finalCtaEl.getBoundingClientRect();
        // Se a seção de CTA final está no viewport
        if (ctaRect.top < window.innerHeight - 100 && ctaRect.bottom > 100) {
          isInsideFinalCta = true;
        }
      }

      setIsVisible(!isInsideFinalCta);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [finalCtaElementId]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.92 }}
          animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.92 }}
          transition={{
            duration: prefersReducedMotion ? 0.01 : 0.28,
            ease: MOTION_EASE,
          }}
          className="fixed bottom-[calc(1rem_+_env(safe-area-inset-bottom,0px))] right-[calc(1rem_+_env(safe-area-inset-right,0px))] sm:bottom-[calc(1.5rem_+_env(safe-area-inset-bottom,0px))] sm:right-[calc(1.5rem_+_env(safe-area-inset-right,0px))] z-50 flex items-center max-w-[calc(100vw_-_2rem_-_env(safe-area-inset-left,0px)_-_env(safe-area-inset-right,0px))]"
        >
          <a
            href={getWhatsAppLink(message)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Falar conosco no WhatsApp"
            className="group flex h-14 w-14 sm:h-auto sm:w-auto items-center justify-center sm:gap-2.5 bg-[#25D366] text-white hover:bg-[#20bd5a] active:bg-[#1da851] sm:px-5 sm:py-3.5 rounded-full shadow-2xl shadow-[#25D366]/30 border-2 border-white/20 transition-[transform,box-shadow,background-color] duration-200 ease-out hover:-translate-y-0.5 hover:scale-[1.03] hover:shadow-[0_14px_30px_-6px_rgba(37,211,102,0.45)] active:translate-y-0 active:scale-95 motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#18242A] max-w-full"
          >
            <WhatsAppLogo className="w-7 h-7 sm:w-6 sm:h-6 shrink-0 text-white" />
            <span className="hidden sm:inline whitespace-nowrap text-sm font-semibold tracking-wide text-white">
              Falar no WhatsApp
            </span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
