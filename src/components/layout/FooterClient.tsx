"use client";

import { Dumbbell } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export function FooterClient() {
  const { t } = useLanguage();
  const sections = [
    { title: t.footer.sections.company, links: t.footer.links.company },
    { title: t.footer.sections.resources, links: t.footer.links.resources },
    { title: t.footer.sections.support, links: t.footer.links.support },
    { title: t.footer.sections.legal, links: t.footer.links.legal },
  ];

  return (
    <footer className="bg-dark border-t border-dark-border pt-16 pb-8">
      <div className="container-fit">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10 mb-10 sm:mb-12 text-center sm:text-left">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
                <Dumbbell className="w-5 h-5 text-dark" />
              </div>
              <span className="font-heading font-bold text-lg">Som<span className="text-gym">Fit</span></span>
            </div>
            <p className="text-sm text-muted leading-relaxed">{t.footer.description}</p>
          </div>
          {sections.map((s) => (
            <div key={s.title}>
              <h4 className="font-semibold text-sm mb-4">{s.title}</h4>
              <ul className="space-y-2">
                {s.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-muted hover:text-primary transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-dark-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted">© 2026 SomFit. {t.footer.copyright}</p>
          <p className="text-xs text-muted">{t.common.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
