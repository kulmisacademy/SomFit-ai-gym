"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useLanguage } from "@/contexts/LanguageContext";

const prices = ["$0", "$9.99", "$19.99", "Custom"];

export function Pricing() {
  const { t } = useLanguage();
  const [annual, setAnnual] = useState(false);
  const plans = t.pricing.plans;

  return (
    <section id="pricing" className="section section-alt">
      <div className="container-fit">
        <SectionHeader badge={t.pricing.badge} title={t.pricing.title} subtitle={t.pricing.subtitle} />

        <div className="flex justify-center mb-8 sm:mb-10 overflow-x-auto pb-1">
          <div className="inline-flex rounded-lg border border-dark-border p-1 bg-dark shrink-0">
            <button onClick={() => setAnnual(false)} className={`px-5 py-2 rounded text-sm font-medium transition-colors ${!annual ? "bg-primary text-dark" : "text-muted"}`}>
              {t.pricing.monthly}
            </button>
            <button onClick={() => setAnnual(true)} className={`px-5 py-2 rounded text-sm font-medium transition-colors ${annual ? "bg-primary text-dark" : "text-muted"}`}>
              {t.pricing.annual} {t.pricing.annualSave}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
          {plans.map((plan, i) => (
            <div key={plan.name} className={`gym-card p-6 flex flex-col ${i === 1 ? "border-primary ring-1 ring-primary/30" : ""}`}>
              {i === 1 && <span className="text-xs font-bold text-primary mb-2">{t.pricing.mostPopular}</span>}
              <h3 className="font-heading font-bold text-xl">{plan.name}</h3>
              <p className="text-muted text-sm mt-1 mb-4">{plan.description}</p>
              <p className="text-3xl font-bold text-gym mb-6">
                {i === 1 && annual ? "$7.99" : prices[i]}
                {plan.period && <span className="text-sm text-muted font-normal"> {plan.period}</span>}
              </p>
              <ul className="space-y-2 mb-6 flex-1">
                {plan.features.slice(0, 4).map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-muted">
                    <Check className="w-4 h-4 text-primary flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <button className={i === 1 ? "gym-btn-primary w-full text-sm" : "gym-btn-outline w-full text-sm"}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
