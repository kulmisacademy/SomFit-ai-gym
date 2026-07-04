"use client";

import { useState } from "react";
import { Mail, ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export function Newsletter() {
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="section bg-dark-card border-t border-dark-border">
      <div className="container-fit max-w-xl text-center">
        <Mail className="w-8 h-8 text-primary mx-auto mb-3" />
        <h2 className="font-heading text-2xl sm:text-3xl font-bold mb-2">{t.newsletter.title}</h2>
        <p className="text-muted text-sm mb-6">{t.newsletter.subtitle}</p>
        {submitted ? (
          <div className="gym-card p-5 border-primary/30">
            <p className="font-semibold text-primary">{t.newsletter.successTitle}</p>
            <p className="text-sm text-muted mt-1">{t.newsletter.successSubtitle}</p>
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); if (email) setSubmitted(true); }} className="flex flex-col sm:flex-row gap-2">
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t.newsletter.placeholder} required
              className="flex-1 input-gym px-4 py-3 text-sm" />
            <button type="submit" className="gym-btn-primary text-sm whitespace-nowrap">
              {t.common.join} <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
