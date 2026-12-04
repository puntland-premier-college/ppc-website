import "server-only";

import { cacheLife, cacheTag } from "next/cache";

/**
 * Online applications go into the PPC platform's Supabase project through public,
 * validated database functions (see the platform migration
 * 20261204100000_online_admission_applications.sql). Only the public anon key is used:
 * it can list programs and submit an application, never read anyone's data.
 */

export interface AdmissionProgram {
  id: string;
  code: string;
  name: string;
  type: string;
  duration: string | null;
  departmentName: string;
  facultyId: string;
  facultyName: string;
}

function config() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim().replace(/\/$/, "");
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  return url && key ? { url, key } : null;
}

export function onlineApplicationsEnabled(): boolean {
  return config() !== null;
}

export class RpcError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

/** Call a platform database function over PostgREST with the anon key. */
export async function rpc<T>(name: string, args: Record<string, unknown>): Promise<T> {
  const c = config();
  if (!c) throw new RpcError("not_configured", 503);
  const res = await fetch(`${c.url}/rest/v1/rpc/${name}`, {
    method: "POST",
    headers: { apikey: c.key, Authorization: `Bearer ${c.key}`, "Content-Type": "application/json" },
    body: JSON.stringify(args),
    cache: "no-store",
  });
  const text = await res.text();
  if (!res.ok) {
    let message = text;
    try {
      message = (JSON.parse(text) as { message?: string }).message ?? text;
    } catch {}
    throw new RpcError(message, res.status);
  }
  return (text ? JSON.parse(text) : null) as T;
}

/** Programs open for application, grouped later by faculty. Cached for a few minutes. */
export async function getAdmissionPrograms(): Promise<AdmissionProgram[] | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("admission-programs");
  if (!config()) return null;
  try {
    const rows = await rpc<Array<Record<string, string | null>>>("public_admission_programs", {});
    return rows.map((r) => ({
      id: String(r.program_id),
      code: String(r.program_code ?? ""),
      name: String(r.program_name ?? ""),
      type: String(r.program_type ?? ""),
      duration: r.duration ? String(r.duration) : null,
      departmentName: String(r.department_name ?? ""),
      facultyId: String(r.faculty_id ?? ""),
      facultyName: String(r.faculty_name ?? ""),
    }));
  } catch (error) {
    console.error("[apply] programs could not be loaded:", error);
    return null;
  }
}
