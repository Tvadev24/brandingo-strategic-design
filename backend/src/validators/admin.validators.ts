import { z } from 'zod';
import {
  email,
  faqItems,
  imageRef,
  optionalText,
  optionalUrl,
  slug,
  stringList,
  text,
  titledItems,
} from './common.js';

const optionalImage = z
  .union([imageRef, z.literal('')])
  .optional()
  .nullable()
  .transform((v) => (v ? v : null));

const optionalDate = z
  .union([z.coerce.date(), z.literal(''), z.null()])
  .optional()
  .transform((v) => (v instanceof Date && !Number.isNaN(v.getTime()) ? v : null));

const order = z.coerce.number().int().min(0).max(10000).default(0);

export const jobSchema = z.object({
  slug: slug.optional(),
  title: text(150, 'Title'),
  department: text(80, 'Department'),
  location: text(120, 'Location'),
  workMode: z.enum(['ONSITE', 'HYBRID', 'REMOTE']).default('ONSITE'),
  employmentType: z.enum(['FULL_TIME', 'PART_TIME', 'CONTRACT', 'INTERNSHIP']).default('FULL_TIME'),
  experience: text(60, 'Experience'),
  summary: text(400, 'Summary'),
  description: text(20000, 'Description'),
  responsibilities: stringList(),
  skills: stringList(),
  qualifications: stringList(),
  salaryRange: optionalText(80),
  deadline: optionalDate,
  isPublished: z.boolean().default(false),
});

export const serviceSchema = z.object({
  slug: slug.optional(),
  title: text(100, 'Title'),
  icon: text(40, 'Icon'),
  tagline: text(200, 'Tagline'),
  summary: text(400, 'Summary'),
  overview: text(20000, 'Overview'),
  image: optionalImage,
  features: titledItems,
  benefits: titledItems,
  technologies: stringList(40, 60),
  process: titledItems,
  faqs: faqItems,
  order,
  isPublished: z.boolean().default(true),
});

export const projectSchema = z.object({
  slug: slug.optional(),
  title: text(150, 'Title'),
  client: optionalText(120),
  industry: text(80, 'Industry'),
  category: text(80, 'Category'),
  summary: text(400, 'Summary'),
  description: text(20000, 'Description'),
  challenge: optionalText(5000),
  solution: optionalText(5000),
  outcome: optionalText(5000),
  technologies: stringList(40, 60),
  services: stringList(12, 80),
  coverImage: imageRef,
  gallery: z.array(imageRef).max(20).default([]),
  liveUrl: optionalUrl,
  year: z.union([z.coerce.number().int().min(1990).max(2100), z.literal(''), z.null()]).optional().transform((v) => (typeof v === 'number' ? v : null)),
  isFeatured: z.boolean().default(false),
  isPublished: z.boolean().default(false),
  order,
});

export const blogSchema = z.object({
  slug: slug.optional(),
  title: text(180, 'Title'),
  excerpt: text(400, 'Excerpt'),
  content: text(100000, 'Content'),
  coverImage: optionalImage,
  category: text(60, 'Category'),
  tags: stringList(12, 40),
  authorName: text(100, 'Author'),
  readMinutes: z.coerce.number().int().min(1).max(120).optional(),
  isPublished: z.boolean().default(false),
  publishedAt: optionalDate,
});

export const testimonialSchema = z.object({
  clientName: text(100, 'Client name'),
  designation: text(100, 'Designation'),
  company: text(120, 'Company'),
  feedback: text(1500, 'Feedback'),
  avatar: optionalImage,
  rating: z.union([z.coerce.number().int().min(1).max(5), z.literal(''), z.null()]).optional().transform((v) => (typeof v === 'number' ? v : null)),
  isPublished: z.boolean().default(false),
  order,
});

export const teamSchema = z.object({
  name: text(100, 'Name'),
  role: text(100, 'Role'),
  bio: optionalText(800),
  photo: optionalImage,
  linkedinUrl: optionalUrl,
  order,
  isPublished: z.boolean().default(true),
});

export const inquiryUpdateSchema = z.object({
  status: z.enum(['NEW', 'IN_PROGRESS', 'RESPONDED', 'CLOSED', 'SPAM']).optional(),
  notes: optionalText(5000),
});

export const applicationUpdateSchema = z.object({
  status: z.enum(['RECEIVED', 'REVIEWING', 'SHORTLISTED', 'INTERVIEW', 'OFFERED', 'HIRED', 'REJECTED']).optional(),
  notes: optionalText(5000),
});

const password = z
  .string()
  .min(10, 'Use at least 10 characters')
  .max(200)
  .regex(/[A-Za-z]/, 'Include at least one letter')
  .regex(/[0-9]/, 'Include at least one number');

export const userCreateSchema = z.object({
  name: text(100, 'Name'),
  email,
  role: z.enum(['SUPER_ADMIN', 'ADMIN', 'EDITOR', 'HR']),
  password,
  isActive: z.boolean().default(true),
});

export const userUpdateSchema = userCreateSchema.partial().extend({
  password: z.union([password, z.literal('')]).optional(),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: password,
});

// ─── Site settings ───────────────────────────────────────────────────────────

const optionalEmail = z
  .union([email, z.literal(''), z.null()])
  .optional()
  .transform((v) => v || null);

export const settingSchemas = {
  company: z.object({
    legalName: text(120, 'Company name'),
    tagline: optionalText(200),
    email: optionalEmail,
    careersEmail: optionalEmail,
    phone: optionalText(40),
    whatsapp: optionalText(40),
    address: optionalText(300),
    businessHours: optionalText(200),
    mapQuery: optionalText(300),
    mapUrl: optionalUrl,
    foundedYear: z.union([z.coerce.number().int().min(1950).max(2100), z.literal(''), z.null()]).optional().transform((v) => (typeof v === 'number' ? v : null)),
  }),
  socials: z.object({
    linkedin: optionalUrl,
    instagram: optionalUrl,
    facebook: optionalUrl,
    x: optionalUrl,
    github: optionalUrl,
    youtube: optionalUrl,
  }),
  // Verified company figures shown as animated counters. Leave empty to show capability figures only.
  highlights: z
    .array(
      z.object({
        value: z.coerce.number().min(0).max(1_000_000),
        suffix: z.string().trim().max(4).default(''),
        label: text(60, 'Label'),
      }),
    )
    .max(6),
  about: z.object({
    intro: optionalText(1200),
    story: optionalText(6000),
    mission: optionalText(800),
    vision: optionalText(800),
  }),
} as const;

export type SettingKey = keyof typeof settingSchemas;
export const SETTING_KEYS = Object.keys(settingSchemas) as SettingKey[];
