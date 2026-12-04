import { Container } from "./container";

/**
 * Loading placeholders shown while database-backed sections stream in.
 * The rest of the page (header, text, images) renders immediately.
 */

function Bone({ className = "" }: { className?: string }) {
  return <span aria-hidden className={`block animate-pulse rounded-[2px] bg-navy-100/70 ${className}`} />;
}

function Busy({ children, label = "Loading…" }: { children: React.ReactNode; label?: string }) {
  return (
    <div role="status" aria-live="polite" aria-busy="true">
      <span className="sr-only">{label}</span>
      {children}
    </div>
  );
}

/** Image card with title and two lines (faculty cards on the home page). */
export function FacultyCardsSkeleton({ count = 4 }: { count?: number }) {
  return (
    <Busy>
      <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: count }, (_, i) => (
          <li key={i} className="overflow-hidden border border-line bg-white">
            <Bone className="aspect-[4/3] w-full rounded-none" />
            <div className="space-y-3 p-5">
              <Bone className="h-3 w-24" />
              <Bone className="h-5 w-4/5" />
              <Bone className="h-3 w-full" />
              <Bone className="h-3 w-2/3" />
            </div>
          </li>
        ))}
      </ul>
    </Busy>
  );
}

/** Program cards (home page and the programs catalog). */
export function ProgramCardsSkeleton({ count = 6, withFilters = false }: { count?: number; withFilters?: boolean }) {
  return (
    <Busy>
      {withFilters ? (
        <div className="mb-8 grid gap-4 border border-line bg-surface p-5 lg:grid-cols-4">
          <Bone className="h-11 lg:col-span-4" />
          <Bone className="h-11" />
          <Bone className="h-11" />
          <Bone className="h-11" />
        </div>
      ) : null}
      <ul className={`${withFilters ? "" : "mt-12"} grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3`}>
        {Array.from({ length: count }, (_, i) => (
          <li key={i} className="flex flex-col gap-3 border border-line bg-white p-6">
            <div className="flex gap-2">
              <Bone className="h-6 w-28" />
              <Bone className="h-6 w-14" />
            </div>
            <Bone className="mt-2 h-6 w-5/6" />
            <Bone className="h-4 w-1/2" />
            <Bone className="h-3 w-full" />
            <Bone className="h-3 w-3/4" />
            <div className="mt-4 flex justify-between border-t border-line pt-4">
              <Bone className="h-4 w-16" />
              <Bone className="h-4 w-24" />
            </div>
          </li>
        ))}
      </ul>
    </Busy>
  );
}

/** Course list rows with filters. */
export function CourseListSkeleton({ count = 6 }: { count?: number }) {
  return (
    <Busy>
      <div className="mb-8 grid gap-4 border border-line bg-surface p-5 lg:grid-cols-4">
        <Bone className="h-11 lg:col-span-4" />
        <Bone className="h-11" />
        <Bone className="h-11" />
        <Bone className="h-11" />
      </div>
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {Array.from({ length: count }, (_, i) => (
          <li key={i} className="space-y-3 border border-line bg-white p-5">
            <Bone className="h-4 w-20" />
            <Bone className="h-5 w-3/4" />
            <Bone className="h-3 w-full" />
            <Bone className="h-3 w-1/2" />
          </li>
        ))}
      </ul>
    </Busy>
  );
}

