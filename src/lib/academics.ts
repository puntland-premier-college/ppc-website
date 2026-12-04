import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { sampleCatalog } from "@/content/sample-academics";
import type { AcademicCatalog, Course, CourseYear, DegreeLevel, Department, Faculty, Program } from "@/content/types";

/**
 * Academic data access.
 *
 * The site reads all faculty / department / program / course data through
 * `getCatalog()`. When NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY
 * point at the PPC platform, the official catalog is read from the platform's
 * public `public_academic_catalog()` function (active records only, anon key).
 *
 * The sample catalog is used only in local development when the platform is not
 * configured. In production the site never shows sample academic data: if the
 * platform cannot be reached, the catalog is empty and the pages say so.
 */
export async function getCatalog(): Promise<AcademicCatalog> {
  "use cache";
  cacheLife("hours");
  cacheTag("academics");

  const configured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
  if (configured) {
    try {
      return await loadFromPlatform();
    } catch (error) {
      console.error("[academics] platform catalog could not be loaded:", error);
      return emptyCatalog();
    }
  }
  return process.env.NODE_ENV === "production" ? emptyCatalog() : sampleCatalog;
}

function emptyCatalog(): AcademicCatalog {
  return { faculties: [], departments: [], programs: [], courses: [], isSample: false, source: "supabase" };
}

// ---------------------------------------------------------------------------
// Query helpers (pure; operate on a catalog)
// ---------------------------------------------------------------------------

export function facultyBySlug(c: AcademicCatalog, slug: string) {
  return c.faculties.find((f) => f.slug === slug);
}
export function departmentBySlug(c: AcademicCatalog, slug: string) {
  return c.departments.find((d) => d.slug === slug);
}
export function programBySlug(c: AcademicCatalog, slug: string) {
  return c.programs.find((p) => p.slug === slug);
}
export function departmentsOfFaculty(c: AcademicCatalog, facultySlug: string) {
  return c.departments.filter((d) => d.facultySlug === facultySlug);
}
export function programsOfDepartment(c: AcademicCatalog, departmentSlug: string) {
  return c.programs.filter((p) => p.departmentSlug === departmentSlug);
}
export function programsOfFaculty(c: AcademicCatalog, facultySlug: string) {
  return c.programs.filter((p) => p.facultySlug === facultySlug);
}
export function coursesOfProgram(c: AcademicCatalog, programSlug: string) {
  return c.courses
    .filter((course) => course.programSlugs.includes(programSlug))
    .sort((a, b) => a.year - b.year || a.code.localeCompare(b.code));
}

// ---------------------------------------------------------------------------
// PPC platform source (PostgREST RPC over fetch; no extra dependency)
// ---------------------------------------------------------------------------

type Row = Record<string, unknown>;

interface PlatformCatalog {
  faculties: Row[];
  departments: Row[];
  programs: Row[];
  courses: Row[];
}

async function loadFromPlatform(): Promise<AcademicCatalog> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!.replace(/\/$/, "");
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
  const res = await fetch(`${url}/rest/v1/rpc/public_academic_catalog`, {
    method: "POST",
    headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: "{}",
  });
  if (!res.ok) throw new Error(`public_academic_catalog: HTTP ${res.status}`);
  const data = (await res.json()) as PlatformCatalog;

  const slug = (code: unknown) => String(code ?? "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const facultyById = new Map(data.faculties.map((r) => [String(r.id), r]));
  const deptById = new Map(data.departments.map((r) => [String(r.id), r]));
  const programById = new Map(data.programs.map((r) => [String(r.id), r]));

  const faculties: Faculty[] = data.faculties.map((r) => ({
    slug: slug(r.code),
    name: same(r.name),
    description: same(r.description),
    image: imageFor(`${r.code} ${r.name}`, "/images/lecture-hall.jpg"),
  }));

  const departments: Department[] = data.departments.map((r) => ({
    slug: slug(r.code),
    facultySlug: slug(facultyById.get(String(r.faculty_id))?.code),
    name: same(r.name),
    description: same(r.description),
    image: imageFor(`${r.code} ${r.name}`, "/images/classroom.jpg"),
  }));

  const programs: Program[] = data.programs.map((r) => {
    const dept = deptById.get(String(r.department_id));
    const duration = String(r.duration ?? "").trim();
    const years = /year/i.test(duration) ? Number.parseInt(duration, 10) : NaN;
    return {
      slug: slug(r.code),
      code: String(r.code ?? ""),
      name: same(r.name),
      departmentSlug: slug(dept?.code),
      facultySlug: slug(facultyById.get(String(dept?.faculty_id))?.code),
      level: toLevel(r.program_type),
      durationYears: Number.isFinite(years) && years > 0 ? years : undefined,
      durationText: duration && !(Number.isFinite(years) && years > 0) ? duration : undefined,
      description: same(r.description),
      // Bachelor's programs lead the home page.
      featured: r.program_type === "bachelor",
    };
  });

  const courses: Course[] = data.courses.map((r) => {
    const programIds = Array.isArray(r.program_ids) ? (r.program_ids as unknown[]).map(String) : [];
    const firstProgram = programIds.map((id) => programById.get(id)).find(Boolean);
    const dept = firstProgram ? deptById.get(String(firstProgram.department_id)) : undefined;
    return {
      code: String(r.code ?? ""),
      title: same(r.title),
      description: same(r.description),
      year: toYear(r.level),
      creditHours: typeof r.credits === "number" && r.credits > 0 ? r.credits : undefined,
      departmentSlug: slug(dept?.code),
      programSlugs: programIds.map((id) => slug(programById.get(id)?.code)).filter(Boolean),
    };
  });

  return { faculties, departments, programs, courses, isSample: false, source: "supabase" };
}

/** The platform stores one language; Somali pages show the same text until translated. */
function same(v: unknown) {
  const s = typeof v === "string" ? v.trim() : "";
  return { en: s, so: s };
}

/** Pick a suitable stock photo from the subject name. */
function imageFor(text: string, fallback: string): string {
  const t = text.toLowerCase();
  if (/comput|information|it\b|technolog|software/.test(t)) return "/images/computing.jpg";
  if (/system|data|network/.test(t)) return "/images/technology.jpg";
  if (/account|financ|econom/.test(t)) return "/images/writing.jpg";
  if (/business|manag|admin|market/.test(t)) return "/images/seminar.jpg";
  if (/health|nurs|medic/.test(t)) return "/images/health.jpg";
  if (/educat|teach/.test(t)) return "/images/lecture.jpg";
  return fallback;
}

function toLevel(v: unknown): DegreeLevel {
  const s = String(v ?? "").toLowerCase();
  if (s.startsWith("dip")) return "diploma";
  if (s.startsWith("short")) return "short_course";
  if (s.startsWith("cert")) return "certificate";
  if (s.startsWith("mast")) return "master";
  return "bachelor";
}

/** "year_2" → 2 */
function toYear(v: unknown): CourseYear {
  const n = Number(String(v ?? "").replace(/\D/g, ""));
  return n >= 1 && n <= 4 ? (Math.round(n) as CourseYear) : 1;
}
