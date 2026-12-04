import Link from "next/link";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import { coursesOfProgram, departmentBySlug, facultyBySlug, getCatalog, programBySlug } from "@/lib/academics";
import { platformLink } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";
import { toProgramView } from "@/lib/views";
import { hasLocale, href, locales } from "@/i18n/config";
import { fmt, tx } from "@/i18n/format";
import { getDictionary } from "@/i18n/get-dictionary";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { JsonLd } from "@/components/ui/json-ld";
import { Placeholder } from "@/components/ui/notices";
import { ProgramCard } from "@/components/academics/program-card";

import { Suspense } from "react";
import { DetailPageSkeleton } from "@/components/ui/skeletons";
export async function generateStaticParams() {
  const catalog = await getCatalog();
  const params = locales.flatMap((lang) => catalog.programs.map((p) => ({ lang, slug: p.slug })));
  // Cache Components needs at least one param; an empty catalog builds a placeholder that 404s.
  return params.length ? params : locales.map((lang) => ({ lang, slug: "__placeholder__" }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/programs/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const catalog = await getCatalog();
  const program = programBySlug(catalog, slug);
  if (!program) return {};
  const dept = departmentBySlug(catalog, program.departmentSlug);
  return pageMetadata({
    locale: lang,
    path: `/programs/${slug}`,
    title: tx(program.name, lang),
    description: tx(program.description, lang),
    image: dept?.image,
  });
}

async function ProgramDetail({ params }: { params: PageProps<"/[lang]/programs/[slug]">["params"] }) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const catalog = await getCatalog();
  const program = programBySlug(catalog, slug);
  if (!program) notFound();

  const dict = getDictionary(lang);
  const c = dict.common;
  const t = dict.programs.detail;
  const view = toProgramView(catalog, program, lang, dict);
  const faculty = facultyBySlug(catalog, program.facultySlug);
  const courses = coursesOfProgram(catalog, slug);
  const related = catalog.programs
    .filter((p) => p.slug !== slug && p.departmentSlug === program.departmentSlug)
    .concat(catalog.programs.filter((p) => p.slug !== slug && p.facultySlug === program.facultySlug && p.departmentSlug !== program.departmentSlug))
    .slice(0, 3)
    .map((p) => toProgramView(catalog, p, lang, dict));
  const apply = platformLink("apply", lang);

  const facts: { label: string; value: React.ReactNode }[] = [
    { label: c.code, value: <span className="font-mono">{program.code}</span> },
    { label: c.level, value: view.levelLabel },
    { label: c.faculty, value: faculty ? <Link className="text-navy-700 hover:text-orange-700 hover:underline" href={href(lang, `/faculties/${faculty.slug}`)}>{view.facultyName}</Link> : "—" },
    { label: c.department, value: <Link className="text-navy-700 hover:text-orange-700 hover:underline" href={href(lang, `/departments#${program.departmentSlug}`)}>{view.departmentName}</Link> },
    { label: c.duration, value: view.durationLabel ?? <Placeholder>{c.toBeConfirmed}</Placeholder> },
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "EducationalOccupationalProgram",
          name: view.name,
          description: view.description,
          educationalCredentialAwarded: view.levelLabel,
          provider: { "@type": "CollegeOrUniversity", name: siteConfig.name, url: siteConfig.url },
          url: `${siteConfig.url}${view.href}`,
          inLanguage: lang,
          ...(program.durationYears ? { timeToComplete: `P${program.durationYears}Y` } : {}),
        }}
      />
      <PageHero
        eyebrow={`${view.levelLabel} · ${program.code}`}
        title={view.name}
        text={view.description}
        image={view.image}
        crumbsLabel={dict.a11y.breadcrumb}
        crumbs={[{ label: dict.nav.home, href: href(lang) }, { label: dict.nav.programs, href: href(lang, "/programs") }, { label: view.name }]}
      >
        <ButtonLink href={apply.href} external={apply.external} externalLabel={dict.a11y.externalLink} size="lg" arrow>
          {dict.nav.applyNow}
        </ButtonLink>
      </PageHero>

      <Container className="grid grid-cols-1 gap-12 py-16 sm:py-20 lg:grid-cols-12">
        <div className="lg:col-span-8">

          <section aria-labelledby="overview">
            <h2 id="overview" className="text-3xl font-semibold text-navy-900">{t.overview}</h2>
            <p className="mt-5 text-lg leading-relaxed text-ink">{view.description}</p>
          </section>

          <section aria-labelledby="admission" className="mt-14">
            <h2 id="admission" className="text-3xl font-semibold text-navy-900">{t.admission}</h2>
            <p className="mt-5 text-lg leading-relaxed text-ink">
              {program.admissionInfo ? tx(program.admissionInfo, lang) : t.admissionGeneric}
            </p>
            <ButtonLink href={href(lang, "/admissions")} variant="link" arrow className="mt-4">{dict.nav.admissions}</ButtonLink>
          </section>

          <section aria-labelledby="courses" className="mt-14">
            <h2 id="courses" className="text-3xl font-semibold text-navy-900">{t.courses}</h2>
            {courses.length ? (
              <div className="mt-6 overflow-x-auto">
                <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b-2 border-navy-900 text-xs tracking-[0.1em] text-muted uppercase">
                      <th scope="col" className="py-3 pr-4 font-semibold">{c.code}</th>
                      <th scope="col" className="py-3 pr-4 font-semibold">{t.tableCourse}</th>
                      <th scope="col" className="py-3 pr-4 font-semibold">{c.year}</th>
                      <th scope="col" className="py-3 font-semibold">{c.creditHours}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {courses.map((course) => (
                      <tr key={course.code} className="border-b border-line align-top">
                        <td className="py-4 pr-4 font-mono text-navy-700">{course.code}</td>
                        <td className="py-4 pr-4">
                          <p className="font-semibold text-ink">{tx(course.title, lang)}</p>
                          <p className="mt-1 text-muted">{tx(course.description, lang)}</p>
                        </td>
                        <td className="py-4 pr-4 whitespace-nowrap">{fmt(c.yearN, { n: course.year })}</td>
                        <td className="py-4">{course.creditHours ?? "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="mt-5 text-muted">{t.noCourses}</p>
            )}
          </section>
        </div>

        <aside className="lg:col-span-4">
          <div className="space-y-6 lg:sticky lg:top-32">
            <section aria-labelledby="facts" className="border border-line border-t-[3px] border-t-orange-500 p-6">
              <h2 id="facts" className="font-sans text-xs font-semibold tracking-[0.14em] text-muted uppercase">{t.keyFacts}</h2>
              <dl className="mt-4 divide-y divide-line">
                {facts.map((f) => (
                  <div key={f.label} className="grid grid-cols-5 gap-3 py-3 text-sm">
                    <dt className="col-span-2 text-muted">{f.label}</dt>
                    <dd className="col-span-3 font-medium text-ink">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
            <section aria-labelledby="apply-box" className="bg-navy-900 p-6 text-white">
              <h2 id="apply-box" className="text-2xl font-semibold">{t.applyTitle}</h2>
              <p className="mt-2 text-navy-100">{t.applyText}</p>
              <div className="mt-5 flex flex-col gap-2">
                <ButtonLink href={apply.href} external={apply.external} externalLabel={dict.a11y.externalLink} arrow>{dict.nav.applyNow}</ButtonLink>
                <ButtonLink href={href(lang, "/contact")} variant="outline-light">{dict.admissions.apply.contact}</ButtonLink>
              </div>
            </section>
          </div>
        </aside>
      </Container>

      {related.length ? (
        <section aria-labelledby="related" className="border-t border-line bg-surface py-16 sm:py-20">
          <Container>
            <h2 id="related" className="text-3xl font-semibold text-navy-900">{t.relatedPrograms}</h2>
            <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
              {related.map((p) => (
                <li key={p.slug}>
                  <ProgramCard program={p} labels={{ code: c.code, viewProgram: c.viewProgram, duration: c.duration }} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}
    </>
  );
}

/** The header and body come from the database, so the whole page streams behind a skeleton. */
export default function ProgramPage({ params }: PageProps<"/[lang]/programs/[slug]">) {
  return (
    <Suspense fallback={<DetailPageSkeleton />}>
      <ProgramDetail params={params} />
    </Suspense>
  );
}
