"use client";

import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { ExternalNavItem, NavItem } from "./nav-types";

interface Props {
  items: NavItem[];
  platform: ExternalNavItem[];
  apply: ExternalNavItem;
  labels: { open: string; close: string; nav: string; external: string };
  languageSwitcher: React.ReactNode;
}

/** Full-height slide-down menu for small screens. Traps scroll, closes on Escape and on navigation. */
/**
 * Deliberately does not read the pathname: URL data is excluded from the static
 * shell, which would force a Suspense fallback and duplicate this menu (and its id).
 * The menu closes when one of its links is followed instead.
 */
export function MobileNav({ items, platform, apply, labels, languageSwitcher }: Props) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
        className="-mr-2 flex size-11 items-center justify-center text-navy-900"
      >
        {open ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
        <span className="sr-only">{open ? labels.close : labels.open}</span>
      </button>

      <div
        id="mobile-menu"
        ref={panelRef}
        hidden={!open}
        className="fixed inset-x-0 top-[var(--header-h,4.5rem)] bottom-0 z-40 overflow-y-auto border-t border-line bg-white"
      >
        <nav
          aria-label={labels.nav}
          className="px-4 pt-4 pb-10 sm:px-6"
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) setOpen(false);
          }}
        >
          <ul className="divide-y divide-line">
            {items.map((item) => (
              <li key={item.href} className="py-1">
                {item.children ? (
                  <>
                    <p className="pt-3 pb-1 text-xs font-semibold tracking-[0.14em] text-orange-700 uppercase">{item.label}</p>
                    <ul className="pb-2">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            className="block py-2.5 pl-3 font-serif text-lg text-navy-900 aria-[current=page]:border-l-[3px] aria-[current=page]:border-orange-500"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className="block py-3 font-serif text-xl text-navy-900 aria-[current=page]:text-orange-700"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <div className="mt-6 grid grid-cols-1 gap-2">
            {platform.map((p) => (
              <a
                key={p.label}
                href={p.href}
                {...(p.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="flex items-center justify-between border border-line px-4 py-3 text-sm font-medium text-navy-900"
              >
                {p.label}
                {p.external ? (
                  <>
                    <span className="sr-only"> ({labels.external})</span>
                    <ArrowUpRight aria-hidden className="size-4" />
                  </>
                ) : null}
              </a>
            ))}
            <a
              href={apply.href}
              {...(apply.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="mt-2 bg-orange-500 px-4 py-3.5 text-center font-semibold text-navy-950"
            >
              {apply.label}
            </a>
          </div>
          <div className="mt-8 text-sm">{languageSwitcher}</div>
        </nav>
      </div>
    </div>
  );
}
