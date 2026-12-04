import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { platformLink } from "@/lib/links";
import { Container } from "@/components/ui/container";
import { buttonClasses } from "@/components/ui/button";
import { LanguageSwitcher } from "./language-switcher";
import { MainNav } from "./main-nav";
import { MobileNav } from "./mobile-nav";
import { hasNews } from "@/content/news";
import type { ExternalNavItem, NavItem } from "./nav-types";

export function SiteHeader({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const n = dict.nav;
  const items: NavItem[] = [
    { label: n.about, href: href(locale, "/about") },
    {
      label: n.academics,
      href: href(locale, "/faculties"),
      children: [
        { label: n.faculties, href: href(locale, "/faculties"), description: n.academicsMenu.faculties },
        { label: n.departments, href: href(locale, "/departments"), description: n.academicsMenu.departments },
        { label: n.programs, href: href(locale, "/programs"), description: n.academicsMenu.programs },
        { label: n.courses, href: href(locale, "/courses"), description: n.academicsMenu.courses },
      ],
    },
    { label: n.admissions, href: href(locale, "/admissions") },
    ...(hasNews ? [{ label: n.news, href: href(locale, "/news") }] : []),
    { label: n.contact, href: href(locale, "/contact") },
  ];

  const toItem = (key: "portal" | "login" | "lms", label: string): ExternalNavItem => {
    const l = platformLink(key, locale);
    return { label, href: l.href, external: l.external };
  };
  const platform = [toItem("portal", n.portal), toItem("lms", n.onlineLearning), toItem("login", n.login)];
  const applyLink = platformLink("apply", locale);
  const apply: ExternalNavItem = { label: n.applyNow, href: applyLink.href, external: applyLink.external };

  const switcher = (tone: "dark" | "light") => (
    <LanguageSwitcher current={locale} label={dict.a11y.language} switchToLabel={dict.a11y.switchTo} tone={tone} />
  );

  return (
    <header className="sticky top-0 z-50 [--header-h:4.5rem]">
      {/* Utility bar: links into the academic platform + language */}
      <div className="hidden bg-navy-950 text-[0.8rem] text-navy-100 lg:block">
        <Container className="flex h-10 items-center justify-between">
          <nav aria-label={dict.a11y.utilityNav}>
            <ul className="flex items-center gap-6">
              {platform.map((p) => (
                <li key={p.label}>
                  <a
                    href={p.href}
                    {...(p.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="inline-flex items-center gap-1 transition-colors hover:text-white"
                  >
                    {p.label}
                    {p.external ? (
                      <>
                        <ArrowUpRight aria-hidden className="size-3.5" />
                        <span className="sr-only"> ({dict.a11y.externalLink})</span>
                      </>
                    ) : null}
                  </a>
                </li>
              ))}
              <li>
                <Link href={href(locale, "/student-services")} className="transition-colors hover:text-white">
                  {n.studentServices}
                </Link>
              </li>
            </ul>
          </nav>
          {switcher("light")}
        </Container>
      </div>

      {/* Main bar */}
      <div className="border-b border-line bg-white">
        <Container className="flex h-[4.5rem] items-center justify-between gap-6 lg:h-20">
          <Link href={href(locale)} className="flex shrink-0 items-center gap-3" aria-label={dict.a11y.homeLink}>
            <Image
              src="/brand/ppc-logo-256.png"
              alt={dict.a11y.logoAlt}
              width={256}
              height={256}
              preload
              className="size-12 lg:size-14"
            />
            <span className="flex flex-col leading-none">
              <span className="font-serif text-[1.05rem] font-semibold text-navy-900 sm:text-lg">Puntland Premier</span>
              <span className="mt-1 text-[0.68rem] font-semibold tracking-[0.22em] text-orange-700 uppercase">College · PPC</span>
            </span>
          </Link>

          <MainNav items={items} label={dict.a11y.mainNav} />

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <a
                href={apply.href}
                {...(apply.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={buttonClasses("primary", "md")}
              >
                {n.applyNow}
              </a>
            </div>
            <MobileNav
              items={items}
              platform={[...platform, { label: n.studentServices, href: href(locale, "/student-services"), external: false }]}
              apply={apply}
              labels={{ open: dict.a11y.openMenu, close: dict.a11y.closeMenu, nav: dict.a11y.mobileNav, external: dict.a11y.externalLink }}
              languageSwitcher={switcher("dark")}
            />
          </div>
        </Container>
      </div>
    </header>
  );
}
