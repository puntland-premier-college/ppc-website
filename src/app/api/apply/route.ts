import { NextResponse } from "next/server";

import { RpcError, rpc } from "@/lib/admissions-api";
import {
  ALLOWED_FILE_TYPES,
  DOCUMENT_TYPES,
  MAX_FILE_BYTES,
  sanitizeApplication,
  validateAll,
} from "@/lib/application-schema";

/**
 * Online application API.
 *   { action: "submit", application, website }  → { ok, id, token, reference }
 *   { action: "attach", id, token, type, path, name, mime, size } → { ok }
 *   { action: "finish", id, token }             → { ok, reference }
 * Files are uploaded by the browser straight to the platform's storage (the request
 * size limit on serverless hosting is far below a scanned document), then recorded here.
 */

// Best-effort per-instance limit on new applications from one address.
const hits = new Map<string, number[]>();
function tooMany(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 10;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const TOKEN = /^[0-9a-f]{64}$/;

function fail(error: string, status: number, extra: Record<string, unknown> = {}) {
  return NextResponse.json({ ok: false, error, ...extra }, { status });
}

/** Platform error text → stable code for the form. */
function mapError(e: unknown) {
  if (e instanceof RpcError) {
    if (e.message === "not_configured") return fail("not_configured", 503);
    if (e.message.startsWith("rate_limited")) return fail("rate_limited", 429);
    if (e.message.startsWith("upload_closed")) return fail("expired", 410);
    if (e.message.startsWith("missing_documents:")) {
      return fail("missing_documents", 422, { documents: e.message.split(":")[1]?.split(",") ?? [] });
    }
    if (e.message.startsWith("invalid:")) return fail("invalid", 422, { field: e.message.slice(8) });
  }
  console.error("[apply] request failed:", e);
  return fail("server", 502);
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return fail("invalid_json", 400);
  }

  try {
    if (body.action === "submit") {
      // Honeypot: pretend success to bots, store nothing.
      if (typeof body.website === "string" && body.website.trim()) {
        return NextResponse.json({ ok: true, id: null, token: null, reference: null, ignored: true });
      }
      const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
      if (tooMany(ip)) return fail("rate_limited", 429);
      const application = sanitizeApplication(body.application);
      const errors = validateAll(application);
      if (Object.keys(errors).length) return fail("validation", 422, { fields: errors });
      const rows = await rpc<Array<{ application_id: string; reference: string; upload_token: string }>>(
        "submit_online_application",
        { p: application },
      );
      const row = rows[0];
      return NextResponse.json({ ok: true, id: row.application_id, token: row.upload_token, reference: row.reference });
    }

    const id = String(body.id ?? "");
    const token = String(body.token ?? "");
    if (!UUID.test(id) || !TOKEN.test(token)) return fail("invalid", 400);

    if (body.action === "attach") {
      const type = String(body.type ?? "");
      const mime = String(body.mime ?? "");
      const size = Number(body.size);
      const path = String(body.path ?? "");
      if (!(DOCUMENT_TYPES as readonly string[]).includes(type)) return fail("invalid", 400);
      if (!(ALLOWED_FILE_TYPES as readonly string[]).includes(mime)) return fail("invalid", 400);
      if (!Number.isInteger(size) || size <= 0 || size > MAX_FILE_BYTES) return fail("invalid", 400);
      if (!path.startsWith(`online/${id}/${token}/${type}/`)) return fail("invalid", 400);
      await rpc("attach_online_application_document", {
        p_id: id,
        p_token: token,
        p_document_type: type,
        p_storage_path: path,
        p_file_name: String(body.name ?? "document").slice(0, 160),
        p_mime_type: mime,
        p_byte_size: size,
      });
      return NextResponse.json({ ok: true });
    }

    if (body.action === "finish") {
      const reference = await rpc<string>("finish_online_application", { p_id: id, p_token: token });
      return NextResponse.json({ ok: true, reference });
    }

    return fail("invalid", 400);
  } catch (e) {
    return mapError(e);
  }
}
