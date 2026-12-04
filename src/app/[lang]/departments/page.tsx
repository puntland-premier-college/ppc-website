import Link from "next/link";
import { notFound } from "next/navigation";
import { GraduationCap } from "lucide-react";
import { departmentsOfFaculty, getCatalog, programsOfDepartment } from "@/lib/academics";
import { pageMetadata } from "@/lib/seo";
import { hasLocale, href , type Locale } from "@/i18n/config";
import { tx } from "@/i18n/format";
import { getDictionary } from "@/i18n/get-dictionary";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";

import { Suspense } from "react";
import { DepartmentGroupsSkeleton } from "@/components/ui/skeletons";
export async function generateMetadata({ params }: PageProps<"/[lang]/departments">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const m = getDictionary(lang).departments.meta;
  return pageMetadata({ locale: lang, path: "/departments", title: m.title, description: m.description });
}

export default async function DepartmentsPage({ params }: PageProps<"/[lang]/departments">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const t = dict.departments;
  return (
    <>
      <PageHero
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        text={t.hero.text}
        crumbsLabel={dict.a11y.breadcrumb}
        crumbs={[{ label: dict.nav.home, href: href(lang) }, { label: dict.nav.departments }]}
      />
      <Suspense fallback={<DepartmentGroupsSkeleton />}>
        <DepartmentsList lang={lang} />
      </Suspense>
    </>
  );
}

async function DepartmentsList({ lang }: { lang: Locale }) {
  const dict = getDictionary(lang);
  const t = dict.departments;
  const catalog = await getCatalog();

  return (
    <Container className="py-16 sm:py-20">

      <nav aria-label={t.jumpTo} className="mt-10 flex flex-wrap gap-2">
        {catalog.faculties.map((f) => (
          <a key={f.slug} href={`#faculty-${f.slug}`} className="border border-line px-3.5 py-2 text-sm font-medium text-navy-900 transition-colors hover:border-navy-900">
            {tx(f.name, lang)}
          </a>
        ))}
      </nav>

      <div className="mt-14 space-y-16">
        {catalog.faculties.map((f) => (
          <section key={f.slug} id={`faculty-${f.slug}`} aria-labelledby={`h-${f.slug}`} className="grid grid-cols-1 gap-8 border-t-2 border-navy-900 pt-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold tracking-[0.14em] text-orange-700 uppercase">{dict.common.faculty}</p>
              <h2 id={`h-${f.slug}`} className="mt-2 text-3xl leading-tight font-semibold text-navy-900">
                <Link href={href(lang, `/faculties/${f.slug}`)} className="hover:text-navy-700">{tx(f.name, lang)}</Link>
              </h2>
            </div>
            <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
              {departmentsOfFaculty(catalog, f.slug).map((d) => {
                const progs = programsOfDepartment(catalog, d.slug);
                return (
                  <li key={d.slug} id={d.slug} className="flex flex-col bg-surface p-6 target:ring-2 target:ring-orange-500">
                    <h3 className="text-xl font-semibold text-navy-900">{tx(d.name, lang)}</h3>
                    <p className="mt-1 text-sm text-muted">{dict.common.faculty}: {tx(f.name, lang)}</p>
                    <p className="mt-3 leading-relaxed text-ink">{tx(d.description, lang)}</p>
                    <div className="mt-5 border-t border-line pt-4">
                      <p className="text-xs font-semibold tracking-[0.12em] text-muted uppercase">{t.availablePrograms}</p>
                      {progs.length ? (
                        <ul className="mt-2 space-y-2">
                          {progs.map((p) => (
                            <li key={p.slug} className="flex gap-2">
                              <GraduationCap aria-hidden className="mt-0.5 size-4 shrink-0 text-orange-600" />
                              <Link href={href(lang, `/programs/${p.slug}`)} className="text-navy-700 underline-offset-4 hover:text-orange-700 hover:underline">
                                {tx(p.name, lang)}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="mt-2 text-sm text-muted">{t.noPrograms}</p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </Container>
  );
}
