"use client";

import { Star, User } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useLanguage } from "@/contexts/LanguageContext";

export function Testimonials() {
  const { t } = useLanguage();

  return (
    <section className="section section-alt">
      <div className="container-fit">
        <SectionHeader badge={t.testimonials.badge} title={t.testimonials.title} />
        <div className="grid sm:grid-cols-2 gap-4">
          {t.testimonials.items.map((item) => (
            <div key={item.name} className="gym-card p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <User className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-sm">{item.name}</p>
                  <p className="text-xs text-muted">{item.role}</p>
                </div>
                <span className="ml-auto text-xs px-2 py-0.5 rounded bg-primary/10 text-primary">{item.type}</span>
              </div>
              <div className="flex gap-0.5 mb-2">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className="w-3.5 h-3.5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-sm text-muted leading-relaxed">&ldquo;{item.text}&rdquo;</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
