"use client";

import { createContext, useContext, useMemo, useRef, useState, type ReactNode } from "react";
import { AlertCircle, ArrowLeft, ArrowRight, Check, CheckCircle2, FileText, Loader2, Pencil, Upload, X } from "lucide-react";

import {
  APPLICATION_STEPS,
  EDUCATION_LEVELS,
  RELATIONSHIPS,
  requiredDocuments,
  checkFile,
  emptyApplication,
  safeFileName,
  validateAll,
  validateStep,
  type ApplicationErrors,
  type ApplicationInput,
  type ApplicationStep,
  type DocumentType,
  type FieldKey,
} from "@/lib/application-schema";
import type { Dictionary } from "@/i18n/get-dictionary";

type T = Dictionary["applyForm"];

export interface ProgramOption {
  id: string;
  code: string;
  name: string;
  type: string;
  duration: string | null;
  departmentName: string;
  facultyId: string;
  facultyName: string;
}

const fmt = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k: string) => String(v[k] ?? ""));

const SUPABASE_URL = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").replace(/\/$/, "");
const ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

type Files = Partial<Record<DocumentType, File>>;
type Status =
  | { kind: "editing" }
  | { kind: "submitting"; label: string }
  | { kind: "done"; reference: string; name: string }
  | { kind: "error"; message: string };

const FormCtx = createContext<{ errors: ApplicationErrors; t: T } | null>(null);

