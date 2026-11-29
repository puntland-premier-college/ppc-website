import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { locales, ogLocales, type Locale } from "@/i18n/config";

interface PageMetaInput {
  locale: Locale;
  /** Path without the locale prefix, e.g. "/programs". Use "/" for home. */
  path: string;
  title: string;
  description: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  /** Use the title as-is instead of applying the "| PPC" template. */
  absoluteTitle?: boolean;
}

/** Builds per-page metadata with canonical URL, hreflang alternates, Open Graph and Twitter cards. */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  image = "/og-image.jpg",
  type = "website",
  publishedTime,
  absoluteTitle,
}: PageMetaInput): Metadata {
  const suffix = path === "/" ? "" : path;
  const languages: Record<string, string> = Object.fromEntries(
    locales.map((l) => [l, `/${l}${suffix}`]),
  );
  languages["x-default"] = `/en${suffix}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: `/${locale}${suffix}`, languages },
    openGraph: {
      type,
      siteName: siteConfig.name,
      title,
      description,
      url: `/${locale}${suffix}`,
      locale: ogLocales[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocales[l]),
      images: [{ url: image, width: 1200, height: 630, alt: siteConfig.name }],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
