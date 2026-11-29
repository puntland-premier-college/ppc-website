"use client";

import { useMemo } from "react";
import type { ProgramView } from "@/lib/views";
import { ProgramCard } from "./program-card";
import { EmptyState, ResultsBar, SearchField, SelectField } from "./filter-controls";
import { normalize, useUrlFilters } from "./use-url-filters";

export interface ProgramsCatalogLabels {
  search: string;
  searchPlaceholder: string;
  faculty: string;
  department: string;
  level: string;
  allFaculties: string;
  allDepartments: string;
  allLevels: string;
  resultsOne: string;
  resultsMany: string;
  clearFilters: string;
  noResultsTitle: string;
  noResultsText: string;
  card: { code: string; viewProgram: string; duration: string };
}

interface Option {
  value: string;
  label: string;
  parent?: string;
}

const KEYS = ["q", "faculty", "department", "level"] as const;

export function ProgramsCatalog({
  programs,
  faculties,
  departments,
  levels,
  labels,
}: {
  programs: ProgramView[];
  faculties: Option[];
  departments: Option[];
  levels: Option[];
  labels: ProgramsCatalogLabels;
}) {
  const [f, setF] = useUrlFilters(KEYS);

  const visibleDepartments = f.faculty ? departments.filter((d) => d.parent === f.faculty) : departments;

  const results = useMemo(() => {
    const q = normalize(f.q.trim());
    return programs.filter(
      (p) =>
        (!f.faculty || p.facultySlug === f.faculty) &&
        (!f.department || p.departmentSlug === f.department) &&
        (!f.level || p.level === f.level) &&
        (!q || normalize(`${p.name} ${p.code} ${p.description} ${p.departmentName} ${p.facultyName}`).includes(q)),
    );
  }, [programs, f]);

  const active = Object.values(f).some(Boolean);
  const clear = () => setF({ q: "", faculty: "", department: "", level: "" });
  const count = results.length === 1 ? labels.resultsOne : labels.resultsMany.replace("{count}", String(results.length));

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
      <aside className="lg:col-span-3">
        <div className="space-y-5 lg:sticky lg:top-32">
          <SearchField id="program-search" label={labels.search} placeholder={labels.searchPlaceholder} value={f.q} onChange={(q) => setF({ ...f, q })} />
          <SelectField id="program-faculty" label={labels.faculty} value={f.faculty} onChange={(faculty) => setF({ ...f, faculty, department: "" })}>
            <option value="">{labels.allFaculties}</option>
            {faculties.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </SelectField>
          <SelectField id="program-department" label={labels.department} value={f.department} onChange={(department) => setF({ ...f, department })}>
            <option value="">{labels.allDepartments}</option>
            {visibleDepartments.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </SelectField>
          <SelectField id="program-level" label={labels.level} value={f.level} onChange={(level) => setF({ ...f, level })}>
            <option value="">{labels.allLevels}</option>
            {levels.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </SelectField>
        </div>
      </aside>

      <div className="lg:col-span-9">
        <ResultsBar text={count} canClear={active} clearLabel={labels.clearFilters} onClear={clear} />
        {results.length === 0 ? (
          <div className="mt-8">
            <EmptyState title={labels.noResultsTitle} text={labels.noResultsText} clearLabel={labels.clearFilters} onClear={clear} />
          </div>
        ) : (
          <ul className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {results.map((p) => (
              <li key={p.slug}>
                <ProgramCard program={p} labels={labels.card} headingLevel="h2" />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