/** Labelled field with required/optional marker, hint and error. Top-level so inputs keep focus. */
function Field({ k, label, children, wide, optional, hint }: { k?: FieldKey; label: string; children: ReactNode; wide?: boolean; optional?: boolean; hint?: string }) {
  const ctx = useContext(FormCtx)!;
  const code = k ? ctx.errors[k] : undefined;
  const message = code ? ((ctx.t.errors as Record<string, string>)[code] ?? ctx.t.errors.invalid) : null;
  return (
    <div className={wide ? "sm:col-span-2" : undefined}>
      <label htmlFor={k ? `ap-${k}` : undefined} className="mb-1.5 block text-sm font-semibold text-ink">
        {label}
        {optional ? <span className="ml-1 font-normal text-muted">({ctx.t.fields.optional})</span> : <span className="text-[#b42318]"> *</span>}
      </label>
      {children}
      {hint && !message ? <p className="mt-1.5 text-xs text-muted">{hint}</p> : null}
      {message ? (
        <p id={`ap-${k}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm text-[#b42318]">
          <AlertCircle aria-hidden className="size-4 shrink-0" />
          {message}
        </p>
      ) : null}
    </div>
  );
}

async function post(body: unknown) {
  const res = await fetch("/api/apply", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const json = await res.json().catch(() => ({}));
  return { ok: res.ok && json.ok, json } as { ok: boolean; json: Record<string, unknown> };
}

async function uploadFile(path: string, file: File) {
  const res = await fetch(`${SUPABASE_URL}/storage/v1/object/admission-documents/${path.split("/").map(encodeURIComponent).join("/")}`, {
    method: "POST",
    headers: { apikey: ANON_KEY, Authorization: `Bearer ${ANON_KEY}`, "Content-Type": file.type, "x-upsert": "false" },
    body: file,
  });
  if (!res.ok) throw new Error(`upload ${res.status}`);
}

export function ApplicationForm({ t, programs, homeHref }: { t: T; programs: ProgramOption[]; homeHref: string }) {
  const [step, setStep] = useState<ApplicationStep>("program");
  const [a, setA] = useState<ApplicationInput>(emptyApplication);
  const [faculty, setFaculty] = useState("");
  const [errors, setErrors] = useState<ApplicationErrors>({});
  const [files, setFiles] = useState<Files>({});
  const [fileErrors, setFileErrors] = useState<Partial<Record<DocumentType, string>>>({});
  const [confirmed, setConfirmed] = useState(false);
  const [confirmError, setConfirmError] = useState(false);
  const [stepError, setStepError] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: "editing" });
  const [honeypot, setHoneypot] = useState("");
  const topRef = useRef<HTMLDivElement>(null);

  const index = APPLICATION_STEPS.indexOf(step);
  const faculties = useMemo(() => {
    const m = new Map<string, string>();
    for (const p of programs) m.set(p.facultyId, p.facultyName);
    return [...m.entries()];
  }, [programs]);
  const shownPrograms = programs.filter((p) => !faculty || p.facultyId === faculty);
  const chosen = programs.find((p) => p.id === a.program_id) ?? null;
  const docTypes: DocumentType[] = ["photo", "national_id", "certificate", "transcript", ...(a.admission_type === "transfer" ? (["transfer_documents"] as const) : [])];

  const set = <K extends FieldKey>(key: K, value: ApplicationInput[K]) => {
    setA((cur) => ({ ...cur, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const scrollTop = () => topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  const documentsValid = () => {
    const errs: Partial<Record<DocumentType, string>> = {};
    for (const d of requiredDocuments(a.admission_type)) if (!files[d]) errs[d] = t.documents.missing;
    setFileErrors((cur) => ({ ...cur, ...errs }));
    return Object.keys(errs).length === 0;
  };

  const goNext = () => {
    if (step === "documents") {
      if (!documentsValid()) {
        setStepError(true);
        return;
      }
    } else if (step !== "review") {
      const errs = validateStep(step, a);
      setErrors(errs);
      if (Object.keys(errs).length) {
        setStepError(true);
        setTimeout(() => document.querySelector<HTMLElement>("[aria-invalid='true']")?.focus(), 0);
        return;
      }
    }
    setStepError(false);
    setStep(APPLICATION_STEPS[index + 1]);
    scrollTop();
  };

  const goBack = () => {
    setStepError(false);
    setStep(APPLICATION_STEPS[Math.max(0, index - 1)]);
    scrollTop();
  };

  const goTo = (s: ApplicationStep) => {
    setStep(s);
    setStepError(false);
    scrollTop();
  };

  const submit = async () => {
    const all = validateAll(a);
    if (Object.keys(all).length) {
      setErrors(all);
      const first = APPLICATION_STEPS.find((s) => s !== "review" && s !== "documents" && Object.keys(validateStep(s, a)).length);
      if (first) goTo(first);
      setStepError(true);
      return;
    }
    if (!documentsValid()) {
      goTo("documents");
      setStepError(true);
      return;
    }
    if (!confirmed) {
      setConfirmError(true);
      return;
    }

    setStatus({ kind: "submitting", label: t.actions.submitting });
    try {
      const sent = await post({ action: "submit", application: a, website: honeypot });
      if (!sent.ok) throw new Error(String(sent.json.error ?? "server"));
      if (sent.json.ignored) {
        setStatus({ kind: "done", reference: "—", name: a.first_name });
        return;
      }
      const id = String(sent.json.id);
      const token = String(sent.json.token);
      const list = docTypes.filter((d) => files[d]);
      for (let i = 0; i < list.length; i++) {
        const type = list[i];
        const file = files[type]!;
        setStatus({ kind: "submitting", label: fmt(t.actions.uploading, { n: i + 1, total: list.length }) });
        const path = `online/${id}/${token}/${type}/${crypto.randomUUID()}-${safeFileName(file.name)}`;
        try {
          await uploadFile(path, file);
        } catch {
          throw new Error("upload");
        }
        const attached = await post({ action: "attach", id, token, type, path, name: file.name, mime: file.type, size: file.size });
        if (!attached.ok) throw new Error(String(attached.json.error ?? "upload"));
      }
      const finished = await post({ action: "finish", id, token });
      if (!finished.ok) throw new Error(String(finished.json.error ?? "server"));
      setStatus({ kind: "done", reference: String(finished.json.reference), name: a.first_name });
      scrollTop();
    } catch (e) {
      const code = e instanceof Error ? e.message : "server";
      const messages = t.submitErrors as Record<string, string>;
      setStatus({ kind: "error", message: messages[code] ?? t.submitErrors.server });
    }
  };

  // ---------- field helpers ----------
  const input = (k: FieldKey, type = "text", extra: Record<string, unknown> = {}) => (
    <input
      id={`ap-${k}`}
      type={type}
      className="field"
      value={String(a[k] ?? "")}
      onChange={(e) => set(k, e.target.value as never)}
      aria-invalid={errors[k] ? true : undefined}
      aria-describedby={errors[k] ? `ap-${k}-error` : undefined}
      {...extra}
    />
  );
  const select = (k: FieldKey, options: ReadonlyArray<readonly [string, string]>) => (
    <select
      id={`ap-${k}`}
      className="field"
      value={String(a[k] ?? "")}
      onChange={(e) => set(k, e.target.value as never)}
      aria-invalid={errors[k] ? true : undefined}
      aria-describedby={errors[k] ? `ap-${k}-error` : undefined}
    >
      <option value="">{t.fields.select}</option>
      {options.map(([v, l]) => (
        <option key={v} value={v}>
          {l}
        </option>
      ))}
    </select>
  );
  const relOptions = RELATIONSHIPS.map((r) => [r, t.fields.relationships[r]] as const);

  // ---------- done ----------
  if (status.kind === "done") {
    return (
      <div ref={topRef} className="mx-auto max-w-2xl border border-line bg-white p-8 text-center shadow-sm sm:p-12">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-green-50 text-green-700">
          <CheckCircle2 aria-hidden className="size-9" />
        </span>
        <h2 className="mt-6 text-3xl font-semibold text-navy-900">{t.success.title}</h2>
        <p className="mt-3 text-lg text-muted">{fmt(t.success.text, { name: status.name })}</p>
        <div className="mx-auto mt-8 max-w-sm border-2 border-dashed border-orange-500 bg-orange-50 px-6 py-5">
          <p className="text-sm font-semibold tracking-wide text-orange-700 uppercase">{t.success.reference}</p>
          <p className="mt-2 font-mono text-3xl font-bold tracking-wider text-navy-900">{status.reference}</p>
        </div>
        <p className="mx-auto mt-4 max-w-md text-sm text-muted">{t.success.keep}</p>
        <div className="mt-10 text-left">
          <h3 className="text-lg font-semibold text-navy-900">{t.success.next}</h3>
          <ol className="mt-4 space-y-3">
            {t.success.steps.map((s, i) => (
              <li key={s} className="flex gap-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-navy-900 text-sm font-bold text-white">{i + 1}</span>
                <span className="pt-0.5 text-ink">{s}</span>
              </li>
            ))}
          </ol>
        </div>
        <a href={homeHref} className="mt-10 inline-flex items-center gap-2 bg-navy-900 px-7 py-3.5 font-semibold text-white hover:bg-navy-700">
          {t.success.home}
        </a>
      </div>
    );
  }

  const busy = status.kind === "submitting";

  // ---------- step bodies ----------
  const body: Record<ApplicationStep, ReactNode> = {
    program: (
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label={t.fields.faculty} optional>
          <select className="field" value={faculty} onChange={(e) => setFaculty(e.target.value)}>
            <option value="">{t.fields.select}</option>
            {faculties.map(([id, name]) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
        </Field>
        <Field k="program_id" label={t.fields.program}>
          {select("program_id", shownPrograms.map((p) => [p.id, `${p.name} (${p.code})`] as const))}
        </Field>
        {chosen ? (
          <div className="sm:col-span-2 border-l-4 border-orange-500 bg-surface px-4 py-3 text-sm text-ink">
            <strong className="text-navy-900">{chosen.name}</strong>
            <span className="text-muted">
              {" "}
              · {chosen.facultyName} · {chosen.departmentName}
              {chosen.duration ? ` · ${chosen.duration}` : ""}
            </span>
          </div>
        ) : null}
        <fieldset className="sm:col-span-2">
          <legend className="mb-2 text-sm font-semibold text-ink">
            {t.fields.admissionType} <span className="text-[#b42318]">*</span>
          </legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {(["new", "transfer"] as const).map((v) => (
              <label
                key={v}
                className={`flex cursor-pointer items-center gap-3 border px-4 py-3 ${a.admission_type === v ? "border-navy-900 bg-navy-50" : "border-line bg-white"}`}
              >
                <input type="radio" name="admission_type" checked={a.admission_type === v} onChange={() => set("admission_type", v)} className="size-4 accent-navy-900" />
                <span className="font-medium text-ink">{v === "new" ? t.fields.newStudent : t.fields.transferStudent}</span>
              </label>
            ))}
          </div>
        </fieldset>
        {a.admission_type === "transfer" ? (
          <>
            <Field k="transfer_previous_institution" label={t.fields.transferInstitution}>
              {input("transfer_previous_institution")}
            </Field>
            <Field k="transfer_previous_program" label={t.fields.transferProgram}>
              {input("transfer_previous_program")}
            </Field>
            <Field k="transfer_previous_student_id" label={t.fields.transferStudentId} optional>
              {input("transfer_previous_student_id")}
            </Field>
            <Field k="transfer_notes" label={t.fields.transferNotes} optional>
              {input("transfer_notes")}
            </Field>
          </>
        ) : null}
      </div>
    ),
    personal: (
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field k="first_name" label={t.fields.firstName}>{input("first_name", "text", { autoComplete: "given-name" })}</Field>
        <Field k="middle_name" label={t.fields.middleName} optional>{input("middle_name", "text", { autoComplete: "additional-name" })}</Field>
        <Field k="last_name" label={t.fields.lastName}>{input("last_name", "text", { autoComplete: "family-name" })}</Field>
        <Field k="gender" label={t.fields.gender}>{select("gender", [["male", t.fields.male], ["female", t.fields.female]])}</Field>
        <Field k="date_of_birth" label={t.fields.dateOfBirth}>{input("date_of_birth", "date", { autoComplete: "bday" })}</Field>
        <Field k="place_of_birth" label={t.fields.placeOfBirth} optional>{input("place_of_birth")}</Field>
        <Field k="nationality" label={t.fields.nationality}>{input("nationality")}</Field>
        <Field k="national_id" label={t.fields.nationalId} optional>{input("national_id")}</Field>
        <Field k="marital_status" label={t.fields.maritalStatus} optional>
          {select("marital_status", Object.entries(t.fields.marital) as Array<[string, string]>)}
        </Field>
      </div>
    ),
    contact: (
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field k="phone" label={t.fields.phone}>{input("phone", "tel", { autoComplete: "tel", placeholder: "+252 …" })}</Field>
        <Field k="whatsapp_phone" label={t.fields.whatsapp} optional hint={t.fields.whatsappHint}>{input("whatsapp_phone", "tel")}</Field>
        <Field k="email" label={t.fields.email} wide>{input("email", "email", { autoComplete: "email", placeholder: "name@example.com" })}</Field>
        <Field k="country" label={t.fields.country} optional>{input("country", "text", { autoComplete: "country-name" })}</Field>
        <Field k="state_region" label={t.fields.stateRegion}>{input("state_region", "text", { autoComplete: "address-level1" })}</Field>
        <Field k="city" label={t.fields.city}>{input("city", "text", { autoComplete: "address-level2" })}</Field>
        <Field k="residential_address" label={t.fields.address} optional>{input("residential_address", "text", { autoComplete: "street-address" })}</Field>
      </div>
    ),
    family: (
      <div className="space-y-8">
        <div>
          <h3 className="text-lg font-semibold text-navy-900">{t.fields.guardianTitle}</h3>
          <label className="mt-3 flex items-center gap-3 text-ink">
            <input type="checkbox" checked={a.self_responsible} onChange={(e) => set("self_responsible", e.target.checked)} className="size-4 accent-navy-900" />
            {t.fields.selfResponsible}
          </label>
          {!a.self_responsible ? (
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field k="guardian_full_name" label={t.fields.guardianName}>{input("guardian_full_name")}</Field>
              <Field k="guardian_relationship" label={t.fields.relationship}>{select("guardian_relationship", relOptions)}</Field>
              <Field k="guardian_phone" label={t.fields.guardianPhone}>{input("guardian_phone", "tel")}</Field>
              <Field k="guardian_alt_phone" label={t.fields.altPhone} optional>{input("guardian_alt_phone", "tel")}</Field>
              <Field k="guardian_email" label={t.fields.guardianEmail} optional>{input("guardian_email", "email")}</Field>
              <Field k="guardian_occupation" label={t.fields.occupation} optional>{input("guardian_occupation")}</Field>
            </div>
          ) : null}
        </div>
        <div>
          <h3 className="text-lg font-semibold text-navy-900">{t.fields.emergencyTitle}</h3>
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field k="emergency_full_name" label={t.fields.emergencyName}>{input("emergency_full_name")}</Field>
            <Field k="emergency_relationship" label={t.fields.relationship}>{select("emergency_relationship", relOptions)}</Field>
            <Field k="emergency_phone" label={t.fields.emergencyPhone}>{input("emergency_phone", "tel")}</Field>
            <Field k="emergency_alt_phone" label={t.fields.altPhone} optional>{input("emergency_alt_phone", "tel")}</Field>
          </div>
        </div>
      </div>
    ),
    education: (
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field k="highest_education_level" label={t.fields.educationLevel}>
          {select("highest_education_level", EDUCATION_LEVELS.map((l) => [l, t.fields.levels[l]] as const))}
        </Field>
        <Field k="previous_school" label={t.fields.school}>{input("previous_school")}</Field>
        <Field k="qualification_obtained" label={t.fields.qualification} hint={t.fields.qualificationHint}>{input("qualification_obtained")}</Field>
        <Field k="graduation_year" label={t.fields.graduationYear}>{input("graduation_year", "number", { min: 1950, max: new Date().getFullYear(), inputMode: "numeric" })}</Field>
        <Field k="previous_school_country" label={t.fields.schoolCountry} optional>{input("previous_school_country")}</Field>
        <Field k="previous_school_city" label={t.fields.schoolCity} optional>{input("previous_school_city")}</Field>
      </div>
    ),
    documents: (
      <ul className="space-y-3">
        {docTypes.map((d) => {
          const file = files[d];
          const required = requiredDocuments(a.admission_type).includes(d);
          return (
            <li key={d} className={`flex flex-col gap-3 border bg-white p-4 sm:flex-row sm:items-center ${fileErrors[d] ? "border-[#b42318]" : "border-line"}`}>
              <span className={`grid size-11 shrink-0 place-items-center ${file ? "bg-green-50 text-green-700" : "bg-navy-50 text-navy-700"}`}>
                {file ? <Check aria-hidden className="size-5" /> : <FileText aria-hidden className="size-5" />}
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-ink">
                  {t.documents[d]}{" "}
                  <span className={`ml-1 text-xs font-semibold uppercase ${required ? "text-orange-700" : "text-muted"}`}>
                    {required ? t.documents.required : t.documents.optional}
                  </span>
                </p>
                {file ? (
                  <p className="truncate text-sm text-muted">
                    {file.name} · {(file.size / (1024 * 1024)).toFixed(1)} MB
                  </p>
                ) : null}
                {fileErrors[d] ? <p className="mt-1 text-sm text-[#b42318]">{fileErrors[d]}</p> : null}
              </div>
              <div className="flex gap-2">
                <label className="inline-flex cursor-pointer items-center gap-2 border border-navy-900 px-4 py-2 text-sm font-semibold text-navy-900 hover:bg-navy-900 hover:text-white">
                  <Upload aria-hidden className="size-4" />
                  {file ? t.documents.replace : t.documents.choose}
                  <input
                    type="file"
                    accept="application/pdf,image/jpeg,image/png,image/webp"
                    className="sr-only"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      e.target.value = "";
                      if (!f) return;
                      const problem = checkFile(f);
                      if (problem) {
                        setFileErrors((cur) => ({ ...cur, [d]: problem === "type" ? t.documents.typeError : t.documents.sizeError }));
                        return;
                      }
                      setFiles((cur) => ({ ...cur, [d]: f }));
                      setFileErrors((cur) => ({ ...cur, [d]: undefined }));
                    }}
                  />
                </label>
                {file ? (
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 px-3 py-2 text-sm font-semibold text-muted hover:text-[#b42318]"
                    onClick={() => setFiles((cur) => ({ ...cur, [d]: undefined }))}
                  >
                    <X aria-hidden className="size-4" />
                    {t.documents.remove}
                  </button>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>
    ),
    review: (
      <div className="space-y-4">
        {(
          [
            ["program", [[t.fields.program, chosen ? `${chosen.name} (${chosen.code})` : "—"], [t.fields.admissionType, a.admission_type === "new" ? t.fields.newStudent : t.fields.transferStudent]]],
            ["personal", [[t.fields.firstName, [a.first_name, a.middle_name, a.last_name].filter(Boolean).join(" ")], [t.fields.gender, a.gender === "male" ? t.fields.male : a.gender === "female" ? t.fields.female : "—"], [t.fields.dateOfBirth, a.date_of_birth], [t.fields.nationality, a.nationality]]],
            ["contact", [[t.fields.phone, a.phone], [t.fields.email, a.email], [t.fields.city, [a.city, a.state_region, a.country].filter(Boolean).join(", ")]]],
            ["family", [[t.fields.guardianTitle, a.self_responsible ? t.fields.selfResponsible : `${a.guardian_full_name} · ${a.guardian_phone}`], [t.fields.emergencyTitle, `${a.emergency_full_name} · ${a.emergency_phone}`]]],
            ["education", [[t.fields.school, a.previous_school], [t.fields.qualification, `${a.qualification_obtained} (${a.graduation_year})`]]],
            ["documents", [[t.steps.documents, fmt(t.review.files, { n: Object.values(files).filter(Boolean).length })]]],
          ] as Array<[ApplicationStep, Array<[string, string]>]>
        ).map(([s, rows]) => (
          <section key={s} className="border border-line bg-white">
            <header className="flex items-center justify-between border-b border-line bg-surface px-4 py-2.5">
              <h3 className="font-semibold text-navy-900">{t.steps[s]}</h3>
              <button type="button" onClick={() => goTo(s)} className="inline-flex items-center gap-1 text-sm font-semibold text-navy-700 hover:underline">
                <Pencil aria-hidden className="size-3.5" /> {t.review.edit}
              </button>
            </header>
            <dl className="grid grid-cols-1 gap-x-6 gap-y-2 px-4 py-3 sm:grid-cols-2">
              {rows.map(([label, value]) => (
                <div key={label}>
                  <dt className="text-xs font-semibold tracking-wide text-muted uppercase">{label}</dt>
                  <dd className="text-ink">{value || "—"}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
        <label className={`flex items-start gap-3 border p-4 ${confirmError ? "border-[#b42318] bg-red-50" : "border-line bg-white"}`}>
          <input
            type="checkbox"
            checked={confirmed}
            onChange={(e) => {
              setConfirmed(e.target.checked);
              setConfirmError(false);
            }}
            className="mt-1 size-4 accent-navy-900"
          />
          <span className="text-ink">{t.review.confirm}</span>
        </label>
        {confirmError ? <p className="text-sm text-[#b42318]">{t.review.confirmError}</p> : null}
        <p className="text-sm text-muted">{t.privacy}</p>
      </div>
    ),
  };

  return (
    <FormCtx.Provider value={{ errors, t }}>
    <div ref={topRef} className="scroll-mt-24">
      {/* Progress */}
      <ol className="mb-8 grid grid-cols-7 gap-1.5" aria-label={fmt(t.stepLabel, { n: index + 1, total: APPLICATION_STEPS.length })}>
        {APPLICATION_STEPS.map((s, i) => (
          <li key={s} className="min-w-0">
            <div className={`h-1.5 ${i < index ? "bg-navy-900" : i === index ? "bg-orange-500" : "bg-line"}`} />
            <span className={`mt-2 hidden truncate text-xs font-semibold lg:block ${i === index ? "text-navy-900" : "text-muted"}`}>{t.steps[s]}</span>
          </li>
        ))}
      </ol>

      <div className="border border-line bg-white p-6 shadow-sm sm:p-8">
        <p className="text-sm font-semibold tracking-wide text-orange-700 uppercase">{fmt(t.stepLabel, { n: index + 1, total: APPLICATION_STEPS.length })}</p>
        <h2 className="mt-2 text-2xl font-semibold text-navy-900 sm:text-3xl">{t.steps[step]}</h2>
        <p className="mt-2 text-muted">{t.stepIntro[step]}</p>

        {stepError ? (
          <p role="alert" className="mt-5 flex items-start gap-2 border-l-4 border-[#b42318] bg-red-50 px-4 py-3 text-[#7a1810]">
            <AlertCircle aria-hidden className="mt-0.5 size-5 shrink-0" />
            {t.errors.fixStep}
          </p>
        ) : null}

        <div className="mt-7">{body[step]}</div>

        {/* Honeypot: hidden from people and assistive tech */}
        <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label htmlFor="ap-website">Website</label>
          <input id="ap-website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
        </div>

        {status.kind === "error" ? (
          <p role="alert" className="mt-6 flex items-start gap-2 border-l-4 border-[#b42318] bg-red-50 px-4 py-3 text-[#7a1810]">
            <AlertCircle aria-hidden className="mt-0.5 size-5 shrink-0" />
            {status.message}
          </p>
        ) : null}

        <div className="mt-8 flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          {index > 0 ? (
            <button type="button" onClick={goBack} disabled={busy} className="inline-flex items-center justify-center gap-2 px-5 py-3 font-semibold text-navy-900 hover:underline disabled:opacity-50">
              <ArrowLeft aria-hidden className="size-4" /> {t.actions.back}
            </button>
          ) : (
            <span />
          )}
          {step === "review" ? (
            <button
              type="button"
              onClick={submit}
              disabled={busy}
              className="inline-flex items-center justify-center gap-2 bg-orange-500 px-8 py-3.5 font-semibold text-navy-950 hover:bg-orange-400 disabled:opacity-60"
            >
              {busy ? <Loader2 aria-hidden className="size-5 animate-spin" /> : <Check aria-hidden className="size-5" />}
              {busy ? status.label : t.actions.submit}
            </button>
          ) : (
            <button type="button" onClick={goNext} className="inline-flex items-center justify-center gap-2 bg-navy-900 px-8 py-3.5 font-semibold text-white hover:bg-navy-700">
              {t.actions.next} <ArrowRight aria-hidden className="size-4" />
            </button>
          )}
        </div>
      </div>
    </div>
    </FormCtx.Provider>
  );
}
