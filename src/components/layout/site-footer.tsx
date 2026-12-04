import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { platformLink } from "@/lib/links";
import { Container } from "@/components/ui/container";
import { LanguageSwitcher } from "./language-switcher";
import { hasNews } from "@/content/news";
import { CopyrightYear } from "./copyright-year";

export function SiteFooter({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const n = dict.nav;
  const f = dict.footer;
  const h = (p: string) => href(locale, p);
  const portal = platformLink("portal", locale);
  const lms = platformLink("lms", locale);
  const login = platformLink("login", locale);
  const apply = platformLink("apply", locale);

  const columns: { title: string; links: { label: string; href: string; external?: boolean }[] }[] = [
    {
      title: f.academics,
      links: [
        { label: n.faculties, href: h("/faculties") },
        { label: n.departments, href: h("/departments") },
        { label: n.programs, href: h("/programs") },
        { label: n.courses, href: h("/courses") },
      ],
    },
    {
      title: f.admissions,
      links: [
        { label: f.howToApply, href: h("/admissions#how-to-apply") },
        { label: f.requirements, href: h("/admissions#requirements") },
        { label: f.faq, href: h("/admissions#faq") },
        { label: n.applyNow, href: apply.href, external: apply.external },
      ],
    },
    {
      title: f.students,
      links: [
        { label: n.portal, href: portal.href, external: portal.external },
        { label: n.onlineLearning, href: lms.href, external: lms.external },
        { label: n.login, href: login.href, external: login.external },
        { label: n.studentServices, href: h("/student-services") },
      ],
    },
    {
      title: f.college,
      links: [
        { label: n.about, href: h("/about") },
        ...(hasNews ? [{ label: n.news, href: h("/news") }] : []),
        { label: n.contact, href: h("/contact") },
      ],
    },
  ];

  const { contact } = siteConfig;
  const social = siteConfig.social.filter((s) => s.url);

  return (
    <footer className="bg-navy-950 text-navy-100">
      <div aria-hidden className="h-1.5 bg-orange-500" />
      <Container className="grid grid-cols-1 gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Link href={h("/")} className="inline-flex items-center gap-4" aria-label={dict.a11y.homeLink}>
            <Image src="/brand/ppc-logo-256.png" alt={dict.a11y.logoAlt} width={256} height={256} className="size-20" />
            <span className="font-serif text-xl leading-tight font-semibold text-white">
              Puntland Premier
              <br />
              College
            </span>
          </Link>
          <p className="mt-6 max-w-sm text-sm leading-relaxed">{f.about}</p>

          <address className="mt-6 space-y-2.5 text-sm not-italic">
            <p className="flex items-start gap-2.5">
              <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-orange-400" />
              {contact.address ? contact.address.join(", ") : <span className="italic opacity-75">{dict.contact.info.address}: {dict.common.toBeConfirmed}</span>}
            </p>
            <p className="flex items-start gap-2.5">
              <Mail aria-hidden className="mt-0.5 size-4 shrink-0 text-orange-400" />
              {contact.email ? (
                <a href={`mailto:${contact.email}`} className="hover:text-white">{contact.email}</a>
              ) : (
                <span className="italic opacity-75">{dict.contact.info.email}: {dict.common.toBeConfirmed}</span>
              )}
            </p>
            <p className="flex items-start gap-2.5">
              <Phone aria-hidden className="mt-0.5 size-4 shrink-0 text-orange-400" />
              {contact.phone ? (
                <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="hover:text-white">
                  {contact.phone}
                  {contact.phoneLocal ? <span className="opacity-75"> · {contact.phoneLocal}</span> : null}
                </a>
              ) : (
                <span className="italic opacity-75">{dict.contact.info.phone}: {dict.common.toBeConfirmed}</span>
              )}
            </p>
          </address>
        </div>

        <nav aria-label={dict.a11y.footerNav} className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
          {columns.map((col) => (
            <div key={col.title}>
              <h2 className="font-sans text-xs font-semibold tracking-[0.16em] text-white uppercase">{col.title}</h2>
              <ul className="mt-5 space-y-3 text-sm">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.external ? (
                      <a href={link.href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
                        {link.label}
                        <span className="sr-only"> ({dict.a11y.externalLink})</span>
                      </a>
                    ) : (
                      <Link href={link.href} className="transition-colors hover:text-white">
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-4 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> {siteConfig.name}. {f.rights}
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {social.length > 0 ? (
              <ul className="flex gap-4">
                {social.map((s) => (
                  <li key={s.id}>
                    <a href={s.url!} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : siteConfig.socialHandle ? (
              <span>{siteConfig.socialHandle}</span>
            ) : null}
            <a href="/sitemap.xml" className="hover:text-white">{f.sitemap}</a>
            <LanguageSwitcher current={locale} label={dict.a11y.language} switchToLabel={dict.a11y.switchTo} tone="light" />
          </div>
        </Container>
      </div>
    </footer>
  );
}
