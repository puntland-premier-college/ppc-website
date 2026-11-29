import Image from "next/image";
import Link from "next/link";
import type { NewsArticle } from "@/content/types";
import { href, type Locale } from "@/i18n/config";
import { formatDate, tx } from "@/i18n/format";
import type { Dictionary } from "@/i18n/get-dictionary";
import { Tag } from "@/components/ui/notices";

export function NewsCard({
  article,
  locale,
  dict,
  headingLevel: H = "h3",
}: {
  article: NewsArticle;
  locale: Locale;
  dict: Dictionary;
  headingLevel?: "h2" | "h3";
}) {
  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-[3/2] overflow-hidden bg-surface">
        <Image
          src={article.image}
          alt={tx(article.imageAlt, locale)}
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs">
        <span className="font-semibold tracking-[0.14em] text-orange-700 uppercase">{dict.common.newsCategories[article.category]}</span>
        <span aria-hidden className="text-line">•</span>
        <time dateTime={article.date} className="text-muted">{formatDate(article.date, locale)}</time>
        {article.isSample ? <Tag>{dict.common.sampleContent}</Tag> : null}
      </div>
      <H className="mt-3 text-xl leading-snug font-semibold text-navy-900 group-hover:text-navy-700">
        <Link href={href(locale, `/news/${article.slug}`)} className="after:absolute after:inset-0">
          {tx(article.title, locale)}
        </Link>
      </H>
      <p className="mt-3 line-clamp-3 leading-relaxed text-muted">{tx(article.excerpt, locale)}</p>
    </article>
  );
}
