"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * Filter state mirrored into the URL query string (so filtered views can be
 * shared and survive reloads) without triggering a server navigation.
 */
export function useUrlFilters<K extends string>(keys: readonly K[]) {
  const empty = Object.fromEntries(keys.map((k) => [k, ""])) as Record<K, string>;
  const [values, setValues] = useState<Record<K, string>>(empty);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const initial = { ...empty };
    let found = false;
    for (const k of keys) {
      const v = params.get(k);
      if (v) {
        initial[k] = v;
        found = true;
      }
    }
    // Hydrate from the URL once on mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (found) setValues(initial);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const update = useCallback((next: Record<K, string>) => {
    setValues(next);
    const params = new URLSearchParams();
    for (const [k, v] of Object.entries(next) as [K, string][]) if (v) params.set(k, v);
    const qs = params.toString();
    window.history.replaceState(window.history.state, "", `${window.location.pathname}${qs ? `?${qs}` : ""}`);
  }, []);

  return [values, update] as const;
}

export function normalize(s: string) {
  return s.toLocaleLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}
