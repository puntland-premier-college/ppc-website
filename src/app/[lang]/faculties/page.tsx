import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { departmentsOfFaculty, getCatalog, programsOfFaculty } from "@/lib/academics";
import { pageMetadata } from "@/lib/seo";
import { hasLocale, href , type Locale } from "@/i18n/config";
import { plural, tx } from "@/i18n/format";
import { getDictionary } from "@/i18n/get-dictionary";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { ButtonLink } from "@/components/ui/button";

import { Suspense } from "react";
import { FacultyBlocksSkeleton } from "@/components/ui/skeletons";
export async function generateMetadata({ params }: PageProps<"/[lang]/faculties">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const m = getDictionary(lang).faculties.meta;
  return pageMetadata({ locale: lang, path: "/faculties", title: m.title, description: m.description });
}

export default async function FacultiesPage({ params }: PageProps<"/[lang]/faculties">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const t = dict.faculties;
  return (
    <>
      <PageHero
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        text={t.hero.text}
        crumbsLabel={dict.a11y.breadcrumb}
        crumbs={[{ label: dict.nav.home, href: href(lang) }, { label: dict.nav.faculties }]}
      />
      <Suspense fallback={<FacultyBlocksSkeleton />}>
        <FacultiesList lang={lang} />
      </Suspense>
    </>
  );
}

async function FacultiesList({ lang }: { lang: Locale }) {
  const dict = getDictionary(lang);
  const t = dict.faculties;
  const catalog = await getCatalog();

  return (
    <Container className="py-16 sm:py-20">
      <div className="mt-12 space-y-20 sm:space-y-24">
        {catalog.faculties.map((f, i) => {
          const depts = departmentsOfFaculty(catalog, f.slug);
          const progCount = programsOfFaculty(catalog, f.slug).length;
          const name = tx(f.name, lang);
          const facultyHref = href(lang, `/faculties/${f.slug}`);
          return (
            <article key={f.slug} aria-labelledby={`f-${f.slug}`} className="reveal grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className={`relative lg:col-span-6 ${i % 2 ? "lg:order-2" : ""}`}>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={f.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                </div>
                <span aria-hidden className={`absolute -bottom-5 hidden bg-orange-500 px-5 py-3 font-serif text-3xl font-semibold text-navy-950 lg:block ${i % 2 ? "-left-5" : "-right-5"}`}>
                  0{i + 1}
                </span>
              </div>
              <div className="lg:col-span-6">
                <p className="text-xs font-semibold tracking-[0.14em] text-orange-700 uppercase">
                  {plural(depts.length, dict.common.departmentOne, dict.common.departmentsCount)} · {plural(progCount, dict.common.programOne, dict.common.programsCount)}
                </p>
                <h2 id={`f-${f.slug}`} className="mt-3 text-3xl leading-tight font-semibold text-navy-900 sm:text-4xl">
                  {name}
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-muted">{tx(f.description, lang)}</p>
                <h3 className="mt-8 font-sans text-xs font-semibold tracking-[0.14em] text-muted uppercase">{t.departmentsHeading}</h3>
                <ul className="mt-3 divide-y divide-line border-y border-line">
                  {depts.map((d) => (
                    <li key={d.slug}>
                      <Link href={href(lang, `/departments#${d.slug}`)} className="flex items-center justify-between py-3 text-navy-900 hover:text-orange-700">
                        {tx(d.name, lang)}
                        <span aria-hidden>→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <ButtonLink href={facultyHref} variant="secondary" className="mt-8" arrow>
                  {dict.common.exploreFaculty}
                  <span className="sr-only">: {name}</span>
                </ButtonLink>
              </div>
            </article>
          );
        })}
      </div>
    </Container>
  );
}
