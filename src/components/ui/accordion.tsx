"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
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
    <StaggerGroup className={cn("space-y-4 w-full", className)} staggerDelay={0.06}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        const itemId = `faq-item-${item.id}`;
        const contentId = `faq-content-${item.id}`;

        return (
          <StaggerItem key={item.id} y={14} duration={0.4}>
            <div
              className={cn(
                "rounded-xl border transition-[background-color,border-color,box-shadow] duration-200 ease-out overflow-hidden",
                isOpen
                  ? "bg-brand-petroleum-card border-brand-sky/60 shadow-lg shadow-brand-sky/5"
                  : "bg-brand-petroleum-card/60 border-brand-slate/30 hover:border-brand-slate/60 hover:bg-brand-petroleum-card/80"
              )}
            >
              <button
                id={itemId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={contentId}
                onClick={() => toggleItem(item.id)}
                className="flex w-full items-center justify-between p-4 sm:p-6 min-h-[56px] text-left transition-colors duration-200 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-sky focus-visible:ring-inset"
              >
                <span className="text-base sm:text-lg font-semibold text-white pr-3 sm:pr-4 leading-snug">
                  {item.question}
                </span>
                <div
                  className={cn(
                    "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center border transition-[transform,background-color,border-color,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                    isOpen
                      ? "bg-brand-sky text-brand-petroleum border-brand-sky rotate-180"
                      : "bg-brand-petroleum/60 text-brand-slate border-brand-slate/40 rotate-0"
                  )}
                >
                  <ChevronDown className="w-4 h-4" />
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
                      "px-4 sm:px-6 pb-5 sm:pb-6 pt-2 sm:pt-1 text-sm sm:text-base text-gray-300 leading-relaxed border-t border-brand-slate/20 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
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
