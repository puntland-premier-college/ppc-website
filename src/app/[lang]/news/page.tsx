import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getNews, hasNews } from "@/content/news";
import { pageMetadata } from "@/lib/seo";
import { hasLocale, href } from "@/i18n/config";
import { formatDate, tx } from "@/i18n/format";
import { getDictionary } from "@/i18n/get-dictionary";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { SampleNotice, Tag } from "@/components/ui/notices";
import { NewsCard } from "@/components/news/news-card";

export async function generateMetadata({ params }: PageProps<"/[lang]/news">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const m = getDictionary(lang).news.meta;
  return pageMetadata({ locale: lang, path: "/news", title: m.title, description: m.description });
}

// News is hidden until real articles exist, so this page is a 404; skip instant validation.
export const instant = false;

export default async function NewsPage({ params }: PageProps<"/[lang]/news">) {
  const { lang } = await params;
  if (!hasLocale(lang) || !hasNews) notFound();
  const dict = getDictionary(lang);
  const t = dict.news;
  const [lead, ...rest] = getNews();

  return (
    <>
      <PageHero
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        text={t.hero.text}
        crumbsLabel={dict.a11y.breadcrumb}
        crumbs={[{ label: dict.nav.home, href: href(lang) }, { label: dict.nav.news }]}
      />
      <Container className="py-16 sm:py-20">
        {!lead ? (
          <p className="border border-dashed border-navy-200 px-6 py-16 text-center text-muted">{t.empty}</p>
        ) : (
          <>
            {getNews().some((a) => a.isSample) ? <SampleNotice title={dict.common.sampleContent} text={t.sampleNotice} /> : null}

            {/* Lead story */}
            <article className="group relative mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="relative aspect-[16/10] overflow-hidden lg:col-span-7">
                <Image src={lead.image} alt={tx(lead.imageAlt, lang)} fill preload sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="lg:col-span-5">
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="font-semibold tracking-[0.14em] text-orange-700 uppercase">{dict.common.newsCategories[lead.category]}</span>
                  <time dateTime={lead.date} className="text-muted">{formatDate(lead.date, lang)}</time>
                  {lead.isSample ? <Tag>{dict.common.sampleContent}</Tag> : null}
                </div>
                <h2 className="mt-4 text-3xl leading-tight font-semibold text-navy-900 sm:text-4xl">
                  <Link href={href(lang, `/news/${lead.slug}`)} className="after:absolute after:inset-0 group-hover:text-navy-700">
                    {tx(lead.title, lang)}
                  </Link>
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-muted">{tx(lead.excerpt, lang)}</p>
                <p aria-hidden className="mt-6 text-sm font-semibold text-navy-900 group-hover:text-orange-700">{dict.common.readMore} →</p>
              </div>
            </article>

            {rest.length ? (
              <ul className="mt-16 grid grid-cols-1 gap-x-8 gap-y-12 border-t border-line pt-16 md:grid-cols-3">
                {rest.map((a) => (
                  <li key={a.slug}>
                    <NewsCard article={a} locale={lang} dict={dict} headingLevel="h2" />
                  </li>
                ))}
              </ul>
            ) : null}
          </>
        )}
      </Container>
    </>
  );
}
