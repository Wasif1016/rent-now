"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQ { q: string; a: string }
interface FAQSectionProps { title: string; subtitle?: string; faqs: FAQ[] }

export function FAQSection({ title, subtitle, faqs }: FAQSectionProps) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative bg-ink py-16 lg:py-24 overflow-hidden">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <div className="text-center mb-10 lg:mb-12">
          <p className="text-lime text-xs font-bold uppercase tracking-[0.15em] mb-3">FAQ</p>
          <h2 className="text-3xl lg:text-4xl font-black tracking-tight text-white mb-3">{title}</h2>
          {subtitle && <p className="text-white/50 text-base leading-relaxed">{subtitle}</p>}
        </div>

        <div className="flex flex-col gap-2">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div key={i}
                className={`border rounded-xl overflow-hidden transition-colors duration-200 ${isOpen ? "border-lime/25 bg-ink3" : "border-white/06 bg-ink2 hover:border-white/12"}`}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                  aria-expanded={isOpen}>
                  <span className={`text-sm font-semibold leading-snug transition-colors ${isOpen ? "text-white" : "text-white/70"}`}>{faq.q}</span>
                  <ChevronDown className={`h-4 w-4 shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180 text-lime" : "text-white/30"}`} />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 border-t border-lime/10">
                    <p className="text-sm text-white/55 leading-relaxed pt-4">{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
