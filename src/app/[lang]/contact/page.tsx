import { notFound } from "next/navigation";
import { Clock, Mail, MapPin, Phone, Share2, Inbox } from "lucide-react";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { hasLocale, href } from "@/i18n/config";
import { tx } from "@/i18n/format";
import { getDictionary } from "@/i18n/get-dictionary";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { Placeholder } from "@/components/ui/notices";
import { ContactForm } from "@/components/forms/contact-form";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const m = getDictionary(lang).contact.meta;
  return pageMetadata({ locale: lang, path: "/contact", title: m.title, description: m.description });
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const t = dict.contact;
  const c = siteConfig.contact;
  const tbc = <Placeholder>{t.info.tbc}</Placeholder>;

  const info = [
    { Icon: Mail, label: t.info.email, value: c.email ? <a className="text-navy-700 hover:underline" href={`mailto:${c.email}`}>{c.email}</a> : tbc },
    { Icon: Inbox, label: t.info.admissionsEmail, value: c.admissionsEmail ? <a className="text-navy-700 hover:underline" href={`mailto:${c.admissionsEmail}`}>{c.admissionsEmail}</a> : tbc },
    {
      Icon: Phone,
      label: t.info.phone,
      value: c.phone ? (
        <>
          <a className="block text-navy-700 hover:underline" href={`tel:${c.phone.replace(/\s/g, "")}`}>{c.phone}</a>
          {c.phoneLocal ? <span className="block text-muted">{c.phoneLocal}</span> : null}
        </>
      ) : tbc,
    },
    { Icon: MapPin, label: t.info.address, value: c.address ? c.address.map((l) => <span key={l} className="block">{l}</span>) : tbc },
    { Icon: Clock, label: t.info.hours, value: c.officeHours ? tx(c.officeHours, lang) : tbc },
  ];

  return (
    <>
      <PageHero
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        text={t.hero.text}
        crumbsLabel={dict.a11y.breadcrumb}
        crumbs={[{ label: dict.nav.home, href: href(lang) }, { label: dict.nav.contact }]}
      />

      <Container className="grid grid-cols-1 gap-14 py-16 sm:py-20 lg:grid-cols-12">
        <section aria-labelledby="form-title" className="lg:col-span-7">
          <h2 id="form-title" className="text-3xl font-semibold text-navy-900">{t.form.title}</h2>
          <div className="mt-8">
            <ContactForm
              labels={{
                name: t.form.name,
                email: t.form.email,
                phone: t.form.phone,
                topic: t.form.topic,
                topics: t.form.topics,
                message: t.form.message,
                submit: t.form.submit,
                sending: t.form.sending,
                success: t.form.success,
                error: t.form.error,
                notConfigured: t.form.notConfigured,
                required: t.form.text,
                errors: t.form.errors,
              }}
            />
          </div>
        </section>

        <aside className="space-y-8 lg:col-span-5">
          <section aria-labelledby="info-title" className="border border-line border-t-[3px] border-t-orange-500 p-7">
            <h2 id="info-title" className="text-2xl font-semibold text-navy-900">{t.info.title}</h2>
            <dl className="mt-6 space-y-5">
              {info.map(({ Icon, label, value }) => (
                <div key={label} className="flex gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center bg-navy-50 text-navy-700">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-xs font-semibold tracking-[0.12em] text-muted uppercase">{label}</dt>
                    <dd className="mt-1 text-ink">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="social-title" className="bg-surface p-7">
            <h2 id="social-title" className="flex items-center gap-2 text-2xl font-semibold text-navy-900">
              <Share2 aria-hidden className="size-5 text-orange-600" />
              {t.social.title}
            </h2>
            {siteConfig.socialHandle ? (
              <p className="mt-3 text-ink">
                {t.social.handle} <strong className="text-navy-900">{siteConfig.socialHandle}</strong>
              </p>
            ) : siteConfig.social.every((s) => !s.url) ? (
              <p className="mt-2 text-sm text-muted">{t.social.text}</p>
            ) : null}
            <ul className="mt-5 grid grid-cols-2 gap-2">
              {siteConfig.social.map((s) => (
                <li key={s.id}>
                  {s.url ? (
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="block border border-line bg-white px-4 py-2.5 text-sm font-medium text-navy-900 hover:border-navy-900">
                      {s.label}
                      <span className="sr-only"> ({dict.a11y.externalLink})</span>
                    </a>
                  ) : (
                    <span className="block border border-line bg-white px-4 py-2.5 text-sm text-ink" title={siteConfig.socialHandle ?? dict.common.toBeConfirmed}>
                      {s.label}
                      {siteConfig.socialHandle ? <span className="block text-xs text-muted">{siteConfig.socialHandle}</span> : null}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </Container>

      <section aria-labelledby="map-title" className="border-t border-line">
        <Container className="py-16 sm:py-20">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="map-title" className="text-3xl font-semibold text-navy-900">{t.map.title}</h2>
              {c.address ? (
                <p className="mt-2 flex items-center gap-2 text-muted">
                  <MapPin aria-hidden className="size-4 text-orange-600" />
                  {c.address.join(", ")}
                </p>
              ) : null}
            </div>
            {c.mapLink ? (
              <a href={c.mapLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 self-start border border-navy-900 px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-navy-900 hover:text-white sm:self-auto">
                {t.map.open}
                <span className="sr-only"> ({dict.a11y.externalLink})</span>
              </a>
            ) : null}
          </div>
          <div className="mt-8 h-80 overflow-hidden border border-line sm:h-auto sm:aspect-[16/7] sm:min-h-72">
            {c.mapEmbedUrl ? (
              <iframe src={c.mapEmbedUrl} title={t.map.frameTitle} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-full w-full border-0" />
            ) : (
              <div className="relative flex h-full items-center justify-center bg-surface bg-[linear-gradient(var(--color-line)_1px,transparent_1px),linear-gradient(90deg,var(--color-line)_1px,transparent_1px)] bg-[size:48px_48px] p-6">
                <div className="max-w-md bg-white p-6 text-center shadow-lg">
                  <MapPin aria-hidden className="mx-auto size-8 text-orange-600" />
                  <p className="mt-3 text-muted">{t.map.placeholder}</p>
                </div>
              </div>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}
