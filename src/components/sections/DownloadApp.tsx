"use client";

import { Smartphone, QrCode } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export function DownloadApp() {
  const { t } = useLanguage();

  return (
    <section id="download" className="section">
      <div className="container-fit">
        <div className="gym-card p-6 sm:p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8 border-primary/20">
          <div className="text-center lg:text-left">
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold mb-3">{t.download.title}</h2>
            <p className="text-muted max-w-md mb-6">{t.download.subtitle}</p>
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
              <a href="#" className="gym-btn-primary text-sm">{t.download.appStore}</a>
              <a href="#" className="gym-btn-outline text-sm">{t.download.googlePlay}</a>
            </div>
            <p className="text-xs text-muted mt-4 flex items-center gap-2 justify-center lg:justify-start">
              <Smartphone className="w-4 h-4" />
              {t.download.requirements}
            </p>
          </div>
          <div className="gym-card p-6 text-center border-dashed border-dark-border">
            <QrCode className="w-24 h-24 text-muted mx-auto mb-2" />
            <p className="text-sm font-medium">{t.download.scanToDownload}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
