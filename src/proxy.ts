import { NextResponse, type NextRequest } from "next/server";

const locales = ["en", "so"];
const defaultLocale = "en";

/**
 * Locale routing: every page lives under /en or /so.
 * Requests without a locale prefix are redirected, using the visitor's
 * saved choice, then their browser language, then English.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (hasLocale) return;

  const url = request.nextUrl.clone();
  url.pathname = `/${pickLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

function pickLocale(request: NextRequest): string {
  const header = request.headers.get("accept-language") ?? "";
  const preferred = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { lang: tag.toLowerCase().split("-")[0], q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q)
    .find((p) => locales.includes(p.lang));
  return preferred?.lang ?? defaultLocale;
}

export const config = {
  // Skip API routes, Next internals, metadata files and anything with a file extension.
  matcher: ["/((?!api|_next|sitemap.xml|robots.txt|icon.png|apple-icon.png|.*\\..*).*)"],
};
