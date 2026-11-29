import Link from "next/link";
import { ArrowRight, Clock, GraduationCap } from "lucide-react";
import type { ProgramView } from "@/lib/views";

interface Props {
  program: ProgramView;
  labels: { code: string; viewProgram: string; duration: string };
  headingLevel?: "h2" | "h3";
}

/** Editorial program card: text-led, with a coloured rule indicating level. */
export function ProgramCard({ program, labels, headingLevel: H = "h3" }: Props) {
  return (
    <article className="group relative flex h-full flex-col border border-line bg-white p-6 transition-shadow duration-300 hover:shadow-[0_18px_40px_-18px_rgb(0_26_58/0.3)] sm:p-7">
      <div aria-hidden className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-orange-500 transition-transform duration-300 group-hover:scale-x-100" />
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs">
        <span className="inline-flex items-center gap-1.5 bg-navy-50 px-2 py-1 font-semibold tracking-wide text-navy-700 uppercase">
          <GraduationCap aria-hidden className="size-3.5" />
          {program.levelLabel}
        </span>
        <span className="font-mono text-muted">
          <span className="sr-only">{labels.code}: </span>
          {program.code}
        </span>
      </div>
      <H className="mt-4 text-xl leading-snug font-semibold text-navy-900">
        <Link href={program.href} className="after:absolute after:inset-0 focus-visible:outline-none">
          {program.name}
        </Link>
      </H>
      <p className="mt-1.5 text-sm font-medium text-orange-700">{program.facultyName}</p>
      <p className="mt-3 line-clamp-3 text-[0.95rem] leading-relaxed text-muted">{program.description}</p>
      <div className="mt-auto flex items-center justify-between gap-4 pt-6 text-sm">
        {program.durationLabel ? (
          <span className="inline-flex items-center gap-1.5 text-muted">
            <Clock aria-hidden className="size-4" />
            <span className="sr-only">{labels.duration}: </span>
            {program.durationLabel}
          </span>
        ) : (
          <span />
        )}
        <span aria-hidden className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-navy-900 group-hover:text-orange-700">
          {labels.viewProgram}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}
