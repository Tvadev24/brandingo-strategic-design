import { z } from 'zod';
import { email, optionalText, optionalUrl, phone, text } from './common.js';

export const contactSchema = z.object({
  fullName: text(100, 'Full name').pipe(z.string().min(2, 'Enter your full name')),
  email,
  phone: z.union([phone, z.literal('')]).optional().transform((v) => v || null),
  companyName: optionalText(120),
  serviceInterest: optionalText(120),
  budget: optionalText(60),
  message: text(5000, 'Message').pipe(z.string().min(20, 'Please tell us a little more (at least 20 characters)')),
  type: z.enum(['contact', 'quote']).default('contact'),
  // Honeypot: real visitors never see or fill this field
  website: z.string().max(0, 'Spam detected').optional(),
});

export const applicationSchema = z.object({
  jobSlug: z.string().trim().max(80).optional().transform((v) => v || null),
  positionTitle: text(150, 'Position'),
  fullName: text(100, 'Full name').pipe(z.string().min(2, 'Enter your full name')),
  email,
  phone,
  experience: text(60, 'Experience'),
  currentLocation: text(120, 'Current location'),
  linkedinUrl: optionalUrl.refine((v) => !v || /linkedin\.com\//i.test(v), 'Enter a LinkedIn profile URL'),
  portfolioUrl: optionalUrl,
  coverLetter: optionalText(5000),
  website: z.string().max(0, 'Spam detected').optional(),
});

export const newsletterSchema = z.object({ email, website: z.string().max(0).optional() });

export const loginSchema = z.object({
  email,
  password: z.string().min(1, 'Password is required').max(200),
});
