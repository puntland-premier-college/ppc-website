import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { sampleCatalog } from "@/content/sample-academics";
import type {
  AcademicCatalog,
  Course,
  CourseYear,
  DegreeLevel,
  Department,
  Faculty,
  LocalizedText,
  Program,
} from "@/content/types";

/**
 * Academic data access.
 *
 * The site reads all faculty / department / program / course data through
 * `getCatalog()`. By default it serves the clearly labelled SAMPLE catalog.
 *
 * To serve official data from the existing PPC Supabase project, set:
 *   PPC_ACADEMICS_SOURCE=supabase
 *   NEXT_PUBLIC_SUPABASE_URL=...
 *   NEXT_PUBLIC_SUPABASE_ANON_KEY=...      (public anon key, read via RLS)
 *
 * Only the public anon key is used, and only on the server. Never use the
 * service-role key here. The column mapping lives in the `map*` functions
 * below; adjust them to match the real schema (see docs/INTEGRATION.md).
 * If the remote source fails, the site falls back to the sample catalog
 * and keeps the "Sample data" notices visible.
 */
export async function getCatalog(): Promise<AcademicCatalog> {
  "use cache";
  cacheLife("hours");
  cacheTag("academics");

  if (process.env.PPC_ACADEMICS_SOURCE === "supabase") {
    try {
      return await loadFromSupabase();
    } catch (error) {
      console.error("[academics] Supabase load failed, serving sample catalog:", error);
    }
  }
  return sampleCatalog;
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
// Optional Supabase source (PostgREST over fetch; no extra dependency)
// ---------------------------------------------------------------------------

type Row = Record<string, unknown>;

async function loadFromSupabase(): Promise<AcademicCatalog> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) throw new Error("Supabase URL or anon key is not configured");

  const get = async (table: string, select = "*"): Promise<Row[]> => {
    const res = await fetch(`${url}/rest/v1/${table}?select=${encodeURIComponent(select)}`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
    });
    if (!res.ok) throw new Error(`${table}: HTTP ${res.status}`);
    return (await res.json()) as Row[];
  };

  const [fRows, dRows, pRows, cRows, pcRows] = await Promise.all([
    get("faculties"),
    get("departments"),
    get("programs"),
    get("courses"),
    get("program_courses").catch(() => [] as Row[]),
  ]);

  const facultySlugById = new Map(fRows.map((r) => [String(r.id), String(r.slug)]));
  const deptById = new Map(dRows.map((r) => [String(r.id), r]));
  const programSlugById = new Map(pRows.map((r) => [String(r.id), String(r.slug)]));

  const faculties: Faculty[] = fRows.map((r) => ({
    slug: String(r.slug),
    name: text(r, "name"),
    description: text(r, "description"),
    image: str(r.image_url) ?? "/images/lecture.jpg",
  }));

  const departments: Department[] = dRows.map((r) => ({
    slug: String(r.slug),
    facultySlug: facultySlugById.get(String(r.faculty_id)) ?? "",
    name: text(r, "name"),
    description: text(r, "description"),
    image: str(r.image_url) ?? "/images/classroom.jpg",
  }));

  const programs: Program[] = pRows.map((r) => {
    const dept = deptById.get(String(r.department_id));
    const admission = str(r.admission_info);
    return {
      slug: String(r.slug),
      code: String(r.code ?? ""),
      name: text(r, "name"),
      departmentSlug: dept ? String(dept.slug) : "",
      facultySlug: dept ? facultySlugById.get(String(dept.faculty_id)) ?? "" : "",
      level: toLevel(r.level),
      durationYears: typeof r.duration_years === "number" ? r.duration_years : undefined,
      description: text(r, "description"),
      admissionInfo: admission ? text(r, "admission_info") : undefined,
      featured: Boolean(r.is_featured),
    };
  });

  const programsByCourse = new Map<string, string[]>();
  for (const pc of pcRows) {
    const list = programsByCourse.get(String(pc.course_id)) ?? [];
    const slug = programSlugById.get(String(pc.program_id));
    if (slug) list.push(slug);
    programsByCourse.set(String(pc.course_id), list);
  }

  const courses: Course[] = cRows.map((r) => {
    const dept = deptById.get(String(r.department_id));
    return {
      code: String(r.code ?? ""),
      title: text(r, "title"),
      description: text(r, "description"),
      year: toYear(r.year_level),
      creditHours: typeof r.credit_hours === "number" ? r.credit_hours : undefined,
      departmentSlug: dept ? String(dept.slug) : "",
      programSlugs: programsByCourse.get(String(r.id)) ?? [],
    };
  });

  return { faculties, departments, programs, courses, isSample: false, source: "supabase" };
}

function str(v: unknown): string | null {
  return typeof v === "string" && v.trim() !== "" ? v : null;
}

/** Reads `<field>` (English) and `<field>_so` (Somali, falls back to English). */
function text(r: Row, field: string): LocalizedText {
  const en = str(r[field]) ?? "";
  return { en, so: str(r[`${field}_so`]) ?? en };
}

function toLevel(v: unknown): DegreeLevel {
  const s = String(v ?? "").toLowerCase();
  if (s.startsWith("cert")) return "certificate";
  if (s.startsWith("dip")) return "diploma";
  if (s.startsWith("mast") || s.startsWith("msc") || s.startsWith("ma")) return "master";
  return "bachelor";
}

function toYear(v: unknown): CourseYear {
  const n = Number(v);
  return n >= 1 && n <= 4 ? (Math.round(n) as CourseYear) : 1;
}
