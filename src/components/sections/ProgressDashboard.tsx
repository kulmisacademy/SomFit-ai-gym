"use client";

import { TrendingDown, Clock, Zap, Award } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useLanguage } from "@/contexts/LanguageContext";

const icons = [TrendingDown, Zap, Clock, Award];
const chartData = [40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88];
const statValues = ["72.5", "12,450", "24", "12"];

export function ProgressDashboard() {
  const { t } = useLanguage();

  return (
    <section className="section gradient-mesh">
      <div className="container-fit">
        <SectionHeader badge={t.progress.badge} title={t.progress.title} />
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
          {t.progress.stats.map((stat, i) => {
            const Icon = icons[i];
            return (
              <div key={stat.label} className="gym-card p-5">
                <div className="flex items-center justify-between mb-3">
                  <Icon className="w-5 h-5 text-primary" />
                  <span className="text-xs font-semibold text-accent">{stat.change}</span>
                </div>
                <p className="text-2xl font-bold text-gym">{statValues[i]}</p>
                <p className="text-xs text-muted">{stat.unit}</p>
                <p className="text-sm text-muted mt-1">{stat.label}</p>
              </div>
            );
          })}
        </div>
        <div className="gym-card p-6 sm:p-8">
          <h3 className="font-heading font-bold mb-6">{t.progress.weeklyActivity}</h3>
          <div className="flex items-end gap-1.5 sm:gap-2 h-40 sm:h-48">
            {chartData.map((h, i) => (
              <div key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-primary to-accent transition-all hover:opacity-80" style={{ height: `${h}%` }} />
            ))}
          </div>
          <div className="flex justify-between mt-3 text-[9px] sm:text-xs text-muted gap-1 overflow-x-auto">
            {t.progress.months.map((m) => <span key={m} className="shrink-0">{m}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
