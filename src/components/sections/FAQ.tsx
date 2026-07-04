"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useLanguage } from "@/contexts/LanguageContext";

export function FAQ() {
  const { t } = useLanguage();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section">
      <div className="container-fit max-w-2xl">
        <SectionHeader badge={t.faq.badge} title={t.faq.title} />
        <div className="space-y-2">
          {t.faq.items.map((faq, i) => (
            <div key={i} className="gym-card overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-4 sm:p-5 text-left hover:bg-primary/5 transition-colors"
              >
                <span className="font-semibold text-sm sm:text-base pr-4">{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-muted flex-shrink-0 transition-transform ${open === i ? "rotate-180" : ""}`} />
              </button>
              {open === i && (
                <p className="px-4 sm:px-5 pb-4 sm:pb-5 text-sm text-muted leading-relaxed">{faq.a}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
