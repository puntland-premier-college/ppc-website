/**
 * Online admission application: shared shape and validation (client form + API route).
 * The PPC platform validates everything again in submit_online_application().
 */

export const APPLICATION_STEPS = ["program", "personal", "contact", "family", "education", "documents", "review"] as const;
export type ApplicationStep = (typeof APPLICATION_STEPS)[number];

export const DOCUMENT_TYPES = ["photo", "national_id", "certificate", "transcript", "transfer_documents"] as const;
export type DocumentType = (typeof DOCUMENT_TYPES)[number];
export const REQUIRED_DOCUMENTS: readonly DocumentType[] = ["photo", "national_id", "certificate", "transcript"];

/** Documents the applicant must upload (transfer students also need their transfer documents). */
export function requiredDocuments(admissionType: "new" | "transfer"): DocumentType[] {
  return admissionType === "transfer" ? [...REQUIRED_DOCUMENTS, "transfer_documents"] : [...REQUIRED_DOCUMENTS];
}
export const ALLOWED_FILE_TYPES = ["application/pdf", "image/jpeg", "image/png", "image/webp"] as const;
export const MAX_FILE_BYTES = 10 * 1024 * 1024;

export const RELATIONSHIPS = ["Parent", "Guardian", "Spouse", "Sibling", "Relative", "Friend", "Other"] as const;
export const EDUCATION_LEVELS = ["Secondary School", "Diploma", "Bachelor Degree", "Other"] as const;

export interface ApplicationInput {
  program_id: string;
  admission_type: "new" | "transfer";
  first_name: string;
  middle_name: string;
  last_name: string;
  gender: "" | "male" | "female";
  date_of_birth: string;
  place_of_birth: string;
  nationality: string;
  national_id: string;
  marital_status: string;
  phone: string;
  whatsapp_phone: string;
  email: string;
  country: string;
  state_region: string;
  city: string;
  residential_address: string;
  self_responsible: boolean;
  guardian_full_name: string;
  guardian_relationship: string;
  guardian_phone: string;
  guardian_alt_phone: string;
  guardian_email: string;
  guardian_occupation: string;
  emergency_full_name: string;
  emergency_relationship: string;
  emergency_phone: string;
  emergency_alt_phone: string;
  highest_education_level: string;
  previous_school: string;
  previous_school_country: string;
  previous_school_city: string;
  qualification_obtained: string;
  graduation_year: string;
  transfer_previous_institution: string;
  transfer_previous_program: string;
  transfer_previous_student_id: string;
  transfer_notes: string;
}

export type FieldKey = keyof ApplicationInput;
export type ErrorCode = "required" | "invalid" | "age" | "email" | "phone" | "year";
export type ApplicationErrors = Partial<Record<FieldKey, ErrorCode>>;

export function emptyApplication(): ApplicationInput {
  return {
    program_id: "",
    admission_type: "new",
    first_name: "",
    middle_name: "",
    last_name: "",
    gender: "",
    date_of_birth: "",
    place_of_birth: "",
    nationality: "Somali",
    national_id: "",
    marital_status: "",
    phone: "",
    whatsapp_phone: "",
    email: "",
    country: "Somalia",
    state_region: "",
    city: "",
    residential_address: "",
    self_responsible: false,
    guardian_full_name: "",
    guardian_relationship: "",
    guardian_phone: "",
    guardian_alt_phone: "",
    guardian_email: "",
    guardian_occupation: "",
    emergency_full_name: "",
    emergency_relationship: "",
    emergency_phone: "",
    emergency_alt_phone: "",
    highest_education_level: "",
    previous_school: "",
    previous_school_country: "",
    previous_school_city: "",
    qualification_obtained: "",
    graduation_year: "",
    transfer_previous_institution: "",
    transfer_previous_program: "",
    transfer_previous_student_id: "",
    transfer_notes: "",
  };
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+0-9][0-9 ()-]{6,24}$/;
const filled = (v: string, min = 2) => v.trim().length >= min;

function ageOn(dob: string, today = new Date()): number | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dob);
  if (!m) return null;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  let age = today.getFullYear() - y;
  if (today.getMonth() + 1 < mo || (today.getMonth() + 1 === mo && today.getDate() < d)) age -= 1;
  return age;
}

