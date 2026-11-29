"use client";

import { Search, X } from "lucide-react";
import type { ReactNode } from "react";

export function SearchField({ id, label, placeholder, value, onChange }: { id: string; label: string; placeholder: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="relative">
      <label htmlFor={id} className="sr-only">{label}</label>
      <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-muted" />
      <input
        id={id}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        className="field !py-3.5 !pl-11 text-base"
      />
    </div>
  );
}

export function SelectField({ id, label, value, onChange, children }: { id: string; label: string; value: string; onChange: (v: string) => void; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-semibold tracking-[0.12em] text-muted uppercase">{label}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className="field appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 fill=%22none%22 stroke=%22%234f5f73%22 stroke-width=%222%22 viewBox=%220 0 24 24%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:16px] bg-[right_0.8rem_center] bg-no-repeat pr-10">
        {children}
      </select>
    </div>
  );
}

export function ResultsBar({ text, canClear, clearLabel, onClear }: { text: string; canClear: boolean; clearLabel: string; onClear: () => void }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
      <p aria-live="polite" className="text-sm font-medium text-muted">{text}</p>
      {canClear ? (
        <button type="button" onClick={onClear} className="inline-flex items-center gap-1 text-sm font-semibold text-navy-900 hover:text-orange-700">
          <X aria-hidden className="size-4" />
          {clearLabel}
        </button>
      ) : null}
    </div>
  );
}

export function EmptyState({ title, text, clearLabel, onClear }: { title: string; text: string; clearLabel: string; onClear: () => void }) {
  return (
    <div className="border border-dashed border-navy-200 px-6 py-16 text-center">
      <Search aria-hidden className="mx-auto size-8 text-navy-200" />
      <p className="mt-4 font-serif text-2xl font-semibold text-navy-900">{title}</p>
      <p className="mt-2 text-muted">{text}</p>
      <button type="button" onClick={onClear} className="mt-6 inline-flex items-center rounded-[2px] border border-navy-900 px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-navy-900 hover:text-white">
        {clearLabel}
      </button>
    </div>
  );
}
