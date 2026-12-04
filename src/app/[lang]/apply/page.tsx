import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Loader2 } from "lucide-react";

import { ApplicationForm } from "@/components/forms/application-form";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { hasLocale, href, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getAdmissionPrograms, onlineApplicationsEnabled } from "@/lib/admissions-api";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/apply">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const m = getDictionary(lang).applyForm.meta;
  return pageMetadata({ locale: lang, path: "/apply", title: m.title, description: m.description });
}

async function ApplicationLoader({ lang }: { lang: Locale }) {
  const dict = getDictionary(lang);
  const t = dict.applyForm;
  const programs = onlineApplicationsEnabled() ? await getAdmissionPrograms() : null;

  if (!programs || programs.length === 0) {
    return (
      <div className="mx-auto max-w-2xl border-l-4 border-orange-500 bg-white p-8 shadow-sm">
        <p className="text-lg text-ink">{programs ? t.noPrograms : t.unavailable}</p>
        <ButtonLink href={href(lang, "/contact")} variant="secondary" className="mt-6" arrow>
          {dict.admissions.apply.contact}
        </ButtonLink>
      </div>
    );
  }
  return <ApplicationForm t={t} programs={programs} homeHref={href(lang)} />;
}

export default async function ApplyPage({ params }: PageProps<"/[lang]/apply">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const t = dict.applyForm;

  return (
    <>
      <PageHero
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        text={t.hero.text}
        crumbsLabel={dict.a11y.breadcrumb}
        crumbs={[
          { label: dict.nav.home, href: href(lang) },
          { label: dict.nav.admissions, href: href(lang, "/admissions") },
          { label: t.meta.title },
        ]}
      />
      <section className="bg-surface py-12 sm:py-16">
        <Container>
          <div className="mx-auto max-w-4xl">
          <Suspense
            fallback={
              <p className="flex items-center gap-2 text-muted">
                <Loader2 aria-hidden className="size-4 animate-spin" />
              </p>
            }
          >
            <ApplicationLoader lang={lang} />
          </Suspense>
          </div>
        </Container>
      </section>
    </>
  );
}
