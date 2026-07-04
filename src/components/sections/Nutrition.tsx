"use client";

import { Flame, Beef, Droplets, UtensilsCrossed } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useLanguage } from "@/contexts/LanguageContext";

const macroIcons = [Flame, Beef, Droplets];
const macroValues = ["2,100", "145g", "6/8"];
const macroTargets = ["2,400", "160g", "8"];
const foodCals = [420, 580, 180, 320, 390, 120];

export function Nutrition() {
  const { t } = useLanguage();
  const macroLabels = [t.nutrition.macros.calories, t.nutrition.macros.protein, t.nutrition.macros.water];

  return (
    <section id="nutrition" className="section section-alt">
      <div className="container-fit">
        <SectionHeader badge={t.nutrition.badge} title={t.nutrition.title} subtitle={t.nutrition.subtitle} />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-8 sm:mb-10">
          {macroLabels.map((label, i) => {
            const Icon = macroIcons[i];
            return (
              <div key={label} className="gym-card p-5 text-center">
                <Icon className="w-6 h-6 text-primary mx-auto mb-2" />
                <p className="text-xs text-muted">{label}</p>
                <p className="text-2xl font-bold text-primary mt-1">{macroValues[i]}</p>
                <p className="text-xs text-muted mt-1">{t.nutrition.target}: {macroTargets[i]}</p>
              </div>
            );
          })}
        </div>

        <div className="flex items-center gap-2 mb-4">
          <UtensilsCrossed className="w-5 h-5 text-primary" />
          <h3 className="font-heading font-bold text-lg">{t.nutrition.recipesTitle}</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {t.nutrition.foods.map((food, i) => (
            <div key={food.name} className="gym-card p-4 hover:border-primary/40 transition-colors">
              <h4 className="font-semibold text-sm">{food.name}</h4>
              <div className="flex gap-3 mt-1 text-xs text-muted">
                <span>{foodCals[i]} cal</span>
                <span className="text-primary">{food.protein}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
