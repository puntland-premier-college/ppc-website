import type { Locale } from "./config";
import type { LocalizedText } from "@/content/types";

/** Pick the string for the active locale (falls back to English). */
export function tx(text: LocalizedText, locale: Locale): string {
  return text[locale] || text.en;
}

/** Replace {placeholders} in a dictionary string. */
export function fmt(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? `{${key}}`));
}

/** Pick singular / plural dictionary strings. */
export function plural(count: number, one: string, many: string): string {
  return count === 1 ? one : fmt(many, { count });
}

const dateLocales: Record<Locale, string> = { en: "en-GB", so: "so-SO" };

export function formatDate(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(dateLocales[locale], {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}
