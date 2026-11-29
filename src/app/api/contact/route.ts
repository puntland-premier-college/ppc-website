import { NextResponse } from "next/server";
import { contactTopics, validateContact, type ContactInput } from "@/lib/contact-schema";

/**
 * Receives contact form submissions.
 *
 * Delivery: set CONTACT_WEBHOOK_URL (server-only) to forward each message as
 * JSON to the college's mail/helpdesk service (e.g. a Supabase Edge Function,
 * Zapier/Make hook or ticketing system). Without it, messages are only logged
 * in development; in production the API answers 503 so the visitor is told
 * the form is not connected rather than shown a false "sent" message.
 */
export async function POST(request: Request) {
  let body: Partial<ContactInput>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  // Silently accept bot submissions caught by the honeypot.
  if (body.website) return NextResponse.json({ ok: true });

  const errors = validateContact(body);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, error: "validation", fields: errors }, { status: 422 });

  const message = {
    name: body.name!.trim(),
    email: body.email!.trim(),
    phone: body.phone?.trim() || null,
    topic: contactTopics.includes(body.topic as never) ? body.topic : "general",
    message: body.message!.trim(),
    receivedAt: new Date().toISOString(),
  };

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (webhook) {
    try {
      const res = await fetch(webhook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(message) });
      if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
      return NextResponse.json({ ok: true });
    } catch (error) {
      console.error("[contact] delivery failed:", error);
      return NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
    }
  }

  if (process.env.NODE_ENV !== "production") {
    console.info("[contact] (development, not delivered)", message);
    return NextResponse.json({ ok: true, delivered: false });
  }
  return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
}
