"use client";

import { useEffect } from "react";
import { X, Dumbbell } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  type Exercise,
  formatExerciseName,
  getExerciseGifUrl,
  formatBodypart,
} from "@/types/exercise";

interface ExerciseDetailModalProps {
  exercise: Exercise | null;
  loading?: boolean;
  onClose: () => void;
}

export function ExerciseDetailModal({ exercise, loading, onClose }: ExerciseDetailModalProps) {
  const { t } = useLanguage();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = exercise ? "hidden" : "";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [exercise, onClose]);

  if (!exercise) return null;
  const gifUrl = getExerciseGifUrl(exercise);

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80" onClick={onClose}>
      <div className="gym-card max-w-lg w-full max-h-[92dvh] sm:max-h-[90vh] overflow-y-auto rounded-t-2xl sm:rounded-xl" onClick={(e) => e.stopPropagation()}>
        <div className="relative">
          <div className="aspect-video bg-dark overflow-hidden rounded-t-xl">
            {gifUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={gifUrl} alt={exercise.name} className="w-full h-full object-contain" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-4xl">🏋️</div>
            )}
          </div>
          <button onClick={onClose} className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-dark-card border border-dark-border flex items-center justify-center">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          {loading ? (
            <div className="animate-pulse space-y-3">
              <div className="h-6 bg-dark-border rounded w-2/3" />
              <div className="h-4 bg-dark-border rounded" />
            </div>
          ) : (
            <>
              <h3 className="font-heading text-2xl font-bold mb-3">{formatExerciseName(exercise.name)}</h3>
              <div className="flex flex-wrap gap-2 mb-4">
                {exercise.bodyParts.map((bp) => (
                  <span key={bp} className="text-xs px-2 py-1 rounded bg-primary/10 text-primary">{formatBodypart(bp)}</span>
                ))}
              </div>
              <p className="text-sm text-muted capitalize mb-4">{exercise.targetMuscles.join(", ")} · {exercise.equipments.join(", ")}</p>
              {exercise.instructions && exercise.instructions.length > 0 && (
                <div>
                  <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                    <Dumbbell className="w-4 h-4 text-primary" />
                    {t.exerciseLib.instructions}
                  </h4>
                  <ol className="space-y-2">
                    {exercise.instructions.map((step, i) => (
                      <li key={i} className="text-sm text-muted flex gap-2">
                        <span className="text-primary font-bold">{i + 1}.</span>
                        {step.replace(/^Step:\d+\s*/, "")}
                      </li>
                    ))}
                  </ol>
                </div>
              )}
              <button className="gym-btn-primary w-full mt-6 text-sm">{t.common.startWorkout}</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
