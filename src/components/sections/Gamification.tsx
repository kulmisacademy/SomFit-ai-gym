"use client";

import { Trophy, Crown, Medal } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useLanguage } from "@/contexts/LanguageContext";

const xpValues = [4850, 4200, 3900, 3650, 3400];
const streaks = [30, 25, 22, 18, 15];

export function Gamification() {
  const { t } = useLanguage();

  return (
    <section className="section section-alt">
      <div className="container-fit">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-start">
          <div>
            <SectionHeader badge={t.gamification.badge} title={t.gamification.title} subtitle={t.gamification.subtitle} center={false} />
            <div className="flex flex-wrap gap-2">
              {t.gamification.badges.map((badge) => (
                <span key={badge} className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
                  🏆 {badge}
                </span>
              ))}
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Trophy className="w-5 h-5 text-primary" />
              <h3 className="font-heading font-bold text-lg">{t.gamification.weeklyRankings}</h3>
            </div>
            <div className="space-y-2">
              {t.gamification.leaderboard.map((user, i) => (
                <div key={user.name} className={`gym-card p-4 flex items-center gap-3 ${i < 3 ? "border-primary/30" : ""}`}>
                  <span className="w-8 text-center">
                    {i === 0 ? <Crown className="w-5 h-5 text-yellow-500 mx-auto" /> :
                     i === 1 ? <Medal className="w-5 h-5 text-slate-400 mx-auto" /> :
                     i === 2 ? <Medal className="w-5 h-5 text-amber-600 mx-auto" /> :
                     <span className="text-sm font-bold text-muted">{i + 1}</span>}
                  </span>
                  <div className="flex-1">
                    <p className="font-semibold text-sm">{user.name}</p>
                    <p className="text-xs text-muted">🔥 {streaks[i]} {t.gamification.dayStreak}</p>
                  </div>
                  <p className="font-bold text-primary text-sm">{xpValues[i].toLocaleString()} XP</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
