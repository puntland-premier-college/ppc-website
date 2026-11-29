/** Shared validation for the contact form (used by the client form and the API route). */
export const contactTopics = ["admissions", "academics", "student", "general"] as const;
export type ContactTopic = (typeof contactTopics)[number];

export interface ContactInput {
  name: string;
  email: string;
  phone?: string;
  topic: ContactTopic;
  message: string;
  /** Honeypot field: must stay empty. */
  website?: string;
}

export type ContactErrors = Partial<Record<"name" | "email" | "message", true>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(input: Partial<ContactInput>): ContactErrors {
  const errors: ContactErrors = {};
  if (!input.name || input.name.trim().length < 2 || input.name.length > 120) errors.name = true;
  if (!input.email || !EMAIL.test(input.email.trim()) || input.email.length > 200) errors.email = true;
  if (!input.message || input.message.trim().length < 10 || input.message.length > 5000) errors.message = true;
  return errors;
}
