import { siteConfig, type PlatformKey } from "@/config/site";
import { href, type Locale } from "@/i18n/config";

export interface ResolvedLink {
  href: string;
  external: boolean;
  /** False when the platform URL has not been configured yet. */
  configured: boolean;
}

const fallbacks: Record<PlatformKey, string> = {
  portal: "/student-services#portal",
  login: "/student-services#login",
  lms: "/student-services#lms",
  apply: "/admissions#apply",
};

/**
 * Resolve a link into the existing PPC academic platform.
 * Uses the configured external URL when present; otherwise falls back to the
 * on-site page that explains the service, so no link is ever dead.
 */
export function platformLink(key: PlatformKey, locale: Locale): ResolvedLink {
  const url = siteConfig.platform[key];
  if (url) return { href: url, external: /^https?:\/\//.test(url), configured: true };
  // Online applications are built into this website once the PPC platform is connected.
  if (key === "apply" && process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return { href: href(locale, "/apply"), external: false, configured: true };
  }
  return { href: href(locale, fallbacks[key]), external: false, configured: false };
}
