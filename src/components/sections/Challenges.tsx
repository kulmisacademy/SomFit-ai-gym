"use client";

import { Trophy, Star, Coins, Flame, ChevronRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useLanguage } from "@/contexts/LanguageContext";

const rewardIcons = [Star, Coins, Trophy, Flame];
const rewardValues = ["2,450", "180", "12", "14 days"];
const unlocked = [true, true, false, false, false];

export function Challenges() {
  const { t } = useLanguage();
  const rewards = [
    { Icon: rewardIcons[0], label: t.challenges.rewards.xp, value: rewardValues[0] },
    { Icon: rewardIcons[1], label: t.challenges.rewards.coins, value: rewardValues[1] },
    { Icon: rewardIcons[2], label: t.challenges.rewards.badges, value: rewardValues[2] },
    { Icon: rewardIcons[3], label: t.challenges.rewards.streak, value: rewardValues[3] },
  ];

  return (
    <section id="challenges" className="section">
      <div className="container-fit">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-10 items-start">
          <div>
            <SectionHeader badge={t.challenges.badge} title={t.challenges.title} subtitle={t.challenges.subtitle} center={false} />
            <div className="grid grid-cols-2 gap-3 mb-6">
              {rewards.map(({ Icon, label, value }) => (
                <div key={label} className="gym-card p-4">
                  <Icon className="w-4 h-4 text-primary mb-2" />
                  <p className="text-xl font-bold text-primary">{value}</p>
                  <p className="text-xs text-muted">{label}</p>
                </div>
              ))}
            </div>
            <button className="gym-btn-primary text-sm">
              {t.challenges.joinChallenge}
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-2">
            {t.challenges.levels.map((lvl, i) => (
              <div key={i} className={`gym-card p-4 flex items-center gap-4 ${unlocked[i] ? "border-primary/30" : "opacity-50"}`}>
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold ${unlocked[i] ? "bg-primary text-dark" : "bg-dark-border text-muted"}`}>
                  {i + 1}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-sm">{t.challenges.level} {i + 1}</p>
                  <p className="text-xs text-muted">{lvl.reps} {t.challenges.pushups}</p>
                </div>
                <span className="text-primary text-sm font-bold">+{lvl.xp} XP</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
