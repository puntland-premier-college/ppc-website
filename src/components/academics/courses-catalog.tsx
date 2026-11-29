"use client";

import { useMemo } from "react";
import type { CourseView } from "@/lib/views";
import { CourseCard } from "./course-card";
import { EmptyState, ResultsBar, SearchField, SelectField } from "./filter-controls";
import { normalize, useUrlFilters } from "./use-url-filters";

export interface CoursesCatalogLabels {
  search: string;
  searchPlaceholder: string;
  faculty: string;
  program: string;
  year: string;
  allFaculties: string;
  allPrograms: string;
  allYears: string;
  resultsOne: string;
  resultsMany: string;
  clearFilters: string;
  noResultsTitle: string;
  noResultsText: string;
  card: { code: string; creditHours: string; partOf: string };
}

interface Option {
  value: string;
  label: string;
  parent?: string;
}

const KEYS = ["q", "faculty", "program", "year"] as const;

export function CoursesCatalog({
  courses,
  faculties,
  programs,
  years,
  labels,
}: {
  courses: CourseView[];
  faculties: Option[];
  programs: Option[];
  years: Option[];
  labels: CoursesCatalogLabels;
}) {
  const [f, setF] = useUrlFilters(KEYS);
  const visiblePrograms = f.faculty ? programs.filter((p) => p.parent === f.faculty) : programs;

  const results = useMemo(() => {
    const q = normalize(f.q.trim());
    return courses.filter(
      (c) =>
        (!f.faculty || c.facultySlug === f.faculty) &&
        (!f.program || c.programs.some((p) => p.slug === f.program)) &&
        (!f.year || String(c.year) === f.year) &&
        (!q || normalize(`${c.title} ${c.code} ${c.description} ${c.departmentName}`).includes(q)),
    );
  }, [courses, f]);

  const active = Object.values(f).some(Boolean);
  const clear = () => setF({ q: "", faculty: "", program: "", year: "" });
  const count = results.length === 1 ? labels.resultsOne : labels.resultsMany.replace("{count}", String(results.length));

  return (
    <div>
      <div className="grid grid-cols-1 gap-4 border border-line bg-surface p-5 sm:p-6 md:grid-cols-3 md:items-end">
        <div className="md:col-span-3">
          <SearchField id="course-search" label={labels.search} placeholder={labels.searchPlaceholder} value={f.q} onChange={(q) => setF({ ...f, q })} />
        </div>
        <div>
          <SelectField id="course-faculty" label={labels.faculty} value={f.faculty} onChange={(faculty) => setF({ ...f, faculty, program: "" })}>
            <option value="">{labels.allFaculties}</option>
            {faculties.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </SelectField>
        </div>
        <div>
          <SelectField id="course-program" label={labels.program} value={f.program} onChange={(program) => setF({ ...f, program })}>
            <option value="">{labels.allPrograms}</option>
            {visiblePrograms.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </SelectField>
        </div>
        <div>
          <SelectField id="course-year" label={labels.year} value={f.year} onChange={(year) => setF({ ...f, year })}>
            <option value="">{labels.allYears}</option>
            {years.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </SelectField>
        </div>
      </div>

      <div className="mt-8">
        <ResultsBar text={count} canClear={active} clearLabel={labels.clearFilters} onClear={clear} />
      </div>
      {results.length === 0 ? (
        <div className="mt-8">
          <EmptyState title={labels.noResultsTitle} text={labels.noResultsText} clearLabel={labels.clearFilters} onClear={clear} />
        </div>
      ) : (
        <ul className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((c) => (
            <li key={c.code}>
              <CourseCard course={c} labels={labels.card} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
