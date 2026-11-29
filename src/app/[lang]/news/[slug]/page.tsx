import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getArticle, getNews, newsArticles } from "@/content/news";
import { pageMetadata } from "@/lib/seo";
import { hasLocale, href, locales } from "@/i18n/config";
import { formatDate, tx } from "@/i18n/format";
import { getDictionary } from "@/i18n/get-dictionary";
import { Container } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ButtonLink } from "@/components/ui/button";
import { JsonLd } from "@/components/ui/json-ld";
import { SampleNotice } from "@/components/ui/notices";
import { NewsCard } from "@/components/news/news-card";

export function generateStaticParams() {
  return locales.flatMap((lang) => newsArticles.map((a) => ({ lang, slug: a.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/news/[slug]">) {
  const { lang, slug } = await params;
  const article = getArticle(slug);
  if (!hasLocale(lang) || !article) return {};
  return pageMetadata({
    locale: lang,
    path: `/news/${slug}`,
    title: tx(article.title, lang),
    description: tx(article.excerpt, lang),
    image: article.image,
    type: "article",
    publishedTime: article.date,
  });
}

export default async function ArticlePage({ params }: PageProps<"/[lang]/news/[slug]">) {
  const { lang, slug } = await params;
  const article = getArticle(slug);
  if (!hasLocale(lang) || !article) notFound();
  const dict = getDictionary(lang);
  const title = tx(article.title, lang);
  const more = getNews().filter((a) => a.slug !== slug).slice(0, 3);

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "NewsArticle",
          headline: title,
          description: tx(article.excerpt, lang),
          datePublished: article.date,
          inLanguage: lang,
          image: [`${siteConfig.url}${article.image}`],
          publisher: { "@type": "CollegeOrUniversity", name: siteConfig.name, logo: { "@type": "ImageObject", url: `${siteConfig.url}${siteConfig.logo}` } },
        }}
      />
      <header className="bg-surface pt-10 pb-16 sm:pt-14">
        <Container className="max-w-4xl">
          <Breadcrumbs
            tone="dark"
            label={dict.a11y.breadcrumb}
            items={[{ label: dict.nav.home, href: href(lang) }, { label: dict.nav.news, href: href(lang, "/news") }, { label: title }]}
          />
          <div className="mt-10 flex flex-wrap items-center gap-3 text-sm">
            <span className="font-semibold tracking-[0.14em] text-orange-700 uppercase">{dict.common.newsCategories[article.category]}</span>
            <span aria-hidden className="text-line">•</span>
            <span className="text-muted">
              {dict.common.publishedOn} <time dateTime={article.date}>{formatDate(article.date, lang)}</time>
            </span>
          </div>
          <h1 className="mt-5 text-4xl leading-[1.1] font-semibold text-navy-900 sm:text-5xl">{title}</h1>
          <p className="mt-6 text-xl leading-relaxed text-muted">{tx(article.excerpt, lang)}</p>
        </Container>
      </header>
      <Container className="max-w-5xl">
        <div className="relative -mt-8 aspect-[16/9] overflow-hidden">
          <Image src={article.image} alt={tx(article.imageAlt, lang)} fill preload sizes="(min-width: 1024px) 64rem, 100vw" className="object-cover" />
        </div>
      </Container>
      <Container className="max-w-3xl py-14">
        {article.isSample ? <SampleNotice className="mb-10" title={dict.common.sampleContent} text={dict.news.sampleNotice} /> : null}
        <div className="prose-ppc">
          {article.body.map((p, i) => (
            <p key={i} className={i === 0 ? "text-xl leading-relaxed first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-6xl first-letter:leading-[0.9] first-letter:font-semibold first-letter:text-navy-900" : ""}>
              {tx(p, lang)}
            </p>
          ))}
        </div>
        <div className="mt-12 border-t border-line pt-8">
          <ButtonLink href={href(lang, "/news")} variant="link">
            <ArrowLeft aria-hidden className="size-4" />
            {dict.news.back}
          </ButtonLink>
        </div>
      </Container>
      {more.length ? (
        <section aria-labelledby="more-news" className="border-t border-line bg-surface py-16 sm:py-20">
          <Container>
            <h2 id="more-news" className="text-3xl font-semibold text-navy-900">{dict.news.more}</h2>
            <ul className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
              {more.map((a) => (
                <li key={a.slug}>
                  <NewsCard article={a} locale={lang} dict={dict} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}
    </article>
  );
}
