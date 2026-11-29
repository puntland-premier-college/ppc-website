"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { contactTopics, validateContact, type ContactErrors, type ContactTopic } from "@/lib/contact-schema";

export interface ContactFormLabels {
  name: string;
  email: string;
  phone: string;
  topic: string;
  topics: Record<ContactTopic, string>;
  message: string;
  submit: string;
  sending: string;
  success: string;
  error: string;
  notConfigured: string;
  required: string;
  errors: { name: string; email: string; message: string };
}

type Status = "idle" | "sending" | "success" | "error" | "not_configured";

export function ContactForm({ labels }: { labels: ContactFormLabels }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactErrors>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const found = validateContact(data);
    setErrors(found);
    if (Object.keys(found).length) {
      form.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        const json = await res.json().catch(() => ({}));
        if (json.fields) setErrors(json.fields);
        setStatus(json.error === "not_configured" ? "not_configured" : "error");
      }
    } catch {
      setStatus("error");
    }
  }

  const field = (name: keyof ContactErrors) => ({
    "aria-invalid": errors[name] ? (true as const) : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });
  const err = (name: keyof ContactErrors) =>
    errors[name] ? (
      <p id={`${name}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm text-[#b42318]">
        <AlertCircle aria-hidden className="size-4" />
        {labels.errors[name]}
      </p>
    ) : null;

  return (
    <form noValidate onSubmit={onSubmit} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      <div className="sm:col-span-1">
        <label htmlFor="cf-name" className="mb-1.5 block text-sm font-medium text-ink">{labels.name} *</label>
        <input id="cf-name" name="name" autoComplete="name" required className="field" {...field("name")} />
        {err("name")}
      </div>
      <div className="sm:col-span-1">
        <label htmlFor="cf-email" className="mb-1.5 block text-sm font-medium text-ink">{labels.email} *</label>
        <input id="cf-email" name="email" type="email" autoComplete="email" required className="field" {...field("email")} />
        {err("email")}
      </div>
      <div>
        <label htmlFor="cf-phone" className="mb-1.5 block text-sm font-medium text-ink">{labels.phone}</label>
        <input id="cf-phone" name="phone" type="tel" autoComplete="tel" className="field" />
      </div>
      <div>
        <label htmlFor="cf-topic" className="mb-1.5 block text-sm font-medium text-ink">{labels.topic}</label>
        <select id="cf-topic" name="topic" defaultValue="general" className="field">
          {contactTopics.map((t) => (
            <option key={t} value={t}>{labels.topics[t]}</option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="cf-message" className="mb-1.5 block text-sm font-medium text-ink">{labels.message} *</label>
        <textarea id="cf-message" name="message" rows={6} required className="field resize-y" {...field("message")} />
        {err("message")}
      </div>
      {/* Honeypot: hidden from people and assistive tech */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="cf-website">Website</label>
        <input id="cf-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex items-center justify-center gap-2 rounded-[2px] bg-navy-900 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-navy-700 disabled:opacity-60"
        >
          {status === "sending" ? <Loader2 aria-hidden className="size-4 animate-spin" /> : null}
          {status === "sending" ? labels.sending : labels.submit}
        </button>
        <p className="text-sm text-muted">{labels.required}</p>
      </div>

      <div aria-live="polite" className="sm:col-span-2">
        {status === "success" ? (
          <p className="flex items-start gap-2 border-l-4 border-green-700 bg-green-50 px-4 py-3 text-green-900">
            <CheckCircle2 aria-hidden className="mt-0.5 size-5 shrink-0" />
            {labels.success}
          </p>
        ) : status === "error" || status === "not_configured" ? (
          <p role="alert" className="flex items-start gap-2 border-l-4 border-[#b42318] bg-red-50 px-4 py-3 text-[#7a1810]">
            <AlertCircle aria-hidden className="mt-0.5 size-5 shrink-0" />
            {status === "not_configured" ? labels.notConfigured : labels.error}
          </p>
        ) : null}
      </div>
    </form>
  );
}
