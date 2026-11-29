# Puntland Premier College: official website

The public, bilingual (English / Somali) website for Puntland Premier College (PPC).

**Stack:** Next.js 16 (App Router, Cache Components, Partial Prefetching), React 19,
TypeScript, Tailwind CSS v4, Lucide icons. No other runtime dependencies.

```bash
npm install
npm run dev          # http://localhost:3000 → redirects to /en
npm run typecheck
npm run lint
npm run build && npm start
BASE_URL=http://localhost:3000 npm test   # Playwright smoke tests against a running server
```

Configuration: copy `.env.example` to `.env.local`. See `docs/INTEGRATION.md` for
connecting the student portal, LMS, application system, Supabase data and contact form.

## Pages (each under `/en` and `/so`)

| Route | Page |
| --- | --- |
| `/` | Home: hero, quick links, intro, faculties, featured programs, why PPC, student life, admission steps, news, CTA |
| `/about` | Overview, vision & mission, core values, academic philosophy, leadership, history |
| `/faculties`, `/faculties/[slug]` | Faculties overview and faculty detail |
| `/departments` | Departments grouped by faculty, with their programs |
| `/programs`, `/programs/[slug]` | Searchable, filterable catalog (filters sync to the URL) and program detail |
| `/courses` | Searchable, filterable course catalog |
| `/admissions` | How to apply, requirements, steps, FAQ, apply |
| `/news`, `/news/[slug]` | News listing and articles |
| `/contact` | Contact details, form, map, social links |
| `/student-services` | Portal, login and online-learning hub |

Also: localized 404, error and loading states, `sitemap.xml`, `robots.txt`, per-page
metadata with canonical and `hreflang` alternates, Open Graph/Twitter cards, and JSON-LD
(`CollegeOrUniversity`, `EducationalOccupationalProgram`, `NewsArticle`, `FAQPage`,
`BreadcrumbList`).

## Where things live

```
src/
  app/[lang]/…            pages (root layout is app/[lang]/layout.tsx)
  app/api/contact         contact form endpoint
  proxy.ts                locale redirect (/ → /en or /so by browser language)
  i18n/                   locale config, dictionaries (en.ts is the source of truth; so.ts is type-checked against it)
  config/site.ts          institution details, contact, social, platform links (from env)
  content/                sample academic catalog, sample news, types
  lib/                    data access (academics.ts), links, SEO helper, view models
  components/             layout (header, nav, footer), ui primitives, academics, news, forms
tests/smoke.mjs           end-to-end checks
```

## Brand

Colours are sampled from the official logo (`public/brand/ppc-logo.png`, used unaltered):
navy `#002856`, orange `#ED7E22`, blue `#1B63AA`. Tokens are in `src/app/globals.css`.
Orange is used for fills and accents; orange text uses the darker `orange-700` for
contrast. Headings use Source Serif 4, body text uses Inter.

## Content status: placeholders to replace

Everything not provided by PPC is visibly marked on the site ("Sample data", "Sample
content", "Draft for approval", "To be confirmed"). See the project summary for the full
list. Photography in `public/images/` is placeholder stock imagery (Unsplash licence)
and should be replaced with real PPC campus and student photos (same file names).
The Somali translation should be reviewed by a native-speaking staff member.
