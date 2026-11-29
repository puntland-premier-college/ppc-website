import "server-only";
import type { Locale } from "./config";
import en, { type Dictionary } from "./dictionaries/en";
import so from "./dictionaries/so";

const dictionaries: Record<Locale, Dictionary> = { en, so };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary };
