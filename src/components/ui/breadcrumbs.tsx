import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { JsonLd } from "./json-ld";

export interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items, label, tone = "light" }: { items: Crumb[]; label: string; tone?: "light" | "dark" }) {
  const color = tone === "light" ? "text-navy-100" : "text-muted";
  return (
    <>
      <nav aria-label={label}>
        <ol className={`flex flex-wrap items-center gap-1.5 text-sm ${color}`}>
          {items.map((item, i) => {
            const last = i === items.length - 1;
            return (
              <li key={`${item.label}-${i}`} className="flex items-center gap-1.5">
                {item.href && !last ? (
                  <Link href={item.href} className={tone === "light" ? "hover:text-white" : "hover:text-navy-900"}>
                    {item.label}
                  </Link>
                ) : (
                  <span aria-current={last ? "page" : undefined} className={tone === "light" ? "text-white" : "text-ink"}>
                    {item.label}
                  </span>
                )}
                {!last ? <ChevronRight aria-hidden className="size-3.5 opacity-60" /> : null}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: items.map((item, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: item.label,
            ...(item.href ? { item: `${siteConfig.url}${item.href}` } : {}),
          })),
        }}
      />
    </>
  );
}
