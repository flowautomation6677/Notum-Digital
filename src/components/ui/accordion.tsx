"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";
import { StaggerGroup, StaggerItem } from "@/components/ui/motion";
import { cn } from "@/lib/utils";

export interface FAQItem {
  id: string | number;
  question: string;
  answer: string;
}

interface AccordionProps {
  items: FAQItem[];
  className?: string;
  defaultOpenId?: string | number;
}

export function Accordion({ items, className = "", defaultOpenId }: AccordionProps) {
  const [openId, setOpenId] = useState<string | number | null>(defaultOpenId ?? null);

  const toggleItem = (id: string | number) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <StaggerGroup
      className={cn(
        "w-full border-t border-b border-white/[0.1] divide-y divide-white/[0.08]",
        className
      )}
      staggerDelay={0.05}
    >
      {items.map((item, idx) => {
        const isOpen = openId === item.id;
        const itemId = `faq-item-${item.id}`;
        const contentId = `faq-content-${item.id}`;
        const indexLabel = String(idx + 1).padStart(2, "0");

        return (
          <StaggerItem key={item.id} y={12} duration={0.38}>
            <div
              className={cn(
                "relative transition-colors duration-200 ease-out",
                isOpen ? "bg-[#142027]/75" : "bg-transparent hover:bg-white/[0.02]"
              )}
            >
              {/* Barra lateral de acento quando ativo */}
              <span
                className={cn(
                  "absolute left-0 top-0 bottom-0 w-[2px] transition-colors duration-200",
                  isOpen ? "bg-brand-sky" : "bg-transparent"
                )}
                aria-hidden="true"
              />

              <button
                id={itemId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={contentId}
                onClick={() => toggleItem(item.id)}
                className="flex w-full items-center justify-between gap-4 py-5 sm:py-6 px-4 sm:px-6 min-h-[60px] text-left transition-colors duration-200 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-sky focus-visible:ring-inset"
              >
                <div className="flex items-baseline gap-3.5 sm:gap-5 pr-2">
                  <span
                    className={cn(
                      "font-mono-tech text-xs tracking-[0.16em] shrink-0 transition-colors duration-200",
                      isOpen ? "text-brand-sky" : "text-slate-500"
                    )}
                    aria-hidden="true"
                  >
                    {indexLabel}
                  </span>
                  <span className="font-display text-base sm:text-[1.15rem] font-medium tracking-[-0.01em] text-white leading-snug">
                    {item.question}
                  </span>
                </div>

                <div
                  className={cn(
                    "flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center border transition-[transform,background-color,border-color,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                    isOpen
                      ? "bg-brand-sky text-[#0C161B] border-brand-sky rotate-45"
                      : "bg-white/[0.03] text-slate-300 border-white/[0.12] rotate-0"
                  )}
                >
                  <Plus className="w-4 h-4" />
                </div>
              </button>

              <div
                id={contentId}
                role="region"
                aria-labelledby={itemId}
                aria-hidden={!isOpen}
                className={cn(
                  "grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                )}
              >
                <div className="overflow-hidden">
                  <div
                    className={cn(
                      "px-4 sm:px-6 sm:pl-[4.25rem] pb-6 pt-0.5 text-sm sm:text-[15px] text-slate-300 leading-relaxed max-w-3xl transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                      isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-1.5"
                    )}
                  >
                    {item.answer}
                  </div>
                </div>
              </div>
            </div>
          </StaggerItem>
        );
      })}
    </StaggerGroup>
  );
}
