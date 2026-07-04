"use client";

import { motion } from "framer-motion";
import {
  Brain, Utensils, Dumbbell, TrendingUp, Heart, Lightbulb,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";

const featureIcons = [Brain, Utensils, Dumbbell, TrendingUp, Heart, Lightbulb];
const featureColors = [
  "from-primary to-primary-dark",
  "from-accent to-orange-500",
  "from-primary-dark to-emerald-700",
  "from-emerald-500 to-teal-600",
  "from-energy to-orange-600",
  "from-teal-500 to-primary",
];

export function AIFeatures() {
  const { t } = useLanguage();

  return (
    <section id="features" className="section-padding bg-background gradient-mesh">
      <div className="container-fit">
        <div className="text-center mb-12 sm:mb-16">
          <Badge className="mb-4">{t.features.badge}</Badge>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-dark mb-4">
            {t.features.title}
          </h2>
          <p className="text-steel max-w-2xl mx-auto text-base sm:text-lg px-2">
            {t.features.subtitle}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {t.features.items.map((feature, i) => {
            const Icon = featureIcons[i];
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <Card hover className="h-full group border-dark/5">
                  <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br ${featureColors[i]} flex items-center justify-center mb-4 sm:mb-5 group-hover:scale-110 transition-transform shadow-lg`}>
                    <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                  </div>
                  <h3 className="font-heading font-bold text-lg sm:text-xl text-dark mb-2">{feature.title}</h3>
                  <p className="text-steel text-sm leading-relaxed">{feature.description}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
