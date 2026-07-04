"use client";

import { ArrowRight, Play, Zap, Target, Brain } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className="min-h-[100dvh] flex items-center gradient-hero pt-20 pb-10 sm:pb-0 overflow-hidden">
      <div className="container-fit py-8 sm:py-12 lg:py-16">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs sm:text-sm font-semibold mb-4 sm:mb-6">
              <Zap className="w-4 h-4" />
              {t.hero.badge}
            </span>

            <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-[1.1] mb-4 sm:mb-6">
              {t.hero.title}{" "}
              <span className="gradient-text block sm:inline">{t.hero.titleHighlight}</span>
            </h1>

            <p className="text-muted text-base sm:text-lg lg:text-xl max-w-lg mx-auto lg:mx-0 mb-6 sm:mb-8 leading-relaxed">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-8 sm:mb-10 max-w-md mx-auto lg:mx-0">
              <a href="#download" className="gym-btn-primary text-sm sm:text-base">
                {t.common.startFree}
                <ArrowRight className="w-5 h-5" />
              </a>
              <a href="#ai-coach" className="gym-btn-outline text-sm sm:text-base">
                <Play className="w-5 h-5 fill-current" />
                {t.common.watchDemo}
              </a>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-3 sm:gap-5 text-xs sm:text-sm text-muted">
              <span className="flex items-center justify-center lg:justify-start gap-2"><Zap className="w-4 h-4 text-primary shrink-0" />{t.hero.aiPowered}</span>
              <span className="flex items-center justify-center lg:justify-start gap-2"><Target className="w-4 h-4 text-primary shrink-0" />{t.hero.cameraTracking}</span>
              <span className="flex items-center justify-center lg:justify-start gap-2"><Brain className="w-4 h-4 text-primary shrink-0" />{t.hero.smartNutrition}</span>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end mt-4 lg:mt-0 px-6 sm:px-10 lg:px-0">
            <div className="relative animate-float scale-90 sm:scale-100">
              <div className="w-[220px] sm:w-[280px] rounded-[2.5rem] bg-dark p-3 shadow-2xl shadow-primary/20 mx-auto">
                <div className="rounded-[2rem] overflow-hidden bg-gradient-to-b from-primary/20 to-dark aspect-[9/19] flex flex-col">
                  <div className="p-4 sm:p-5 pt-6 sm:pt-8 text-center">
                    <p className="text-white/50 text-xs">{t.hero.todaysWorkout}</p>
                    <p className="text-white font-bold text-base sm:text-lg mt-1">{t.hero.workoutName}</p>
                  </div>
                  <div className="flex-1 px-3 sm:px-4 space-y-2">
                    {t.hero.exercises.map((ex, i) => (
                      <div key={ex} className="glass-dark rounded-xl px-3 py-2 flex items-center gap-2">
                        <span className="w-6 h-6 rounded-md bg-primary/30 text-white text-xs font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                        <span className="text-white text-[11px] sm:text-xs flex-1 truncate">{ex}</span>
                        {i === 0 && <span className="text-accent text-[10px] font-bold shrink-0">{t.common.active}</span>}
                      </div>
                    ))}
                  </div>
                  <div className="p-3 sm:p-4 m-3 sm:m-4 glass-dark rounded-xl">
                    <div className="flex justify-between text-[10px] text-white/60 mb-1.5">
                      <span>{t.common.progress}</span><span>68%</span>
                    </div>
                    <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full w-[68%] bg-gradient-to-r from-primary to-accent rounded-full" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute right-0 sm:-right-4 top-16 sm:top-20 gym-card px-3 sm:px-4 py-2 sm:py-3 text-left">
                <p className="text-[10px] sm:text-xs text-muted">{t.hero.caloriesBurned}</p>
                <p className="text-lg sm:text-xl font-bold text-primary">342</p>
              </div>
              <div className="absolute left-0 sm:-left-4 bottom-20 sm:bottom-28 gym-card px-3 sm:px-4 py-2 sm:py-3 text-left">
                <p className="text-[10px] sm:text-xs text-muted">{t.hero.streak}</p>
                <p className="text-base sm:text-lg font-bold text-accent">🔥 {t.hero.streakDays}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
