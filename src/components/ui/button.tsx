import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "outline" | "outline-light" | "link" | "link-light";
type Size = "md" | "lg";

const base =
  "group inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold tracking-[0.01em] transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-orange-500 text-navy-950 hover:bg-orange-400 rounded-[2px]",
  secondary: "bg-navy-900 text-white hover:bg-navy-700 rounded-[2px]",
  outline: "border border-navy-900 text-navy-900 hover:bg-navy-900 hover:text-white rounded-[2px]",
  "outline-light": "border border-white/60 text-white hover:bg-white hover:text-navy-950 rounded-[2px]",
  link: "text-navy-900 hover:text-orange-700 underline-offset-4 hover:underline",
  "link-light": "text-white hover:text-orange-300 underline-offset-4 hover:underline",
};

const sizes: Record<Size, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-[0.95rem]",
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md", className = "") {
  const sizing = variant === "link" || variant === "link-light" ? "text-sm" : sizes[size];
  return `${base} ${variants[variant]} ${sizing} ${className}`;
}

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  /** Show a trailing arrow icon. */
  arrow?: boolean;
  /** Open in a new tab (used for links into the external academic platform). */
  external?: boolean;
  externalLabel?: string;
  hrefLang?: string;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  arrow = false,
  external = false,
  externalLabel,
  hrefLang,
}: ButtonLinkProps) {
  const classes = buttonClasses(variant, size, className);
  const icon = external ? (
    <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
  ) : arrow ? (
    <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
  ) : null;

  if (external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {children}
        {externalLabel ? <span className="sr-only"> ({externalLabel})</span> : null}
        {icon}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} hrefLang={hrefLang}>
      {children}
      {icon}
    </Link>
  );
}
