import { Suspense } from "react";
import { FacultyCardsSkeleton, ProgramCardsSkeleton } from "@/components/ui/skeletons";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  BookOpenCheck,
  Briefcase,
  ClipboardCheck,
  FileText,
  GraduationCap,
  HeartHandshake,
  Laptop,
  Route,
  Search,
  Send,
  ShieldCheck,
  Users,
  UserRound,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { getNews } from "@/content/news";
import { departmentsOfFaculty, getCatalog } from "@/lib/academics";
import { platformLink } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";
import { toProgramView } from "@/lib/views";
import { hasLocale, href , type Locale } from "@/i18n/config";
import { plural, tx } from "@/i18n/format";
import { getDictionary } from "@/i18n/get-dictionary";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { JsonLd } from "@/components/ui/json-ld";
import { FacultyCard } from "@/components/academics/faculty-card";
import { ProgramCard } from "@/components/academics/program-card";
import { NewsCard } from "@/components/news/news-card";

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = getDictionary(lang).home.meta;
  return pageMetadata({ locale: lang, path: "/", title: d.title, description: d.description, absoluteTitle: true });
}

const whyIcons = [Briefcase, Users, Laptop, HeartHandshake, Route, ShieldCheck];
const stepIcons = [Search, FileText, Send, ClipboardCheck];

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const h = dict.home;
  const news = getNews().slice(0, 3);
  const apply = platformLink("apply", lang);
  const portal = platformLink("portal", lang);
  const lms = platformLink("lms", lang);

  const quickLinks = [
    { ...h.quickLinks.programs, href: href(lang, "/programs"), external: false, Icon: GraduationCap },
    { ...h.quickLinks.admissions, href: href(lang, "/admissions"), external: false, Icon: BookOpenCheck },
    { ...h.quickLinks.portal, href: portal.href, external: portal.external, Icon: UserRound },
    { ...h.quickLinks.lms, href: lms.href, external: lms.external, Icon: Laptop },
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollegeOrUniversity",
          name: siteConfig.name,
          alternateName: siteConfig.shortName,
          url: `${siteConfig.url}/${lang}`,
          logo: `${siteConfig.url}${siteConfig.logo}`,
          image: `${siteConfig.url}/og-image.jpg`,
          description: dict.meta.siteDescription,
          ...(siteConfig.contact.email ? { email: siteConfig.contact.email } : {}),
          ...(siteConfig.contact.phone ? { telephone: siteConfig.contact.phone } : {}),
          sameAs: siteConfig.social.flatMap((s) => (s.url ? [s.url] : [])),
        }}
      />

      {/* ---------------------------------------------------------------- Hero */}
      <section className="relative isolate overflow-hidden bg-navy-950 text-white">
        <Image
          src="/images/hero-students.jpg"
          alt=""
          fill
          preload
          sizes="100vw"
          quality={85}
          className="-z-20 object-cover object-[65%_center]"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-navy-950/55" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/95 via-navy-950/70 to-navy-950/10" />
        <Container className="flex min-h-[min(88vh,52rem)] flex-col justify-end pt-28 pb-36 sm:pb-40 lg:pt-36">
          <div className="max-w-3xl">
            <p className="eyebrow eyebrow-light hero-in">{h.hero.eyebrow}</p>
            <h1 className="hero-in mt-6 text-[2.6rem] leading-[1.04] font-semibold [animation-delay:80ms] sm:text-6xl lg:text-7xl">
              {h.hero.title}
            </h1>
            <p className="hero-in mt-6 max-w-2xl text-lg leading-relaxed text-navy-100 [animation-delay:160ms] sm:text-xl">{h.hero.text}</p>
            <div className="hero-in mt-10 flex flex-col gap-3 [animation-delay:240ms] sm:flex-row">
              <ButtonLink href={href(lang, "/programs")} size="lg" arrow>
                {h.hero.explore}
              </ButtonLink>
              <ButtonLink href={apply.href} external={apply.external} externalLabel={dict.a11y.externalLink} variant="outline-light" size="lg">
                {h.hero.apply}
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      {/* --------------------------------------------------------- Quick links */}
      <Container className="relative z-10 -mt-20 sm:-mt-24">
        <nav aria-label={h.quickLinks.label}>
          <ul className="grid grid-cols-2 bg-white shadow-[0_30px_60px_-20px_rgb(0_26_58/0.35)] lg:grid-cols-4">
            {quickLinks.map(({ title, text, href: to, external, Icon }, i) => (
              <li key={title} className={`border-line ${i % 2 === 1 ? "border-l" : ""} ${i > 1 ? "border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}>
                <a
                  href={to}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex h-full flex-col gap-3 p-5 transition-colors hover:bg-surface sm:flex-row sm:items-center sm:gap-4 sm:p-7"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center bg-navy-900 text-orange-400 transition-colors group-hover:bg-orange-500 group-hover:text-navy-950">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-serif text-lg leading-tight font-semibold text-navy-900">{title}</span>
                    <span className="mt-1 block text-sm text-muted">{text}</span>
                  </span>
                  {external ? <span className="sr-only">({dict.a11y.externalLink})</span> : null}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Container>

      {/* --------------------------------------------------------------- Intro */}
      <section aria-labelledby="intro-title" className="py-20 sm:py-28">
        <Container className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
          <div className="reveal lg:col-span-6">
            <SectionHeading id="intro-title" eyebrow={h.intro.eyebrow} title={h.intro.title} />
            <p className="mt-6 font-serif text-xl leading-relaxed text-navy-900 sm:text-2xl">{h.intro.lead}</p>
            <p className="mt-5 text-lg leading-relaxed text-muted">{h.intro.text}</p>
            <ButtonLink href={href(lang, "/about")} variant="outline" className="mt-8" arrow>
              {h.intro.cta}
            </ButtonLink>
          </div>
          <div className="reveal relative lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden lg:ml-10">
              <Image src="/images/about-students.webp" alt="" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <ul className="relative mt-6 grid grid-cols-1 gap-px border-t-4 border-orange-500 bg-line sm:grid-cols-3 lg:-mt-16 lg:mr-10 lg:shadow-xl">
              {h.intro.commitments.map((c) => (
                <li key={c.title} className="bg-white p-5">
                  <p className="font-serif text-lg font-semibold text-navy-900">{c.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{c.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* ----------------------------------------------------------- Faculties */}
      <section aria-labelledby="faculties-title" className="bg-surface py-20 sm:py-28">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading id="faculties-title" eyebrow={h.faculties.eyebrow} title={h.faculties.title} text={h.faculties.text} />
            <ButtonLink href={href(lang, "/faculties")} variant="link" arrow className="shrink-0">
              {h.faculties.cta}
            </ButtonLink>
          </div>
          <Suspense fallback={<FacultyCardsSkeleton />}>
            <HomeFaculties lang={lang} />
          </Suspense>
        </Container>
      </section>

      {/* ------------------------------------------------------------ Programs */}
      <section aria-labelledby="programs-title" className="py-20 sm:py-28">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading id="programs-title" eyebrow={h.programs.eyebrow} title={h.programs.title} text={h.programs.text} />
            <ButtonLink href={href(lang, "/programs")} variant="link" arrow className="shrink-0">
              {dict.common.viewAllPrograms}
            </ButtonLink>
          </div>
          <Suspense fallback={<ProgramCardsSkeleton />}>
            <HomePrograms lang={lang} />
          </Suspense>
        </Container>
      </section>

      {/* ---------------------------------------------------------- Why choose */}
      <section aria-labelledby="why-title" className="pattern-lines relative overflow-hidden bg-navy-900 py-20 text-white sm:py-28">
        <Container className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="why-title" tone="light" eyebrow={h.why.eyebrow} title={h.why.title} />
            <div className="relative mt-10 hidden aspect-[3/4] overflow-hidden lg:block">
              <Image src="/images/graduation.jpg" alt="" fill sizes="30vw" className="object-cover" />
            </div>
          </div>
          <ul className="grid grid-cols-1 gap-px self-start bg-white/10 sm:grid-cols-2 lg:col-span-8">
            {h.why.items.map((item, i) => {
              const Icon = whyIcons[i % whyIcons.length];
              return (
                <li key={item.title} className="reveal bg-navy-900 p-7 sm:p-8">
                  <Icon aria-hidden className="size-7 text-orange-400" strokeWidth={1.5} />
                  <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
                  <p className="mt-3 leading-relaxed text-navy-100">{item.text}</p>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* ----------------------------------------------------- Student life */}
      <section aria-labelledby="life-title" className="py-20 sm:py-28">
        <Container>
          <SectionHeading id="life-title" eyebrow={h.life.eyebrow} title={h.life.title} text={h.life.text} />
          <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:grid-rows-2">
            {[
              { img: "/images/life-collaborative.webp", cls: "lg:col-span-7 lg:row-span-2", aspect: "aspect-[4/3] lg:aspect-auto lg:h-full" },
              { img: "/images/life-library.webp", cls: "lg:col-span-5", aspect: "aspect-[4/3] lg:aspect-[16/9]" },
              { img: "/images/life-online.webp", cls: "lg:col-span-5", aspect: "aspect-[4/3] lg:aspect-[16/9]" },
            ].map((tile, i) => {
              const item = h.life.items[i];
              return (
                <figure key={item.title} className={`reveal group relative overflow-hidden bg-navy-950 ${tile.cls}`}>
                  <div className={`relative ${tile.aspect}`}>
                    <Image src={tile.img} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-transparent" />
                  </div>
                  <figcaption className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                    <h3 className="text-2xl font-semibold">{item.title}</h3>
                    <p className="mt-2 max-w-md text-navy-100">{item.text}</p>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ----------------------------------------------------- Admission steps */}
      <section aria-labelledby="process-title" className="border-y border-line bg-surface py-20 sm:py-28">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading id="process-title" eyebrow={h.process.eyebrow} title={h.process.title} text={h.process.text} />
            <ButtonLink href={href(lang, "/admissions")} variant="outline" arrow className="shrink-0">
              {h.process.cta}
            </ButtonLink>
          </div>
          <ol className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {dict.admissions.steps.items.map((step, i) => {
              const Icon = stepIcons[i];
              return (
                <li key={step.title} className="reveal relative lg:pr-8">
                  <div className="flex items-center gap-4">
                    <span className="flex size-14 shrink-0 items-center justify-center border-2 border-navy-900 bg-white font-serif text-xl font-semibold text-navy-900">
                      {i + 1}
                    </span>
                    {i < 3 ? <span aria-hidden className="hidden h-px flex-1 bg-navy-200 lg:block" /> : null}
                  </div>
                  <Icon aria-hidden className="mt-6 size-5 text-orange-600" />
                  <h3 className="mt-3 text-xl font-semibold text-navy-900">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{step.text}</p>
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      {/* ---------------------------------------------------------------- News */}
      {news.length > 0 ? (
      <section aria-labelledby="news-title" className="py-20 sm:py-28">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading id="news-title" eyebrow={h.news.eyebrow} title={h.news.title} />
            <ButtonLink href={href(lang, "/news")} variant="link" arrow className="shrink-0">
              {dict.common.viewAllNews}
            </ButtonLink>
          </div>
          <ul className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {news.map((a) => (
              <li key={a.slug} className="reveal">
                <NewsCard article={a} locale={lang} dict={dict} />
              </li>
            ))}
          </ul>
        </Container>
      </section>
      ) : null}

      {/* ----------------------------------------------------------- Final CTA */}
      <section aria-labelledby="cta-title" className="relative isolate overflow-hidden bg-navy-950 text-white">
        <Image src="/images/lecture-hall.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover opacity-30" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-900/60" />
        <Container className="grid grid-cols-1 items-center gap-10 py-20 sm:py-24 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div aria-hidden className="h-1 w-16 bg-orange-500" />
            <h2 id="cta-title" className="mt-6 text-4xl leading-tight font-semibold sm:text-5xl">{h.cta.title}</h2>
            <p className="mt-5 max-w-2xl text-lg text-navy-100">{h.cta.text}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-stretch">
            <ButtonLink href={apply.href} external={apply.external} externalLabel={dict.a11y.externalLink} size="lg" arrow>
              {h.cta.apply}
            </ButtonLink>
            <ButtonLink href={href(lang, "/contact")} variant="outline-light" size="lg">
              {h.cta.contact}
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}

/** Faculty cards from the platform; streams in behind a skeleton. */
async function HomeFaculties({ lang }: { lang: Locale }) {
  const dict = getDictionary(lang);
  const catalog = await getCatalog();
  return (
        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {catalog.faculties.map((f, i) => {
            const count = departmentsOfFaculty(catalog, f.slug).length;
            return (
              <li key={f.slug} className="reveal">
                <FacultyCard
                  index={i}
                  name={tx(f.name, lang)}
                  description={tx(f.description, lang)}
                  image={f.image}
                  href={href(lang, `/faculties/${f.slug}`)}
                  meta={plural(count, dict.common.departmentOne, dict.common.departmentsCount)}
                />
              </li>
            );
          })}
        </ul>
  );
}

/** Featured programs from the platform; streams in behind a skeleton. */
async function HomePrograms({ lang }: { lang: Locale }) {
  const dict = getDictionary(lang);
  const catalog = await getCatalog();
  const featured = catalog.programs.filter((p) => p.featured).slice(0, 6);
  const programs = (featured.length ? featured : catalog.programs.slice(0, 6)).map((p) => toProgramView(catalog, p, lang, dict));
  return (
        <ul className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {programs.map((p) => (
            <li key={p.slug} className="reveal">
              <ProgramCard program={p} labels={{ code: dict.common.code, viewProgram: dict.common.viewProgram, duration: dict.common.duration }} />
            </li>
          ))}
        </ul>
  );
}
