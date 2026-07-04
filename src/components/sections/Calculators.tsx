"use client";

import { useState } from "react";
import { Calculator, Droplets, Flame, Scale } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useLanguage } from "@/contexts/LanguageContext";

type CalcType = "bmi" | "calories" | "water" | "macro";

export function Calculators() {
  const { t } = useLanguage();
  const [active, setActive] = useState<CalcType>("bmi");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState<"male" | "female">("male");
  const [result, setResult] = useState<string | null>(null);

  const getBmiCategory = (bmi: number) => {
    if (bmi < 18.5) return t.calculators.results.underweight;
    if (bmi < 25) return t.calculators.results.normal;
    if (bmi < 30) return t.calculators.results.overweight;
    return t.calculators.results.obese;
  };

  const calculate = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    const a = parseFloat(age);
    if (active === "bmi" && w && h) {
      const bmi = w / ((h / 100) ** 2);
      setResult(`${t.calculators.results.bmi}: ${bmi.toFixed(1)} (${getBmiCategory(bmi)})`);
    } else if (active === "calories" && w && h && a) {
      const bmr = gender === "male" ? 10 * w + 6.25 * h - 5 * a + 5 : 10 * w + 6.25 * h - 5 * a - 161;
      setResult(`${t.calculators.results.dailyCalories}: ${Math.round(bmr * 1.55)} kcal`);
    } else if (active === "water" && w) {
      const water = w * 0.033;
      setResult(`${t.calculators.results.dailyWater}: ${water.toFixed(1)}L`);
    } else if (active === "macro" && w) {
      setResult(`${t.calculators.results.macros}: ${Math.round(w * 1.6)}g protein | ${Math.round(w * 0.8)}g fat`);
    }
  };

  const tabs = [
    { id: "bmi" as const, label: t.calculators.tabs.bmi, Icon: Scale },
    { id: "calories" as const, label: t.calculators.tabs.calories, Icon: Flame },
    { id: "water" as const, label: t.calculators.tabs.water, Icon: Droplets },
    { id: "macro" as const, label: t.calculators.tabs.macros, Icon: Calculator },
  ];

  const inputClass = "w-full input-gym px-4 py-3 text-sm";

  return (
    <section id="calculators" className="section">
      <div className="container-fit max-w-2xl">
        <SectionHeader badge={t.calculators.badge} title={t.calculators.title} />

        <div className="gym-card overflow-hidden">
          <div className="flex border-b border-dark-border overflow-x-auto">
            {tabs.map(({ id, label, Icon }) => (
              <button
                key={id}
                onClick={() => { setActive(id); setResult(null); }}
                className={`flex-1 min-w-[80px] flex items-center justify-center gap-1.5 py-3 text-xs sm:text-sm font-medium ${
                  active === id ? "text-primary border-b-2 border-primary bg-primary/5" : "text-muted"
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>

          <div className="p-5 sm:p-6 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-muted mb-1 block">{t.calculators.weight}</label>
                <input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} className={inputClass} placeholder="70" />
              </div>
              {(active === "bmi" || active === "calories") && (
                <div>
                  <label className="text-xs text-muted mb-1 block">{t.calculators.height}</label>
                  <input type="number" value={height} onChange={(e) => setHeight(e.target.value)} className={inputClass} placeholder="175" />
                </div>
              )}
              {active === "calories" && (
                <>
                  <div>
                    <label className="text-xs text-muted mb-1 block">{t.calculators.age}</label>
                    <input type="number" value={age} onChange={(e) => setAge(e.target.value)} className={inputClass} placeholder="25" />
                  </div>
                  <div>
                    <label className="text-xs text-muted mb-1 block">{t.calculators.gender}</label>
                    <select value={gender} onChange={(e) => setGender(e.target.value as "male" | "female")} className={inputClass}>
                      <option value="male">{t.calculators.male}</option>
                      <option value="female">{t.calculators.female}</option>
                    </select>
                  </div>
                </>
              )}
            </div>
            <button onClick={calculate} className="gym-btn-primary w-full text-sm">{t.common.calculate}</button>
            {result && (
              <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 text-center">
                <p className="text-primary font-bold">{result}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
