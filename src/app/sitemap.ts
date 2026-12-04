import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getNews, hasNews } from "@/content/news";
import { getCatalog } from "@/lib/academics";
import { locales } from "@/i18n/config";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const catalog = await getCatalog();
  const paths: { path: string; priority: number; lastModified?: string }[] = [
    { path: "", priority: 1 },
    { path: "/about", priority: 0.8 },
    { path: "/admissions", priority: 0.9 },
    { path: "/faculties", priority: 0.8 },
    { path: "/departments", priority: 0.7 },
    { path: "/programs", priority: 0.9 },
    { path: "/courses", priority: 0.7 },
    ...(hasNews ? [{ path: "/news", priority: 0.7 }] : []),
    { path: "/contact", priority: 0.6 },
    { path: "/student-services", priority: 0.5 },
    ...catalog.faculties.map((f) => ({ path: `/faculties/${f.slug}`, priority: 0.7 })),
    ...catalog.programs.map((p) => ({ path: `/programs/${p.slug}`, priority: 0.8 })),
    ...getNews().map((a) => ({ path: `/news/${a.slug}`, priority: 0.5, lastModified: a.date })),
  ];

  return paths.flatMap(({ path, priority, lastModified }) =>
    locales.map((locale) => ({
      url: `${siteConfig.url}/${locale}${path}`,
      priority,
      ...(lastModified ? { lastModified } : {}),
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, `${siteConfig.url}/${l}${path}`])),
      },
    })),
  );
}