/** Alternating image + text blocks (faculties page). */
export function FacultyBlocksSkeleton({ count = 2 }: { count?: number }) {
  return (
    <Busy>
      <Container className="py-16 sm:py-20">
        <div className="mt-12 space-y-20">
          {Array.from({ length: count }, (_, i) => (
            <div key={i} className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <Bone className={`aspect-[4/3] lg:col-span-6 ${i % 2 ? "lg:order-2" : ""}`} />
              <div className="space-y-4 lg:col-span-6">
                <Bone className="h-3 w-40" />
                <Bone className="h-9 w-4/5" />
                <Bone className="h-4 w-full" />
                <Bone className="h-4 w-5/6" />
                <div className="space-y-3 pt-4">
                  <Bone className="h-10 w-full" />
                  <Bone className="h-10 w-full" />
                </div>
                <Bone className="h-12 w-44" />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Busy>
  );
}

/** Departments grouped by faculty. */
export function DepartmentGroupsSkeleton({ groups = 2 }: { groups?: number }) {
  return (
    <Busy>
      <Container className="py-16 sm:py-20">
        <div className="mt-10 flex gap-2">
          <Bone className="h-9 w-48" />
          <Bone className="h-9 w-48" />
        </div>
        <div className="mt-14 space-y-16">
          {Array.from({ length: groups }, (_, g) => (
            <div key={g} className="grid grid-cols-1 gap-8 border-t-2 border-navy-100 pt-8 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-4">
                <Bone className="h-3 w-16" />
                <Bone className="h-8 w-4/5" />
              </div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
                {[0, 1].map((i) => (
                  <div key={i} className="space-y-3 bg-surface p-6">
                    <Bone className="h-6 w-3/5" />
                    <Bone className="h-3 w-2/5" />
                    <Bone className="h-3 w-full" />
                    <Bone className="h-3 w-4/5" />
                    <Bone className="mt-4 h-4 w-3/4" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Busy>
  );
}

/** Detail page: navy header band with title lines, then content with a side panel. */
export function DetailPageSkeleton() {
  return (
    <Busy>
      <section className="bg-navy-900">
        <Container className="grid grid-cols-1 gap-10 py-12 sm:py-16 lg:grid-cols-12 lg:items-center lg:py-20">
          <div className="space-y-5 lg:col-span-7">
            <span aria-hidden className="block h-3 w-48 animate-pulse bg-white/15" />
            <span aria-hidden className="block h-3 w-32 animate-pulse bg-orange-500/40" />
            <span aria-hidden className="block h-12 w-5/6 animate-pulse bg-white/20" />
            <span aria-hidden className="block h-12 w-3/5 animate-pulse bg-white/20" />
            <span aria-hidden className="block h-4 w-4/5 animate-pulse bg-white/10" />
            <span aria-hidden className="block h-12 w-36 animate-pulse bg-orange-500/50" />
          </div>
          <span aria-hidden className="hidden aspect-[4/3] animate-pulse bg-white/10 lg:col-span-5 lg:block" />
        </Container>
        <div aria-hidden className="h-1.5 bg-orange-500" />
      </section>
      <Container className="grid grid-cols-1 gap-12 py-14 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-8">
          <Bone className="h-8 w-56" />
          <Bone className="h-4 w-full" />
          <Bone className="h-4 w-11/12" />
          <Bone className="h-4 w-4/5" />
          <Bone className="mt-8 h-8 w-64" />
          <Bone className="h-4 w-full" />
          <Bone className="h-4 w-3/4" />
        </div>
        <div className="space-y-3 border-t-4 border-orange-500 bg-surface p-6 lg:col-span-4">
          {Array.from({ length: 5 }, (_, i) => (
            <div key={i} className="flex justify-between gap-4">
              <Bone className="h-4 w-20" />
              <Bone className="h-4 w-28" />
            </div>
          ))}
        </div>
      </Container>
    </Busy>
  );
}

/** Online application form (step bar + card with fields). */
export function ApplicationFormSkeleton() {
  return (
    <Busy>
      <div className="mb-8 grid grid-cols-7 gap-1.5">
        {Array.from({ length: 7 }, (_, i) => (
          <Bone key={i} className={`h-1.5 ${i === 0 ? "bg-orange-300" : ""}`} />
        ))}
      </div>
      <div className="border border-line bg-white p-6 shadow-sm sm:p-8">
        <Bone className="h-3 w-24" />
        <Bone className="mt-3 h-8 w-48" />
        <Bone className="mt-3 h-4 w-72" />
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i} className="space-y-2">
              <Bone className="h-3 w-24" />
              <Bone className="h-12 w-full" />
            </div>
          ))}
        </div>
        <div className="mt-8 flex justify-end border-t border-line pt-6">
          <Bone className="h-12 w-36" />
        </div>
      </div>
    </Busy>
  );
}
