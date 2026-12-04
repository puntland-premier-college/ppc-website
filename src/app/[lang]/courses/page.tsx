import { notFound } from "next/navigation";
import { getCatalog } from "@/lib/academics";
import { pageMetadata } from "@/lib/seo";
import { toCourseView } from "@/lib/views";
import { hasLocale, href , type Locale } from "@/i18n/config";
import { fmt, tx } from "@/i18n/format";
import { getDictionary } from "@/i18n/get-dictionary";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { CoursesCatalog } from "@/components/academics/courses-catalog";

import { Suspense } from "react";
import { CourseListSkeleton } from "@/components/ui/skeletons";
export async function generateMetadata({ params }: PageProps<"/[lang]/courses">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const m = getDictionary(lang).courses.meta;
  return pageMetadata({ locale: lang, path: "/courses", title: m.title, description: m.description });
}

export default async function CoursesPage({ params }: PageProps<"/[lang]/courses">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const t = dict.courses;
  return (
    <>
      <PageHero
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        text={t.hero.text}
        crumbsLabel={dict.a11y.breadcrumb}
        crumbs={[{ label: dict.nav.home, href: href(lang) }, { label: dict.nav.courses }]}
      />
      <Suspense fallback={<Container className="py-14 sm:py-20"><CourseListSkeleton /></Container>}>
        <CoursesList lang={lang} />
      </Suspense>
    </>
  );
}

async function CoursesList({ lang }: { lang: Locale }) {
  const dict = getDictionary(lang);
  const t = dict.courses;
  const c = dict.common;
  const catalog = await getCatalog();
  const courses = [...catalog.courses]
    .sort((a, b) => a.code.localeCompare(b.code, undefined, { numeric: true }))
    .map((course) => toCourseView(catalog, course, lang, dict));
  const years = [...new Set(catalog.courses.map((x) => x.year))].sort();

  return (
    <Container className="py-14 sm:py-20">
      <CoursesCatalog
        courses={courses}
        faculties={catalog.faculties.map((f) => ({ value: f.slug, label: tx(f.name, lang) }))}
        programs={catalog.programs.map((p) => ({ value: p.slug, label: tx(p.name, lang), parent: p.facultySlug }))}
        years={years.map((y) => ({ value: String(y), label: fmt(c.yearN, { n: y }) }))}
        labels={{
          search: c.search,
          searchPlaceholder: t.searchPlaceholder,
          faculty: c.faculty,
          program: c.program,
          year: c.year,
          allFaculties: dict.programs.allFaculties,
          allPrograms: t.allPrograms,
          allYears: t.allYears,
          resultsOne: c.resultsOne,
          resultsMany: c.resultsMany,
          clearFilters: c.clearFilters,
          noResultsTitle: c.noResultsTitle,
          noResultsText: c.noResultsText,
          card: { code: c.code, creditHours: c.creditHours, partOf: t.partOf },
        }}
      />
    </Container>
  );
}
