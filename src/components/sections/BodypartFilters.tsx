"use client";

import type { Bodypart } from "@/types/exercise";
import { formatBodypart } from "@/types/exercise";
import { useLanguage } from "@/contexts/LanguageContext";

interface BodypartFiltersProps {
  bodyparts: Bodypart[];
  active: string;
  onSelect: (value: string) => void;
}

export function BodypartFilters({ bodyparts, active, onSelect }: BodypartFiltersProps) {
  const { t } = useLanguage();

  return (
    <div className="flex gap-2 mb-6 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-thin">
      <button
        onClick={() => onSelect("All")}
        className={`chip-gym px-4 py-2 text-sm font-medium shrink-0 ${active === "All" ? "active" : ""}`}
      >
        {t.common.all}
      </button>
      {bodyparts.map((bp) => (
        <button
          key={bp.name}
          onClick={() => onSelect(bp.name)}
          className={`chip-gym px-4 py-2 text-sm font-medium shrink-0 ${active === bp.name ? "active" : ""}`}
        >
          {formatBodypart(bp.name)}
        </button>
      ))}
    </div>
  );
}
