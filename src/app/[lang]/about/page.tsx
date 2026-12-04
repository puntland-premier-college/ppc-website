import Image from "next/image";
import { notFound } from "next/navigation";
import { Award, Eye, HandHeart, Lightbulb, Quote, Scale, ShieldCheck, Target, Users } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { hasLocale, href } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const m = getDictionary(lang).about.meta;
  return pageMetadata({ locale: lang, path: "/about", title: m.title, description: m.description });
}

const valueIcons = [Award, ShieldCheck, Lightbulb, Users, HandHeart, Scale];

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const a = dict.about;

  return (
    <>
      <PageHero
        eyebrow={a.hero.eyebrow}
        title={a.hero.title}
        text={a.hero.text}
        image="/images/library-hall.jpg"
        crumbsLabel={dict.a11y.breadcrumb}
        crumbs={[{ label: dict.nav.home, href: href(lang) }, { label: dict.nav.about }]}
      />

      {/* Overview */}
      <section aria-labelledby="overview" className="py-20 sm:py-24">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading id="overview" eyebrow={a.overview.eyebrow} title={a.overview.title} />
          </div>
          <div className="prose-ppc lg:col-span-7">
            {a.overview.paragraphs.map((p, i) => (
              <p key={i} className={i === 0 ? "font-serif text-2xl leading-relaxed text-navy-900" : "text-muted"}>{p}</p>
            ))}
          </div>
        </Container>
      </section>

      {/* Vision & mission */}
      <section aria-label={`${a.vision.title} / ${a.mission.title}`} className="bg-surface py-20 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-2">
            {[
              { ...a.vision, Icon: Eye },
              { ...a.mission, Icon: Target },
            ].map(({ title, text, Icon }) => (
              <article key={title} className="reveal bg-white p-8 sm:p-12">
                <div className="flex items-center gap-4">
                  <span className="flex size-12 items-center justify-center bg-navy-900 text-orange-400">
                    <Icon aria-hidden className="size-6" />
                  </span>
                  <h2 className="text-3xl font-semibold text-navy-900">{title}</h2>
                </div>
                <p className="mt-6 font-serif text-xl leading-relaxed text-ink sm:text-2xl">{text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Core values */}
      <section aria-labelledby="values" className="py-20 sm:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading id="values" eyebrow={a.values.eyebrow} title={a.values.title} />
          </div>
          <ul className="mt-12 grid grid-cols-1 gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
            {a.values.items.map((v, i) => {
              const Icon = valueIcons[i];
              return (
                <li key={v.title} className="reveal bg-white p-8">
                  <Icon aria-hidden className="size-7 text-orange-600" strokeWidth={1.5} />
                  <h3 className="mt-5 text-2xl font-semibold text-navy-900">{v.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{v.text}</p>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* Academic philosophy */}
      <section aria-labelledby="philosophy" className="pattern-lines bg-navy-900 py-20 text-white sm:py-24">
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="relative aspect-[4/5] overflow-hidden lg:col-span-5">
            <Image src="/images/seminar.jpg" alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
          <div className="lg:col-span-7 lg:pl-8">
            <SectionHeading id="philosophy" tone="light" eyebrow={a.philosophy.eyebrow} title={a.philosophy.title} />
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-navy-100">
              {a.philosophy.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
            </div>
            <figure className="mt-10 border-l-4 border-orange-500 pl-6">
              <Quote aria-hidden className="size-8 text-orange-400" />
              <blockquote className="mt-3 font-serif text-2xl leading-snug text-white italic">{a.philosophy.quote}</blockquote>
            </figure>
          </div>
        </Container>
      </section>

      {/* Leadership and History return here once the college provides names and its history. */}
    </>
  );
}
