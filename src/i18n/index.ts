import { pt, type Content } from "./pt";
import { en } from "./en";
import { es } from "./es";
import { fr } from "./fr";

export type Lang = "pt" | "en" | "es" | "fr";

export const langs: readonly Lang[] = ["pt", "en", "es", "fr"] as const;

export const isLang = (value: string): value is Lang =>
  (langs as readonly string[]).includes(value);

export const dictionaries: Record<Lang, Content> = { pt, en, es, fr };

/** Returns the dictionary for a language, falling back to Portuguese. */
export const getContent = (lang: Lang): Content => dictionaries[lang];

/** Normalises an arbitrary string (path segment, html lang) into a Lang. */
export const toLang = (value?: string): Lang =>
  value && isLang(value) ? value : "pt";

export type { Content };
