"use client";

import { useState, useEffect, useCallback } from "react";
import { Search, Loader2 } from "lucide-react";
import { ExerciseDetailModal } from "@/components/sections/ExerciseDetailModal";
import { BodypartFilters } from "@/components/sections/BodypartFilters";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  type Exercise,
  type ExerciseListResponse,
  type BodypartListResponse,
  type Bodypart,
  getExerciseGifUrl,
  formatExerciseName,
} from "@/types/exercise";

export function ExerciseLibrary() {
  const { t } = useLanguage();
  const [bodyparts, setBodyparts] = useState<Bodypart[]>([]);
  const [active, setActive] = useState("All");
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [total, setTotal] = useState(0);
  const [nextCursor, setNextCursor] = useState<string | undefined>();
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [selected, setSelected] = useState<Exercise | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/bodyparts")
      .then((r) => r.json())
      .then((data: BodypartListResponse) => {
        if (data.success) setBodyparts(data.data);
      })
      .catch(() => {});
  }, []);

  const loadExercises = useCallback(async (append = false, cursor?: string) => {
    if (append) setLoadingMore(true);
    else setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({ limit: "8" });
      if (active !== "All") params.set("bodyParts", active);
      if (search) params.set("name", search);
      if (cursor) params.set("after", cursor);
      const res = await fetch(`/api/exercises?${params}`);
      const data: ExerciseListResponse = await res.json();
      if (!data.success) throw new Error();
      setExercises((prev) => (append ? [...prev, ...data.data] : data.data));
      setTotal(data.meta.total);
      setNextCursor(data.meta.hasNextPage ? data.meta.nextCursor : undefined);
    } catch {
      setError(t.exerciseLib.failedLoad);
      if (!append) setExercises([]);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, [active, search, t.exerciseLib.failedLoad]);

  useEffect(() => { loadExercises(); }, [loadExercises]);

  const openExercise = async (ex: Exercise) => {
    setSelected(ex);
    if (ex.instructions?.length) return;
    setDetailLoading(true);
    try {
      const res = await fetch(`/api/exercises/${ex.exerciseId}`);
      const data = await res.json();
      if (data.success) setSelected(data.data);
    } finally {
      setDetailLoading(false);
    }
  };

  return (
    <section id="exercises" className="section section-alt">
      <div className="container-fit">
        <div className="mb-10">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-2">{t.exerciseLib.title}</h2>
          <p className="text-muted">{t.exerciseLib.subtitle}</p>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); setSearch(searchInput.trim()); setActive("All"); }} className="relative mb-6 w-full max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
          <input
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder={t.exerciseLib.searchPlaceholder}
            className="w-full pl-11 pr-4 py-3 rounded-lg input-gym text-sm"
          />
        </form>

        <BodypartFilters bodyparts={bodyparts} active={active} onSelect={(v) => { setActive(v); setSearch(""); setSearchInput(""); }} />

        {!loading && !error && (
          <p className="text-sm text-muted mb-6">
            {t.common.showing} {exercises.length} {t.common.of} {total.toLocaleString()} {t.common.exercises}
          </p>
        )}

        {error && (
          <div className="text-center py-10">
            <p className="text-accent mb-4">{error}</p>
            <button onClick={() => loadExercises()} className="gym-btn-outline text-sm">{t.common.retry}</button>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {loading
            ? Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="gym-card aspect-[4/5] animate-pulse bg-dark-border/30" />
              ))
            : exercises.map((ex) => {
                const gif = getExerciseGifUrl(ex);
                return (
                  <button
                    key={ex.exerciseId}
                    onClick={() => openExercise(ex)}
                    className="gym-card overflow-hidden text-left hover:border-primary/50 transition-colors group"
                  >
                    <div className="aspect-video bg-dark overflow-hidden">
                      {gif ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={gif} alt={ex.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-muted text-3xl">🏋️</div>
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-sm line-clamp-2">{formatExerciseName(ex.name)}</h3>
                      <p className="text-xs text-muted mt-1 capitalize">{ex.targetMuscles[0]}</p>
                    </div>
                  </button>
                );
              })}
        </div>

        {nextCursor && !loading && (
          <div className="text-center mt-8">
            <button onClick={() => loadExercises(true, nextCursor)} disabled={loadingMore} className="gym-btn-outline text-sm">
              {loadingMore ? <Loader2 className="w-4 h-4 animate-spin" /> : t.common.loadMore}
            </button>
          </div>
        )}
      </div>

      <ExerciseDetailModal exercise={selected} loading={detailLoading} onClose={() => setSelected(null)} />
    </section>
  );
}
