"use client";

import { useState } from "react";
import { Menu, X, Dumbbell } from "lucide-react";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { useLanguage } from "@/contexts/LanguageContext";

export function Navbar() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  const links = [
    { label: t.nav.features, href: "#features" },
    { label: t.nav.aiCoach, href: "#ai-coach" },
    { label: t.nav.exercises, href: "#exercises" },
    { label: t.nav.challenges, href: "#challenges" },
    { label: t.nav.nutrition, href: "#nutrition" },
    { label: t.nav.pricing, href: "#pricing" },
    { label: t.nav.faq, href: "#faq" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="container-fit flex items-center justify-between h-16">
        <a href="#" className="flex items-center gap-2 flex-shrink-0">
          <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
            <Dumbbell className="w-5 h-5 text-dark" />
          </div>
          <span className="font-heading font-bold text-lg">
            Som<span className="text-gym">Fit</span>
          </span>
        </a>

        <nav className="hidden xl:flex items-center gap-4 2xl:gap-6">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-muted hover:text-primary transition-colors">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <LanguageSwitcher />
          <a href="#download" className="gym-btn-primary text-sm px-5 py-2.5">
            {t.common.startFree}
          </a>
        </div>

        <div className="flex md:hidden items-center gap-2">
          <LanguageSwitcher />
          <button onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-dark-border bg-dark-card px-4 py-4 flex flex-col gap-2 max-h-[70vh] overflow-y-auto">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-muted hover:text-primary py-2 text-sm">
              {l.label}
            </a>
          ))}
          <a href="#download" className="gym-btn-primary text-center mt-2" onClick={() => setOpen(false)}>
            {t.common.startFree}
          </a>
        </div>
      )}
    </header>
  );
}
