import { en } from "./en";
import { so } from "./so";
import type { Locale } from "./en";

export type { Locale, Translations } from "./en";
export { en, so };

export const translations = { en, so } as const;

export const localeLabels: Record<Locale, { label: string; flag: string }> = {
  en: { label: "English", flag: "🇬🇧" },
  so: { label: "Soomaali", flag: "🇸🇴" },
};
