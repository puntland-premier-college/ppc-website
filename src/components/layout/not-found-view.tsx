import Link from "next/link";
import { lang } from "next/root-params";
import { hasLocale, href } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buttonClasses } from "@/components/ui/button";

export async function NotFoundView() {
  const raw = await lang();
  const locale = hasLocale(raw) ? raw : "en";
  const dict = getDictionary(locale);
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-24 text-center">
      <p className="font-serif text-8xl font-semibold text-navy-100">404</p>
      <h1 className="mt-2 text-4xl font-semibold text-navy-900">{dict.errors.notFoundTitle}</h1>
      <p className="mt-4 text-lg text-muted">{dict.errors.notFoundText}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href={href(locale)} className={buttonClasses("secondary", "lg")}>
          {dict.errors.goHome}
        </Link>
        <Link href={href(locale, "/programs")} className={buttonClasses("outline", "lg")}>
          {dict.nav.programs}
        </Link>
      </div>
    </section>
  );
}
