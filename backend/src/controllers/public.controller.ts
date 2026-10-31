import type { Request, Response } from 'express';
import type { Prisma } from '@prisma/client';
import { prisma } from '../config/prisma.js';
import { publicSelect } from '../models/index.js';
import { getAllSettings } from '../services/settings.service.js';
import { notFound } from '../utils/http-error.js';
import { getPagination, paginated, queryString } from '../utils/pagination.js';

const now = () => new Date();

export async function getSettings(_req: Request, res: Response) {
  res.json(await getAllSettings());
}

// ─── Services ────────────────────────────────────────────────────────────────

export async function listServices(_req: Request, res: Response) {
  const items = await prisma.service.findMany({
    where: { isPublished: true },
    orderBy: [{ order: 'asc' }, { title: 'asc' }],
    select: publicSelect.serviceCard,
  });
  res.json(items);
}

export async function getService(req: Request, res: Response) {
  const service = await prisma.service.findFirst({
    where: { slug: String(req.params.slug), isPublished: true },
    omit: { id: true, isPublished: true, createdAt: true },
  });
  if (!service) throw notFound('Service');
  const projects = await prisma.project.findMany({
    where: { isPublished: true, services: { has: service.slug } },
    orderBy: [{ order: 'asc' }, { createdAt: 'desc' }],
    take: 3,
    select: publicSelect.projectCard,
  });
  res.json({ ...service, projects });
}

// ─── Portfolio ───────────────────────────────────────────────────────────────

export async function listProjects(req: Request, res: Response) {
  const where: Prisma.ProjectWhereInput = { isPublished: true };
  const category = queryString(req.query.category);
  const industry = queryString(req.query.industry);
  if (category) where.category = category;
  if (industry) where.industry = industry;
  if (req.query.featured === 'true') where.isFeatured = true;

  const [items, facets] = await Promise.all([
    prisma.project.findMany({
      where,
      orderBy: [{ order: 'asc' }, { createdAt: 'desc' }],
      select: publicSelect.projectCard,
    }),
    prisma.project.findMany({
      where: { isPublished: true },
      select: { category: true, industry: true },
    }),
  ]);
  res.json({
    items,
    categories: [...new Set(facets.map((f) => f.category))].sort(),
    industries: [...new Set(facets.map((f) => f.industry))].sort(),
  });
}

export async function getProject(req: Request, res: Response) {
  const project = await prisma.project.findFirst({
    where: { slug: String(req.params.slug), isPublished: true },
    omit: { id: true, isPublished: true, order: true },
  });
  if (!project) throw notFound('Project');
  const related = await prisma.project.findMany({
    where: { isPublished: true, slug: { not: project.slug }, category: project.category },
    take: 3,
    select: publicSelect.projectCard,
  });
  res.json({ ...project, related });
}

// ─── Blog ────────────────────────────────────────────────────────────────────

export async function listPosts(req: Request, res: Response) {
  const { page, pageSize, skip, take } = getPagination(req, { pageSize: 9, max: 30 });
  const category = queryString(req.query.category);
  const search = queryString(req.query.search);
  const where: Prisma.BlogPostWhereInput = { isPublished: true, publishedAt: { lte: now() } };
  if (category) where.category = category;
  if (search) {
    where.OR = [
      { title: { contains: search, mode: 'insensitive' } },
      { excerpt: { contains: search, mode: 'insensitive' } },
      { tags: { has: search.toLowerCase() } },
    ];
  }
  const [items, total, categories] = await Promise.all([
    prisma.blogPost.findMany({ where, skip, take, orderBy: { publishedAt: 'desc' }, select: publicSelect.blogCard }),
    prisma.blogPost.count({ where }),
    prisma.blogPost.findMany({
      where: { isPublished: true, publishedAt: { lte: now() } },
      distinct: ['category'],
      select: { category: true },
    }),
  ]);
  res.json({ ...paginated(items, total, page, pageSize), categories: categories.map((c) => c.category).sort() });
}

export async function getPost(req: Request, res: Response) {
  const post = await prisma.blogPost.findFirst({
    where: { slug: String(req.params.slug), isPublished: true, publishedAt: { lte: now() } },
    omit: { id: true, isPublished: true },
  });
  if (!post) throw notFound('Article');
  const related = await prisma.blogPost.findMany({
    where: { isPublished: true, publishedAt: { lte: now() }, slug: { not: post.slug } },
    orderBy: [{ publishedAt: 'desc' }],
    take: 3,
    select: publicSelect.blogCard,
  });
  // Prefer same-category posts but fall back to the latest ones
  related.sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category));
  res.json({ ...post, related });
}

// ─── Testimonials & team ─────────────────────────────────────────────────────

export async function listTestimonials(_req: Request, res: Response) {
  res.json(
    await prisma.testimonial.findMany({
      where: { isPublished: true },
      orderBy: [{ order: 'asc' }, { createdAt: 'desc' }],
      select: publicSelect.testimonial,
    }),
  );
}

export async function listTeam(_req: Request, res: Response) {
  res.json(
    await prisma.teamMember.findMany({
      where: { isPublished: true },
      orderBy: [{ order: 'asc' }, { createdAt: 'asc' }],
      select: publicSelect.team,
    }),
  );
}

// ─── Jobs ────────────────────────────────────────────────────────────────────

const openJob = (): Prisma.JobWhereInput => ({
  isPublished: true,
  OR: [{ deadline: null }, { deadline: { gte: now() } }],
});

export async function listJobs(req: Request, res: Response) {
  const search = queryString(req.query.search);
  const department = queryString(req.query.department);
  const type = queryString(req.query.type);
  const mode = queryString(req.query.mode);
  const and: Prisma.JobWhereInput[] = [openJob()];
  if (search) {
    and.push({
      OR: [
        { title: { contains: search, mode: 'insensitive' } },
        { summary: { contains: search, mode: 'insensitive' } },
        { skills: { has: search } },
        { location: { contains: search, mode: 'insensitive' } },
      ],
    });
  }
  if (department) and.push({ department });
  if (type) and.push({ employmentType: type as Prisma.EnumEmploymentTypeFilter['equals'] });
  if (mode) and.push({ workMode: mode as Prisma.EnumWorkModeFilter['equals'] });

  const [items, departments] = await Promise.all([
    prisma.job.findMany({ where: { AND: and }, orderBy: { createdAt: 'desc' }, select: publicSelect.jobCard }),
    prisma.job.findMany({ where: openJob(), distinct: ['department'], select: { department: true } }),
  ]);
  res.json({ items, departments: departments.map((d) => d.department).sort() });
}

export async function getJob(req: Request, res: Response) {
  const job = await prisma.job.findFirst({
    where: { AND: [openJob(), { slug: String(req.params.slug) }] },
    omit: { id: true, isPublished: true },
  });
  if (!job) throw notFound('Job opening');
  res.json(job);
}
