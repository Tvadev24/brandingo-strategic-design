import { z } from 'zod';

/** Strips control characters and angle brackets from short plain-text fields. */
const clean = (s: string) => s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();

export const text = (max: number, label = 'This field') =>
  z
    .string({ required_error: `${label} is required`, invalid_type_error: `${label} must be text` })
    .transform(clean)
    .pipe(z.string().min(1, `${label} is required`).max(max, `${label} must be at most ${max} characters`));

export const optionalText = (max: number) =>
  z
    .string()
    .transform(clean)
    .pipe(z.string().max(max, `Must be at most ${max} characters`))
    .optional()
    .nullable()
    .transform((v) => (v ? v : null));

export const email = z
  .string({ required_error: 'Email is required' })
  .trim()
  .toLowerCase()
  .email('Enter a valid email address')
  .max(160);

export const phone = z
  .string({ required_error: 'Phone number is required' })
  .trim()
  .regex(/^\+?[0-9\s()\-.]{7,20}$/, 'Enter a valid phone number');

export const httpUrl = z
  .string()
  .trim()
  .url('Enter a full URL starting with https://')
  .max(300)
  .refine((u) => /^https?:\/\//i.test(u), 'URL must start with http:// or https://');

export const optionalUrl = z
  .union([httpUrl, z.literal('')])
  .optional()
  .nullable()
  .transform((v) => (v ? v : null));

/** Image references: absolute https URLs (Cloudinary/CDN) or our own /uploads paths. */
export const imageRef = z
  .string()
  .trim()
  .max(500)
  .refine((v) => /^https:\/\//.test(v) || /^\/uploads\/images\/[\w.-]+$/.test(v), 'Use an https URL or an uploaded image');

export const slug = z
  .string()
  .trim()
  .toLowerCase()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use lowercase letters, numbers and dashes only')
  .max(80);

export const stringList = (maxItems = 30, maxLen = 300) =>
  z.array(z.string().trim().min(1).max(maxLen)).max(maxItems).default([]);

export const titledItems = z
  .array(z.object({ title: text(120, 'Title'), description: text(600, 'Description') }))
  .max(20)
  .default([]);

export const faqItems = z
  .array(z.object({ question: text(200, 'Question'), answer: text(1500, 'Answer') }))
  .max(20)
  .default([]);
