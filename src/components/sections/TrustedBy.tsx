"use client";

import { Building2 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const partners = ["FitZone Gym", "PowerHouse", "Wellness Hub", "Iron Temple", "Flex Studio", "Peak Performance"];

export function TrustedBy() {
  const { t } = useLanguage();

  return (
    <section className="py-10 border-y border-dark-border bg-dark-card overflow-hidden">
      <div className="container-fit mb-4">
        <p className="text-center text-sm text-muted flex items-center justify-center gap-2">
          <Building2 className="w-4 h-4 text-primary" />
          {t.trusted.title}
        </p>
      </div>
      <div className="flex overflow-hidden">
        <div className="animate-marquee flex gap-12 whitespace-nowrap">
          {[...partners, ...partners].map((name, i) => (
            <span key={i} className="text-muted font-semibold text-sm flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary/50" />
              {name}
            </span>
          ))}
        </div>
      </div>
      <p className="text-center text-xs text-muted mt-4">{t.trusted.comingSoon}</p>
    </section>
  );
}
