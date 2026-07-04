"use client";

import { Globe } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { localeLabels, type Locale } from "@/lib/i18n";

export function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();

  return (
    <div className="flex items-center gap-1 rounded-lg border border-dark-border p-0.5 bg-dark-card">
      {(Object.keys(localeLabels) as Locale[]).map((loc) => (
        <button
          key={loc}
          onClick={() => setLocale(loc)}
          className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors ${
            locale === loc ? "bg-primary text-dark" : "text-muted hover:text-foreground"
          }`}
        >
          {localeLabels[loc].flag}
        </button>
      ))}
    </div>
  );
}
