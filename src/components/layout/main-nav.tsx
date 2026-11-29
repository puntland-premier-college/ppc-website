"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { Suspense, useEffect, useId, useRef, useState } from "react";
import type { NavItem } from "./nav-types";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Desktop navigation with an accessible disclosure menu for "Academics". */
export function MainNav(props: { items: NavItem[]; label: string }) {
  return (
    <Suspense fallback={<MainNavView {...props} pathname="" />}>
      <LiveMainNav {...props} />
    </Suspense>
  );
}

function LiveMainNav(props: { items: NavItem[]; label: string }) {
  return <MainNavView {...props} pathname={usePathname() ?? ""} />;
}

function MainNavView({ items, label, pathname }: { items: NavItem[]; label: string; pathname: string }) {
  return (
    <nav aria-label={label} className="hidden lg:block">
      <ul className="flex items-center gap-1">
        {items.map((item) =>
          item.children ? (
            <li key={item.href}>
              <Dropdown item={item} pathname={pathname} />
            </li>
          ) : (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(pathname, item.href) ? "page" : undefined}
                className="relative px-3 py-2 text-[0.9rem] font-medium text-ink transition-colors hover:text-navy-700 aria-[current=page]:text-navy-900 aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-3 aria-[current=page]:after:-bottom-[1.4rem] aria-[current=page]:after:h-[3px] aria-[current=page]:after:bg-orange-500"
              >
                {item.label}
              </Link>
            </li>
          ),
        )}
      </ul>
    </nav>
  );
}

function Dropdown({ item, pathname }: { item: NavItem; pathname: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const active = item.children!.some((c) => isActive(pathname, c.href));

  // Close when the route changes, on outside click and on Escape.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        ref.current?.querySelector<HTMLButtonElement>("button")?.focus();
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={ref}
      className="relative"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((v) => !v)}
        className={`relative flex items-center gap-1 px-3 py-2 text-[0.9rem] font-medium transition-colors hover:text-navy-700 ${
          active ? "text-navy-900 after:absolute after:inset-x-3 after:-bottom-[1.4rem] after:h-[3px] after:bg-orange-500" : "text-ink"
        }`}
      >
        {item.label}
        <ChevronDown aria-hidden className={`size-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <div
        id={menuId}
        hidden={!open}
        className="absolute top-full left-1/2 z-50 mt-5 w-[34rem] -translate-x-1/2 border-t-[3px] border-orange-500 bg-white p-3 shadow-[0_24px_48px_-12px_rgb(0_26_58/0.25)]"
      >
        <ul className="grid grid-cols-2 gap-1">
          {item.children!.map((child) => (
            <li key={child.href}>
              <Link
                href={child.href}
                aria-current={isActive(pathname, child.href) ? "page" : undefined}
                className="block p-3 transition-colors hover:bg-surface aria-[current=page]:bg-navy-50"
              >
                <span className="block font-serif text-[1.05rem] font-semibold text-navy-900">{child.label}</span>
                {child.description ? <span className="mt-1 block text-sm text-muted">{child.description}</span> : null}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
