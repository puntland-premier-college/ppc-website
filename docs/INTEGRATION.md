# Integrating with the PPC academic platform

This website is the public front door. It does **not** implement authentication,
enrolment, course management or any student data. It links into the existing
platform and (optionally) reads public academic data from it.

## 1. Platform links

Portal, login and online learning default to `https://app.ppcollege.net` (`/`, `/login`
and `/student/courses`, set in `src/config/site.ts`). These environment variables
override the defaults:

| Variable | Used by |
| --- | --- |
| `NEXT_PUBLIC_PORTAL_URL` | "Student Portal" (top bar, footer, home quick links, Student Services) |
| `NEXT_PUBLIC_LOGIN_URL` | "Login" |
| `NEXT_PUBLIC_LMS_URL` | "Online Learning" |
| `NEXT_PUBLIC_APPLY_URL` | Every "Apply Now" button. If the platform has an online application, point this at it. Do not build a second one. |

When `NEXT_PUBLIC_APPLY_URL` is unset, "Apply Now" opens `/[lang]/apply` if Supabase is
configured, otherwise `/[lang]/admissions#apply`, so no link is dead.
Resolution lives in `src/lib/links.ts`.

If the platform is served from the same domain (e.g. `/portal`), a relative path works too.

## 2. Academic data (faculties, departments, programs, courses)

All academic data goes through `getCatalog()` in `src/lib/academics.ts`.

* Default: `src/content/sample-academics.ts`. These are **illustrative samples**, and every
  page shows a "Sample academic data" notice while they are in use.
* Supabase: set `PPC_ACADEMICS_SOURCE=supabase` plus `NEXT_PUBLIC_SUPABASE_URL` and
  `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Data is read on the server with the public anon key
  over PostgREST (no extra dependency), cached for an hour (`cacheLife("hours")`, tag
  `academics`). The sample notices disappear automatically.

**No tables are created by this website.** The adapter reads the existing tables. It
currently assumes this shape, so adjust the `map` code in `loadFromSupabase()` to the
real schema:

| Table | Columns read |
| --- | --- |
| `faculties` | `id, slug, name, name_so, description, description_so, image_url` |
| `departments` | `id, slug, faculty_id, name, name_so, description, description_so, image_url` |
| `programs` | `id, slug, code, department_id, name, name_so, level, duration_years, description, description_so, admission_info, admission_info_so, is_featured` |
| `courses` | `id, code, department_id, title, title_so, description, description_so, year_level, credit_hours` |
| `program_courses` (optional) | `program_id, course_id` |

`*_so` columns are optional (English is used when missing). `duration_years` and
`credit_hours` are only shown when present. Row Level Security must allow `select`
for the `anon` role on these tables (public catalog data only).

If the remote load fails, the site logs the error and serves the sample catalog,
with notices still shown.

To refresh immediately after editing data, call `revalidateTag("academics")` from a
route or server action, or redeploy.

## 3. Contact form

`POST /api/contact` validates input (shared rules in `src/lib/contact-schema.ts`), has a
honeypot, and forwards the message as JSON to `CONTACT_WEBHOOK_URL` (server-only), for
example a Supabase Edge Function that emails the admissions office. Without a webhook
it logs in development and returns `503 not_configured` in production, so visitors are
told the form is not connected rather than falsely told it was sent.

## 4. News

News lives in `src/content/news.ts` (all current articles are flagged `isSample`). To
move news into a CMS or Supabase, replace `getNews()` / `getArticle()` with the same
signatures.

## 5. Online applications (`/[lang]/apply`)

The "Apply Now" buttons open the website's own application form when
`NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` point at the PPC
platform's Supabase project (and `NEXT_PUBLIC_APPLY_URL` is empty).

* The platform migration `20261204100000_online_admission_applications.sql` must be
  applied. It adds public database functions only (`public_admission_programs`,
  `submit_online_application`, `attach_online_application_document`,
  `finish_online_application`); the anon key gets no table access.
* Flow: the form posts details to `/api/apply` (validation, honeypot, per-address
  limit), then the browser uploads each document straight to the
  `admission-documents` bucket under `online/{application}/{one-time token}/…`
  (serverless request limits are too small for scans), then `/api/apply` finishes it.
  The applicant gets a reference such as `APP-2026-00001`.
* Required documents: photo, national ID / passport, secondary certificate and
  transcript (plus transfer documents for transfer applicants), matching what the
  platform needs to register a student.
* Staff review applications in the platform under **Students → Online applications**:
  accept (opens the registration wizard pre-filled), mark under review, or reject with a reason.
