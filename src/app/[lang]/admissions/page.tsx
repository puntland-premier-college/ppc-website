import Image from "next/image";
import { notFound } from "next/navigation";
import { Building2, ChevronDown, FileCheck2, Globe2, GraduationCap, IdCard, ListChecks, NotebookPen } from "lucide-react";
import { platformLink } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";
import { hasLocale, href } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { InfoNote } from "@/components/ui/notices";
import { JsonLd } from "@/components/ui/json-ld";

export async function generateMetadata({ params }: PageProps<"/[lang]/admissions">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const m = getDictionary(lang).admissions.meta;
  return pageMetadata({ locale: lang, path: "/admissions", title: m.title, description: m.description });
}

const reqIcons = [GraduationCap, IdCard, ListChecks, NotebookPen];

export default async function AdmissionsPage({ params }: PageProps<"/[lang]/admissions">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const t = dict.admissions;
  const apply = platformLink("apply", lang);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: t.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
      <PageHero
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        text={t.hero.text}
        image="/images/students-outdoors.jpg"
        crumbsLabel={dict.a11y.breadcrumb}
        crumbs={[{ label: dict.nav.home, href: href(lang) }, { label: dict.nav.admissions }]}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={apply.configured ? apply.href : "#apply"} external={apply.external} externalLabel={dict.a11y.externalLink} size="lg" arrow>
            {t.apply.button}
          </ButtonLink>
          <ButtonLink href={href(lang, "/programs")} variant="outline-light" size="lg">
            {dict.home.hero.explore}
          </ButtonLink>
        </div>
      </PageHero>

      {/* Intro + ways to apply */}
      <section id="how-to-apply" aria-labelledby="how" className="py-20 sm:py-24">
        <Container className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-3xl leading-tight font-semibold text-navy-900 sm:text-4xl">{t.intro.title}</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">{t.intro.text}</p>
          </div>
          <div className="lg:col-span-7">
            <p className="eyebrow">{t.howToApply.eyebrow}</p>
            <h2 id="how" className="mt-4 text-3xl font-semibold text-navy-900">{t.howToApply.title}</h2>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <article className="border border-line p-7">
                <Globe2 aria-hidden className="size-7 text-orange-600" strokeWidth={1.5} />
                <h3 className="mt-4 text-xl font-semibold text-navy-900">{t.howToApply.online.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{apply.configured ? t.howToApply.online.text : t.howToApply.online.notConnected}</p>
                {apply.configured ? (
                  <ButtonLink href={apply.href} external={apply.external} externalLabel={dict.a11y.externalLink} variant="link" className="mt-4">
                    {t.apply.button}
                  </ButtonLink>
                ) : null}
              </article>
              <article className="border border-line p-7">
                <Building2 aria-hidden className="size-7 text-orange-600" strokeWidth={1.5} />
                <h3 className="mt-4 text-xl font-semibold text-navy-900">{t.howToApply.inPerson.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{t.howToApply.inPerson.text}</p>
                <ButtonLink href={href(lang, "/contact")} variant="link" className="mt-4" arrow>
                  {t.apply.contact}
                </ButtonLink>
              </article>
            </div>
          </div>
        </Container>
      </section>

      {/* Requirements */}
      <section id="requirements" aria-labelledby="req" className="bg-surface py-20 sm:py-24">
        <Container>
          <SectionHeading id="req" eyebrow={t.requirements.eyebrow} title={t.requirements.title} text={t.requirements.text} />
          <ul className="mt-12 grid grid-cols-1 gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
            {t.requirements.items.map((r, i) => {
              const Icon = reqIcons[i];
              return (
                <li key={r.title} className="bg-white p-7">
                  <Icon aria-hidden className="size-7 text-navy-700" strokeWidth={1.5} />
                  <h3 className="mt-4 text-xl font-semibold text-navy-900">{r.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{r.text}</p>
                </li>
              );
            })}
          </ul>
          <InfoNote className="mt-8">
            <p className="font-medium">{t.requirements.notice}</p>
          </InfoNote>
        </Container>
      </section>

      {/* Steps */}
      <section aria-labelledby="steps" className="py-20 sm:py-24">
        <Container className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading id="steps" eyebrow={t.steps.eyebrow} title={t.steps.title} />
            <div className="relative mt-10 hidden aspect-[4/3] overflow-hidden lg:block">
              <Image src="/images/writing.jpg" alt="" fill sizes="40vw" className="object-cover" />
            </div>
          </div>
          <ol className="lg:col-span-7">
            {t.steps.items.map((s, i) => (
              <li key={s.title} className="reveal relative flex gap-6 pb-12 last:pb-0">
                {i < t.steps.items.length - 1 ? <span aria-hidden className="absolute top-14 bottom-0 left-7 w-px bg-navy-100" /> : null}
                <span className="relative flex size-14 shrink-0 items-center justify-center bg-navy-900 font-serif text-xl font-semibold text-white">
                  {i + 1}
                </span>
                <div className="pt-2">
                  <h3 className="text-2xl font-semibold text-navy-900">{s.title}</h3>
                  <p className="mt-2 text-lg leading-relaxed text-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* FAQ */}
      <section id="faq" aria-labelledby="faq-title" className="border-t border-line bg-surface py-20 sm:py-24">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="faq-title" eyebrow={t.faq.eyebrow} title={t.faq.title} />
          </div>
          <div className="divide-y divide-line border-y border-line lg:col-span-8">
            {t.faq.items.map((f) => (
              <details key={f.q} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-serif text-xl font-semibold text-navy-900 marker:hidden [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <ChevronDown aria-hidden className="size-5 shrink-0 text-orange-600 transition-transform group-open:rotate-180" />
                </summary>
                <p className="pb-6 text-lg leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {/* Apply */}
      <section id="apply" aria-labelledby="apply-title" className="pattern-lines bg-navy-900 py-20 text-white sm:py-24">
        <Container className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <FileCheck2 aria-hidden className="size-9 text-orange-400" strokeWidth={1.5} />
            <h2 id="apply-title" className="mt-5 text-4xl font-semibold">{t.apply.title}</h2>
            <p className="mt-4 text-lg text-navy-100">{t.apply.text}</p>
            {!apply.configured ? <p className="mt-4 text-sm text-orange-300">{t.howToApply.online.notConnected}</p> : null}
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            {apply.configured ? (
              <ButtonLink href={apply.href} external={apply.external} externalLabel={dict.a11y.externalLink} size="lg" arrow>
                {t.apply.button}
              </ButtonLink>
            ) : null}
            <ButtonLink href={href(lang, "/contact")} variant={apply.configured ? "outline-light" : "primary"} size="lg" arrow={!apply.configured}>
              {t.apply.contact}
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
