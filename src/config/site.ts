/**
 * Central site configuration.
 *
 * Every value marked `null` is an OFFICIAL DETAIL THAT HAS NOT BEEN PROVIDED YET.
 * The UI shows a clearly marked "to be confirmed" placeholder wherever a value is
 * null. Fill these in (or set the matching environment variables) once PPC
 * confirms them. Never put secrets here: this file is bundled for the browser.
 */

/** Normalise an env value: empty strings count as "not configured". */
function env(value: string | undefined): string | null {
  return value && value.trim() !== "" ? value.trim() : null;
}

export const siteConfig = {
  name: "Puntland Premier College",
  shortName: "PPC",
  /** Public URL of the deployed site, used for canonical URLs, sitemap and Open Graph. */
  url: (env(process.env.NEXT_PUBLIC_SITE_URL) ?? "http://localhost:3000").replace(/\/$/, ""),
  logo: "/brand/ppc-logo.png",

  contact: {
    email: env(process.env.NEXT_PUBLIC_CONTACT_EMAIL) as string | null,
    admissionsEmail: env(process.env.NEXT_PUBLIC_ADMISSIONS_EMAIL) as string | null,
    phone: env(process.env.NEXT_PUBLIC_CONTACT_PHONE) as string | null,
    /** Street address, one line per entry. */
    address: null as string[] | null,
    officeHours: null as { en: string; so: string } | null,
    /** Google Maps (or similar) embed URL for the campus location. */
    mapEmbedUrl: env(process.env.NEXT_PUBLIC_MAP_EMBED_URL) as string | null,
  },

  /** Official social media accounts. Labels are shown even when the URL is not yet known. */
  social: [
    { id: "facebook", label: "Facebook", url: env(process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK) },
    { id: "x", label: "X (Twitter)", url: env(process.env.NEXT_PUBLIC_SOCIAL_X) },
    { id: "linkedin", label: "LinkedIn", url: env(process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN) },
    { id: "youtube", label: "YouTube", url: env(process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE) },
    { id: "instagram", label: "Instagram", url: env(process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM) },
    { id: "tiktok", label: "TikTok", url: env(process.env.NEXT_PUBLIC_SOCIAL_TIKTOK) },
  ] as { id: string; label: string; url: string | null }[],

  /**
   * Links into the existing PPC academic / e-learning platform.
   * When a URL is not configured, links fall back to the on-site
   * Student Services page, which explains the service.
   */
  platform: {
    portal: env(process.env.NEXT_PUBLIC_PORTAL_URL),
    login: env(process.env.NEXT_PUBLIC_LOGIN_URL),
    lms: env(process.env.NEXT_PUBLIC_LMS_URL),
    apply: env(process.env.NEXT_PUBLIC_APPLY_URL),
  },
} as const;

export type PlatformKey = keyof typeof siteConfig.platform;
