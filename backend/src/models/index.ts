import type { Prisma } from '@prisma/client';

/**
 * Field selections for public API responses. Admin-only fields (notes, IPs, storage keys)
 * are never part of these shapes.
 */
export const publicSelect = {
  serviceCard: {
    slug: true,
    title: true,
    icon: true,
    tagline: true,
    summary: true,
    image: true,
    order: true,
  } satisfies Prisma.ServiceSelect,

  projectCard: {
    slug: true,
    title: true,
    client: true,
    industry: true,
    category: true,
    summary: true,
    technologies: true,
    coverImage: true,
    year: true,
    isFeatured: true,
  } satisfies Prisma.ProjectSelect,

  blogCard: {
    slug: true,
    title: true,
    excerpt: true,
    coverImage: true,
    category: true,
    tags: true,
    authorName: true,
    readMinutes: true,
    publishedAt: true,
  } satisfies Prisma.BlogPostSelect,

  jobCard: {
    slug: true,
    title: true,
    department: true,
    location: true,
    workMode: true,
    employmentType: true,
    experience: true,
    summary: true,
    deadline: true,
    createdAt: true,
  } satisfies Prisma.JobSelect,

  testimonial: {
    id: true,
    clientName: true,
    designation: true,
    company: true,
    feedback: true,
    avatar: true,
    rating: true,
  } satisfies Prisma.TestimonialSelect,

  team: {
    id: true,
    name: true,
    role: true,
    bio: true,
    photo: true,
    linkedinUrl: true,
  } satisfies Prisma.TeamMemberSelect,

  adminUser: {
    id: true,
    name: true,
    email: true,
    role: true,
    isActive: true,
    lastLoginAt: true,
    createdAt: true,
  } satisfies Prisma.AdminUserSelect,
};

/** Excludes résumé storage keys from admin application payloads (downloads go through a dedicated route). */
export const applicationOmit = { resumeKey: true, dedupeKey: true } satisfies Prisma.ApplicationOmit;
