"use client";

import { Dumbbell, HeartPulse, Flower2, Zap, Home, Building2 } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useLanguage } from "@/contexts/LanguageContext";

const icons = [Dumbbell, HeartPulse, Flower2, Zap, Home, Building2, Home, Building2];

export function WorkoutCategories() {
  const { t } = useLanguage();

  return (
    <section className="section">
      <div className="container-fit">
        <SectionHeader badge={t.workoutCats.badge} title={t.workoutCats.title} />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {t.workoutCats.categories.map((cat, i) => {
            const Icon = icons[i] ?? Dumbbell;
            return (
              <div key={cat.name} className="gym-card p-5 hover:border-primary/50 transition-colors cursor-pointer group">
                <Icon className="w-6 h-6 text-primary mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold text-sm">{cat.name}</h3>
                <p className="text-xs text-muted mt-1">{cat.count}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
