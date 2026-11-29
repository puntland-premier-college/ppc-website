import Image from "next/image";
import Link from "next/link";
import type { CourseView } from "@/lib/views";

interface Props {
  course: CourseView;
  labels: { code: string; creditHours: string; partOf: string };
}

/** Course card with a typographic thumbnail (department photo + course code). */
export function CourseCard({ course, labels }: Props) {
  return (
    <article className="flex h-full flex-col border border-line bg-white">
      <div className="relative aspect-[16/9] overflow-hidden bg-navy-900">
        <Image src={course.image} alt="" fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-cover opacity-35 mix-blend-luminosity" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-950/80 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
          <p className="font-serif text-3xl font-semibold tracking-tight text-white">
            <span className="sr-only">{labels.code}: </span>
            {course.code}
          </p>
          <p className="bg-orange-500 px-2 py-1 text-xs font-semibold text-navy-950">{course.yearLabel}</p>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg leading-snug font-semibold text-navy-900">{course.title}</h3>
        <p className="mt-1 text-sm text-orange-700">{course.departmentName}</p>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{course.description}</p>
        <dl className="mt-auto space-y-2 border-t border-line pt-4 text-sm">
          {course.creditLabel ? (
            <div className="flex gap-2">
              <dt className="sr-only">{labels.creditHours}</dt>
              <dd className="font-medium text-ink">{course.creditLabel}</dd>
            </div>
          ) : null}
          {course.programs.length > 0 ? (
            <div>
              <dt className="text-xs font-semibold tracking-wide text-muted uppercase">{labels.partOf}</dt>
              <dd className="mt-1 flex flex-col gap-1">
                {course.programs.map((p) => (
                  <Link key={p.slug} href={p.href} className="text-navy-700 underline-offset-4 hover:text-orange-700 hover:underline">
                    {p.name}
                  </Link>
                ))}
              </dd>
            </div>
          ) : null}
        </dl>
      </div>
    </article>
  );
}