/** Errors for one step (or every step when `step` is "review"). */
export function validateStep(step: ApplicationStep, a: ApplicationInput): ApplicationErrors {
  const e: ApplicationErrors = {};
  const need = (k: FieldKey, ok: boolean, code: ErrorCode = "required") => {
    if (!ok && !e[k]) e[k] = code;
  };

  if (step === "program" || step === "review") {
    need("program_id", !!a.program_id);
    if (a.admission_type === "transfer") {
      need("transfer_previous_institution", filled(a.transfer_previous_institution));
      need("transfer_previous_program", filled(a.transfer_previous_program));
    }
  }
  if (step === "personal" || step === "review") {
    need("first_name", filled(a.first_name));
    need("last_name", filled(a.last_name));
    need("gender", a.gender === "male" || a.gender === "female");
    const age = ageOn(a.date_of_birth);
    if (age === null) need("date_of_birth", false);
    else need("date_of_birth", age >= 14 && age <= 100, "age");
    need("nationality", filled(a.nationality));
  }
  if (step === "contact" || step === "review") {
    if (!a.phone.trim()) need("phone", false);
    else need("phone", PHONE.test(a.phone.trim()), "phone");
    if (a.whatsapp_phone.trim()) need("whatsapp_phone", PHONE.test(a.whatsapp_phone.trim()), "phone");
    if (!a.email.trim()) need("email", false);
    else need("email", EMAIL.test(a.email.trim()) && a.email.length <= 200, "email");
    need("state_region", filled(a.state_region));
    need("city", filled(a.city));
  }
  if (step === "family" || step === "review") {
    if (!a.self_responsible) {
      need("guardian_full_name", filled(a.guardian_full_name));
      need("guardian_relationship", filled(a.guardian_relationship));
      if (!a.guardian_phone.trim()) need("guardian_phone", false);
      else need("guardian_phone", PHONE.test(a.guardian_phone.trim()), "phone");
      if (a.guardian_email.trim()) need("guardian_email", EMAIL.test(a.guardian_email.trim()), "email");
    }
    need("emergency_full_name", filled(a.emergency_full_name));
    need("emergency_relationship", filled(a.emergency_relationship));
    if (!a.emergency_phone.trim()) need("emergency_phone", false);
    else need("emergency_phone", PHONE.test(a.emergency_phone.trim()), "phone");
  }
  if (step === "education" || step === "review") {
    need("highest_education_level", filled(a.highest_education_level));
    need("previous_school", filled(a.previous_school));
    need("qualification_obtained", filled(a.qualification_obtained));
    const y = Number(a.graduation_year);
    if (!a.graduation_year) need("graduation_year", false);
    else need("graduation_year", Number.isInteger(y) && y >= 1950 && y <= new Date().getFullYear(), "year");
  }
  return e;
}

export function validateAll(a: ApplicationInput): ApplicationErrors {
  return validateStep("review", a);
}

export type FileProblem = "type" | "size";
export function checkFile(file: { type: string; size: number }): FileProblem | null {
  if (!(ALLOWED_FILE_TYPES as readonly string[]).includes(file.type)) return "type";
  if (file.size <= 0 || file.size > MAX_FILE_BYTES) return "size";
  return null;
}

/** Keep only the fields the platform accepts, as strings/booleans. */
export function sanitizeApplication(raw: unknown): ApplicationInput {
  const base = emptyApplication();
  const src = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const out = { ...base } as Record<string, unknown>;
  for (const key of Object.keys(base) as FieldKey[]) {
    const v = src[key];
    if (key === "self_responsible") out[key] = v === true || v === "true";
    else if (typeof v === "string") out[key] = v.slice(0, key === "transfer_notes" ? 1000 : 200);
  }
  if (out.admission_type !== "transfer") out.admission_type = "new";
  return out as unknown as ApplicationInput;
}

/** Storage-safe file name. */
export function safeFileName(name: string): string {
  const base = name.split(/[/\\]/).pop() || "document";
  return base.replace(/[^\w.\-]+/g, "_").replace(/_+/g, "_").slice(-100) || "document";
}
