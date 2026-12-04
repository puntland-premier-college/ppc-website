import { notFound } from "next/navigation";
import { departmentsOfFaculty, facultyBySlug, getCatalog, programsOfDepartment, programsOfFaculty } from "@/lib/academics";
import { pageMetadata } from "@/lib/seo";
import { toProgramView } from "@/lib/views";
import { hasLocale, href, locales } from "@/i18n/config";
import { plural, tx } from "@/i18n/format";
import { getDictionary } from "@/i18n/get-dictionary";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { ProgramCard } from "@/components/academics/program-card";

import { Suspense } from "react";
import { DetailPageSkeleton } from "@/components/ui/skeletons";
export async function generateStaticParams() {
  const catalog = await getCatalog();
  const params = locales.flatMap((lang) => catalog.faculties.map((f) => ({ lang, slug: f.slug })));
  // Cache Components needs at least one param; an empty catalog builds a placeholder that 404s.
  return params.length ? params : locales.map((lang) => ({ lang, slug: "__placeholder__" }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/faculties/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const faculty = facultyBySlug(await getCatalog(), slug);
  if (!faculty) return {};
  return pageMetadata({
    locale: lang,
    path: `/faculties/${slug}`,
    title: tx(faculty.name, lang),
    description: tx(faculty.description, lang),
    image: faculty.image,
  });
}

async function FacultyDetail({ params }: { params: PageProps<"/[lang]/faculties/[slug]">["params"] }) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const catalog = await getCatalog();
  const faculty = facultyBySlug(catalog, slug);
  if (!faculty) notFound();
  const dict = getDictionary(lang);
  const t = dict.faculties;
  const name = tx(faculty.name, lang);
  const depts = departmentsOfFaculty(catalog, slug);
  const programs = programsOfFaculty(catalog, slug).map((p) => toProgramView(catalog, p, lang, dict));
  const cardLabels = { code: dict.common.code, viewProgram: dict.common.viewProgram, duration: dict.common.duration };

  return (
    <>
      <PageHero
        eyebrow={dict.nav.faculties}
        title={name}
        text={tx(faculty.description, lang)}
        image={faculty.image}
        crumbsLabel={dict.a11y.breadcrumb}
        crumbs={[{ label: dict.nav.home, href: href(lang) }, { label: dict.nav.faculties, href: href(lang, "/faculties") }, { label: name }]}
      >
        <p className="text-sm font-semibold tracking-[0.14em] text-orange-300 uppercase">
          {plural(depts.length, dict.common.departmentOne, dict.common.departmentsCount)} · {plural(programs.length, dict.common.programOne, dict.common.programsCount)}
        </p>
      </PageHero>

      <section aria-labelledby="depts" className="py-16 sm:py-20">
        <Container>
          <h2 id="depts" className="text-3xl font-semibold text-navy-900 sm:text-4xl">{t.detailDepartmentsTitle}</h2>
          <ul className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {depts.map((d) => {
              const progs = programsOfDepartment(catalog, d.slug);
              return (
                <li key={d.slug} id={d.slug} className="border border-line border-t-[3px] border-t-navy-900 p-7">
                  <h3 className="text-2xl font-semibold text-navy-900">{tx(d.name, lang)}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{tx(d.description, lang)}</p>
                  <p className="mt-6 text-xs font-semibold tracking-[0.12em] text-muted uppercase">{dict.departments.availablePrograms}</p>
                  {progs.length ? (
                    <ul className="mt-2 space-y-1.5">
                      {progs.map((p) => (
                        <li key={p.slug}>
                          <a href={href(lang, `/programs/${p.slug}`)} className="text-navy-700 underline-offset-4 hover:text-orange-700 hover:underline">
                            {tx(p.name, lang)}
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-2 text-sm text-muted">{dict.departments.noPrograms}</p>
                  )}
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="progs" className="border-t border-line bg-surface py-16 sm:py-20">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 id="progs" className="text-3xl font-semibold text-navy-900 sm:text-4xl">{t.programsHeading}</h2>
            <ButtonLink href={`${href(lang, "/courses")}?faculty=${slug}`} variant="link" arrow>{t.coursesLink}</ButtonLink>
          </div>
          <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {programs.map((p) => (
              <li key={p.slug}><ProgramCard program={p} labels={cardLabels} /></li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}

/** The header and body come from the database, so the whole page streams behind a skeleton. */
export default function FacultyPage({ params }: PageProps<"/[lang]/faculties/[slug]">) {
  return (
    <Suspense fallback={<DetailPageSkeleton />}>
      <FacultyDetail params={params} />
    </Suspense>
  );
}
