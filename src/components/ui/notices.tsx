import { FlaskConical, PenLine, Info } from "lucide-react";
import type { ReactNode } from "react";

/** Banner shown wherever sample (non-official) data is displayed. */
export function SampleNotice({ title, text, className = "" }: { title: string; text: string; className?: string }) {
  return (
    <div
      role="note"
      className={`flex gap-3 border-l-4 border-orange-500 bg-orange-50 px-4 py-3 text-sm text-navy-950 ${className}`}
    >
      <FlaskConical aria-hidden className="mt-0.5 size-4 shrink-0 text-orange-700" />
      <p>
        <strong className="font-semibold">{title}.</strong> {text}
      </p>
    </div>
  );
}

/** Generic informational note (e.g. "official requirements not yet published"). */
export function InfoNote({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div role="note" className={`flex gap-3 border border-navy-100 bg-navy-50 px-4 py-3 text-sm text-navy-950 ${className}`}>
      <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-navy-700" />
      <div>{children}</div>
    </div>
  );
}

/** Small inline badge for draft text or sample items. */
export function Tag({
  children,
  tone = "orange",
  title,
}: {
  children: ReactNode;
  tone?: "orange" | "navy" | "light";
  title?: string;
}) {
  const tones = {
    orange: "bg-orange-50 text-orange-700 ring-orange-100",
    navy: "bg-navy-50 text-navy-700 ring-navy-100",
    light: "bg-white/10 text-orange-300 ring-white/20",
  };
  return (
    <span
      title={title}
      className={`inline-flex items-center gap-1 px-2 py-0.5 text-[0.7rem] font-semibold tracking-wide uppercase ring-1 ring-inset ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

export function DraftTag({ label, title, tone = "orange" }: { label: string; title: string; tone?: "orange" | "light" }) {
  return (
    <Tag tone={tone} title={title}>
      <PenLine aria-hidden className="size-3" />
      {label}
    </Tag>
  );
}

/** Dashed placeholder used for information PPC has not yet provided. */
export function Placeholder({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`inline-block border border-dashed border-navy-200 px-2 py-0.5 text-sm text-muted italic ${className}`}>
      {children}
    </span>
  );
}
