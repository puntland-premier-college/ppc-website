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
    email: (env(process.env.NEXT_PUBLIC_CONTACT_EMAIL) ?? "info@ppc.edu.so") as string | null,
    admissionsEmail: (env(process.env.NEXT_PUBLIC_ADMISSIONS_EMAIL) ?? "admission@ppc.edu.so") as string | null,
    /** International format (used for tel: links); the local format is shown next to it. */
    phone: (env(process.env.NEXT_PUBLIC_CONTACT_PHONE) ?? "+252 904 822 768") as string | null,
    phoneLocal: "904 822 768" as string | null,
    /** Street address, one line per entry. */
    address: ["Islan Mohamed Road", "Aaga Huruuse Mall", "Garowe, Somalia"] as string[] | null,
    // Placeholder hours: none are published online yet. Confirm with the college office.
    officeHours: {
      en: "Saturday – Thursday, 8:00 AM – 4:00 PM (Friday closed)",
      so: "Sabti – Khamiis, 8:00 subaxnimo – 4:00 galabnimo (Jimcaha waa xiran yahay)",
    } as { en: string; so: string } | null,
    /** Google Maps (or similar) embed URL for the campus location. */
    mapEmbedUrl: (env(process.env.NEXT_PUBLIC_MAP_EMBED_URL) ??
      "https://www.google.com/maps?q=Aaga+Huruuse+Mall,+Islan+Mohamed+Road,+Garowe,+Somalia&z=16&output=embed") as string | null,
    /** Opens the headquarters in Google Maps (directions on phones). */
    mapLink: "https://www.google.com/maps/search/?api=1&query=Aaga+Huruuse+Mall,+Islan+Mohamed+Road,+Garowe,+Somalia" as string | null,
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
  /** The college uses one handle on every social platform. */
  socialHandle: "@PPC-LEARNING" as string | null,

  /**
   * Links into the existing PPC academic / e-learning platform.
   * Portal, login and LMS default to the live platform; the environment
   * variables override them. When `apply` is not configured, see `lib/links.ts`.
   */
  platform: {
    portal: env(process.env.NEXT_PUBLIC_PORTAL_URL) ?? "https://app.ppcollege.net/",
    login: env(process.env.NEXT_PUBLIC_LOGIN_URL) ?? "https://app.ppcollege.net/login",
    lms: env(process.env.NEXT_PUBLIC_LMS_URL) ?? "https://app.ppcollege.net/student/courses",
    apply: env(process.env.NEXT_PUBLIC_APPLY_URL),
  },
} as const;

export type PlatformKey = keyof typeof siteConfig.platform;
