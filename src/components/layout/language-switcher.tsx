"use client";

import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { Globe } from "lucide-react";
import { localeNames, locales, switchLocalePath, type Locale } from "@/i18n/config";

interface Props {
  current: Locale;
  label: string;
  switchToLabel: string;
  tone?: "dark" | "light";
}

/**
 * Switches language while keeping the visitor on the same page.
 * Uses plain anchors: each locale has its own root layout (<html lang>).
 */
export function LanguageSwitcher(props: Props) {
  // The pathname is URL data: on dynamic routes it is only known at request time,
  // so render a static fallback (links to each locale's home) while it streams in.
  return (
    <Suspense fallback={<SwitcherView {...props} pathname={`/${props.current}`} />}>
      <LiveSwitcher {...props} />
    </Suspense>
  );
}

function LiveSwitcher(props: Props) {
  return <SwitcherView {...props} pathname={usePathname() ?? `/${props.current}`} />;
}

function SwitcherView({ current, label, switchToLabel, tone = "dark", pathname }: Props & { pathname: string }) {
  const light = tone === "light";
  return (
    <div role="group" aria-label={label} className="flex items-center gap-1.5">
      <Globe aria-hidden className={`size-3.5 ${light ? "text-navy-200" : "text-muted"}`} />
      {locales.map((locale, i) => {
        const active = locale === current;
        return (
          <span key={locale} className="flex items-center gap-1.5">
            {i > 0 ? <span aria-hidden className={light ? "text-navy-300" : "text-line"}>|</span> : null}
            {active ? (
              <span aria-current="true" className={`font-semibold ${light ? "text-white" : "text-navy-900"}`}>
                {localeNames[locale].native}
              </span>
            ) : (
              <a
                href={switchLocalePath(pathname, locale)}
                hrefLang={locale}
                lang={locale}
                aria-label={`${switchToLabel} ${localeNames[locale].native}`}
                className={`${light ? "text-navy-100 hover:text-white" : "text-muted hover:text-navy-900"} underline-offset-4 hover:underline`}
              >
                {localeNames[locale].native}
              </a>
            )}
          </span>
        );
      })}
    </div>
  );
}
