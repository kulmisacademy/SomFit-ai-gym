"use client";

import { Brain, Utensils, Dumbbell, TrendingUp, Heart, Lightbulb } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useLanguage } from "@/contexts/LanguageContext";

const icons = [Brain, Utensils, Dumbbell, TrendingUp, Heart, Lightbulb];

export function Features() {
  const { t } = useLanguage();

  return (
    <section id="features" className="section">
      <div className="container-fit">
        <SectionHeader badge={t.features.badge} title={t.features.title} subtitle={t.features.subtitle} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {t.features.items.map((item, i) => {
            const Icon = icons[i];
            return (
              <div key={item.title} className="gym-card p-6 group hover:border-primary/50">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-heading font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
