"use client";

import { useState, useEffect } from "react";
import { Camera, CheckCircle, Hash, Trophy, Dumbbell } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useLanguage } from "@/contexts/LanguageContext";

const stepIcons = [Camera, Dumbbell, Hash, CheckCircle, Trophy];

export function CameraDemo() {
  const { t } = useLanguage();
  const steps = t.camera.steps;
  const [activeStep, setActiveStep] = useState(0);
  const [repCount, setRepCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => {
        const next = (prev + 1) % steps.length;
        if (next === 2) setRepCount(0);
        return next;
      });
    }, 2500);
    return () => clearInterval(interval);
  }, [steps.length]);

  useEffect(() => {
    if (activeStep === 2) {
      const iv = setInterval(() => setRepCount((p) => (p < 10 ? p + 1 : p)), 400);
      return () => clearInterval(iv);
    }
  }, [activeStep]);

  return (
    <section className="section section-alt">
      <div className="container-fit">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 items-center">
          <div>
            <SectionHeader badge={t.camera.badge} title={t.camera.title} subtitle={t.camera.subtitle} center={false} />
            <div className="space-y-2">
              {steps.map((label, i) => {
                const Icon = stepIcons[i];
                return (
                  <div key={label} className={`flex items-center gap-3 p-3 rounded-lg transition-all ${
                    i === activeStep ? "gym-card border-primary/40" : i < activeStep ? "opacity-80" : "opacity-40"
                  }`}>
                    <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Icon className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-sm font-medium flex-1">{label}</span>
                    {i < activeStep && <CheckCircle className="w-4 h-4 text-primary" />}
                  </div>
                );
              })}
            </div>
          </div>
          <div className="gym-card p-8 text-center max-w-sm mx-auto w-full">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              {activeStep === 2 ? (
                <span className="text-4xl font-bold text-primary">{repCount}</span>
              ) : (
                <Camera className="w-10 h-10 text-primary" />
              )}
            </div>
            <p className="font-semibold mb-1">{steps[activeStep]}</p>
            {activeStep === 2 && <p className="text-xs text-muted">{t.camera.reps}</p>}
            {activeStep === 3 && <p className="text-xs text-primary">{t.camera.perfectForm}</p>}
            {activeStep === 4 && <p className="text-sm text-primary font-bold">{t.camera.xpEarned}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
