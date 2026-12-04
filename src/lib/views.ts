import type { AcademicCatalog, Course, Program } from "@/content/types";
import { href, type Locale } from "@/i18n/config";
import { fmt, tx } from "@/i18n/format";
import type { Dictionary } from "@/i18n/get-dictionary";
import { departmentBySlug, facultyBySlug } from "./academics";

/** Flat, already-localized shapes passed to cards and client components. */
export interface ProgramView {
  slug: string;
  code: string;
  name: string;
  description: string;
  facultySlug: string;
  facultyName: string;
  departmentSlug: string;
  departmentName: string;
  level: Program["level"];
  levelLabel: string;
  durationLabel: string | null;
  href: string;
  image: string;
}

export interface CourseView {
  code: string;
  title: string;
  description: string;
  year: number;
  yearLabel: string;
  creditHours: number | null;
  creditLabel: string | null;
  facultySlug: string;
  departmentName: string;
  programs: { slug: string; name: string; href: string }[];
  image: string;
}

export function toProgramView(c: AcademicCatalog, p: Program, locale: Locale, dict: Dictionary): ProgramView {
  const faculty = facultyBySlug(c, p.facultySlug);
  const dept = departmentBySlug(c, p.departmentSlug);
  return {
    slug: p.slug,
    code: p.code,
    name: tx(p.name, locale),
    description: tx(p.description, locale),
    facultySlug: p.facultySlug,
    facultyName: faculty ? tx(faculty.name, locale) : "",
    departmentSlug: p.departmentSlug,
    departmentName: dept ? tx(dept.name, locale) : "",
    level: p.level,
    levelLabel: dict.common.levels[p.level],
    durationLabel: p.durationYears ? fmt(dict.common.years, { count: p.durationYears }) : (p.durationText ?? null),
    href: href(locale, `/programs/${p.slug}`),
    image: dept?.image ?? faculty?.image ?? "/images/lecture.jpg",
  };
}

export function toCourseView(c: AcademicCatalog, course: Course, locale: Locale, dict: Dictionary): CourseView {
  const dept = departmentBySlug(c, course.departmentSlug);
  return {
    code: course.code,
    title: tx(course.title, locale),
    description: tx(course.description, locale),
    year: course.year,
    yearLabel: fmt(dict.common.yearN, { n: course.year }),
    creditHours: course.creditHours ?? null,
    creditLabel: course.creditHours ? fmt(dict.common.creditHoursShort, { count: course.creditHours }) : null,
    facultySlug: dept?.facultySlug ?? "",
    departmentName: dept ? tx(dept.name, locale) : "",
    programs: course.programSlugs
      .map((slug) => c.programs.find((p) => p.slug === slug))
      .filter((p): p is Program => Boolean(p))
      .map((p) => ({ slug: p.slug, name: tx(p.name, locale), href: href(locale, `/programs/${p.slug}`) })),
    image: dept?.image ?? "/images/lecture.jpg",
  };
}
