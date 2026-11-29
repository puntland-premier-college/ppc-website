import { notFound } from "next/navigation";
import { BookOpen, KeyRound, LayoutDashboard, LifeBuoy } from "lucide-react";
import { platformLink } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";
import { hasLocale, href } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { ButtonLink } from "@/components/ui/button";

export async function generateMetadata({ params }: PageProps<"/[lang]/student-services">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const m = getDictionary(lang).studentServices.meta;
  return pageMetadata({ locale: lang, path: "/student-services", title: m.title, description: m.description });
}

export default async function StudentServicesPage({ params }: PageProps<"/[lang]/student-services">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const t = dict.studentServices;

  const services = [
    { id: "portal", Icon: LayoutDashboard, ...t.items.portal, link: platformLink("portal", lang) },
    { id: "login", Icon: KeyRound, ...t.items.login, link: platformLink("login", lang) },
    { id: "lms", Icon: BookOpen, ...t.items.lms, link: platformLink("lms", lang) },
  ];

  return (
    <>
      <PageHero
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        text={t.hero.text}
        image="/images/technology.jpg"
        crumbsLabel={dict.a11y.breadcrumb}
        crumbs={[{ label: dict.nav.home, href: href(lang) }, { label: dict.nav.studentServices }]}
      />
      <Container className="py-16 sm:py-20">
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {services.map(({ id, Icon, title, text, link }) => (
            <li key={id} id={id} className="flex flex-col border border-line border-t-[3px] border-t-navy-900 p-8 target:ring-2 target:ring-orange-500">
              <span className="flex size-14 items-center justify-center bg-navy-900 text-orange-400">
                <Icon aria-hidden className="size-6" />
              </span>
              <h2 className="mt-6 text-2xl font-semibold text-navy-900">{title}</h2>
              <p className="mt-3 leading-relaxed text-muted">{text}</p>
              <div className="mt-auto pt-8">
                {link.configured ? (
                  <ButtonLink href={link.href} external={link.external} externalLabel={dict.a11y.externalLink} variant="secondary">
                    {t.open} {title}
                  </ButtonLink>
                ) : (
                  <p className="border border-dashed border-navy-200 px-4 py-3 text-sm text-muted">
                    <strong className="block text-ink">{dict.common.externalNotConfigured}</strong>
                    {t.notConnected}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>

        <section aria-labelledby="help" className="mt-16 flex flex-col items-start gap-6 bg-surface p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div className="flex gap-5">
            <LifeBuoy aria-hidden className="size-9 shrink-0 text-orange-600" strokeWidth={1.5} />
            <div>
              <h2 id="help" className="text-2xl font-semibold text-navy-900">{t.help.title}</h2>
              <p className="mt-1 text-muted">{t.help.text}</p>
            </div>
          </div>
          <ButtonLink href={href(lang, "/contact")} variant="outline" arrow>{t.help.cta}</ButtonLink>
        </section>
      </Container>
    </>
  );
}
