import { notFound } from "next/navigation";
import { getCatalog } from "@/lib/academics";
import { pageMetadata } from "@/lib/seo";
import { toProgramView } from "@/lib/views";
import { degreeLevels } from "@/content/types";
import { hasLocale, href } from "@/i18n/config";
import { tx } from "@/i18n/format";
import { getDictionary } from "@/i18n/get-dictionary";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { SampleNotice } from "@/components/ui/notices";
import { ProgramsCatalog } from "@/components/academics/programs-catalog";

export async function generateMetadata({ params }: PageProps<"/[lang]/programs">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const m = getDictionary(lang).programs.meta;
  return pageMetadata({ locale: lang, path: "/programs", title: m.title, description: m.description });
}

export default async function ProgramsPage({ params }: PageProps<"/[lang]/programs">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const t = dict.programs;
  const c = dict.common;
  const catalog = await getCatalog();

  const programs = catalog.programs.map((p) => toProgramView(catalog, p, lang, dict));
  const usedLevels = degreeLevels.filter((l) => catalog.programs.some((p) => p.level === l));

  return (
    <>
      <PageHero
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        text={t.hero.text}
        crumbsLabel={dict.a11y.breadcrumb}
        crumbs={[{ label: dict.nav.home, href: href(lang) }, { label: dict.nav.programs }]}
      />
      <Container className="py-14 sm:py-20">
        {catalog.isSample ? <SampleNotice className="mb-10" title={c.sampleDataTitle} text={c.sampleDataText} /> : null}
        <ProgramsCatalog
          programs={programs}
          faculties={catalog.faculties.map((f) => ({ value: f.slug, label: tx(f.name, lang) }))}
          departments={catalog.departments.map((d) => ({ value: d.slug, label: tx(d.name, lang), parent: d.facultySlug }))}
          levels={usedLevels.map((l) => ({ value: l, label: c.levels[l] }))}
          labels={{
            search: c.search,
            searchPlaceholder: t.searchPlaceholder,
            faculty: c.faculty,
            department: c.department,
            level: c.level,
            allFaculties: t.allFaculties,
            allDepartments: t.allDepartments,
            allLevels: t.allLevels,
            resultsOne: c.resultsOne,
            resultsMany: c.resultsMany,
            clearFilters: c.clearFilters,
            noResultsTitle: c.noResultsTitle,
            noResultsText: c.noResultsText,
            card: { code: c.code, viewProgram: c.viewProgram, duration: c.duration },
          }}
        />
      </Container>
    </>
  );
}
