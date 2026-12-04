import type { Locale } from "@/i18n/config";

/** A string available in every supported language. */
export type LocalizedText = Record<Locale, string>;

export type DegreeLevel = "short_course" | "certificate" | "diploma" | "bachelor" | "master";
export const degreeLevels: DegreeLevel[] = ["short_course", "certificate", "diploma", "bachelor", "master"];

export type CourseYear = 1 | 2 | 3 | 4;

export interface Faculty {
  slug: string;
  name: LocalizedText;
  description: LocalizedText;
  image: string;
}

export interface Department {
  slug: string;
  facultySlug: string;
  name: LocalizedText;
  description: LocalizedText;
  image: string;
}

export interface Program {
  slug: string;
  code: string;
  name: LocalizedText;
  facultySlug: string;
  departmentSlug: string;
  level: DegreeLevel;
  /** Only set when the official duration is known. */
  durationYears?: number;
  /** Duration as written by the college when it is not whole years (e.g. "3 months"). */
  durationText?: string;
  description: LocalizedText;
  /** Program-specific admission notes. Omit when not officially published. */
  admissionInfo?: LocalizedText;
  featured?: boolean;
}

export interface Course {
  code: string;
  title: LocalizedText;
  description: LocalizedText;
  year: CourseYear;
  /** Only set when known. */
  creditHours?: number;
  departmentSlug: string;
  programSlugs: string[];
}

export interface AcademicCatalog {
  faculties: Faculty[];
  departments: Department[];
  programs: Program[];
  courses: Course[];
  /** True when the catalog is sample content rather than official PPC data. */
  isSample: boolean;
  source: "sample" | "supabase";
}

export interface NewsArticle {
  slug: string;
  date: string; // ISO date
  category: "announcement" | "admissions" | "academics" | "student-life";
  title: LocalizedText;
  excerpt: LocalizedText;
  body: LocalizedText[];
  image: string;
  imageAlt: LocalizedText;
  isSample: boolean;
}
