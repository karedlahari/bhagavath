"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export function FAQAccordion({ items }: { items: FAQItem[] }) {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className="space-y-3" role="list">
      {items.map((item) => {
        const isOpen = open === item.id;
        return (
          <div
            key={item.id}
            className="rounded-2xl overflow-hidden transition-all duration-200"
            style={{
              background: isOpen
                ? "linear-gradient(135deg,rgba(200,150,44,0.08),rgba(13,27,75,0.6))"
                : "rgba(255,255,255,0.03)",
              border: isOpen
                ? "1px solid rgba(200,150,44,0.2)"
                : "1px solid rgba(255,255,255,0.07)",
            }}
            role="listitem"
          >
            <button
              type="button"
              id={`faq-btn-${item.id}`}
              className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-inset"
              onClick={() => setOpen(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              aria-controls={`faq-answer-${item.id}`}
            >
              <span
                className="text-white font-semibold text-sm leading-snug"
                style={{ fontFamily: "'Playfair Display',serif" }}
              >
                {item.question}
              </span>
              <ChevronDown
                className={cn(
                  "w-5 h-5 flex-shrink-0 transition-transform duration-300",
                  isOpen ? "rotate-180 text-gold-400" : "text-white/30"
                )}
                aria-hidden="true"
              />
            </button>

            <div
              id={`faq-answer-${item.id}`}
              role="region"
              aria-labelledby={`faq-btn-${item.id}`}
              className={cn(
                "overflow-hidden transition-all duration-300",
                isOpen ? "max-h-96" : "max-h-0"
              )}
            >
              <div className="px-6 pb-5">
                <div
                  className="h-px mb-4"
                  aria-hidden="true"
                  style={{
                    background:
                      "linear-gradient(90deg,rgba(200,150,44,0.3),transparent)",
                  }}
                />
                <p className="text-white/60 text-sm leading-relaxed">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
