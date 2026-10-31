import type { Request, Response } from 'express';
import { env } from '../config/env.js';
import { prisma } from '../config/prisma.js';
import { INDUSTRY_SLUGS } from '../config/site.js';

const STATIC_PATHS = [
  '/',
  '/about',
  '/services',
  '/industries',
  '/portfolio',
  '/careers',
  '/blog',
  '/contact',
  '/privacy-policy',
  '/terms',
];

const url = (loc: string, lastmod?: Date, priority = '0.6') =>
  `<url><loc>${env.SITE_URL}${loc}</loc>${lastmod ? `<lastmod>${lastmod.toISOString().slice(0, 10)}</lastmod>` : ''}<priority>${priority}</priority></url>`;

export async function sitemap(_req: Request, res: Response) {
  const [services, projects, posts, jobs] = await Promise.all([
    prisma.service.findMany({ where: { isPublished: true }, select: { slug: true, updatedAt: true } }),
    prisma.project.findMany({ where: { isPublished: true }, select: { slug: true, updatedAt: true } }),
    prisma.blogPost.findMany({
      where: { isPublished: true, publishedAt: { lte: new Date() } },
      select: { slug: true, updatedAt: true },
    }),
    prisma.job.findMany({
      where: { isPublished: true, OR: [{ deadline: null }, { deadline: { gte: new Date() } }] },
      select: { slug: true, updatedAt: true },
    }),
  ]);

  const entries = [
    ...STATIC_PATHS.map((p) => url(p, undefined, p === '/' ? '1.0' : '0.8')),
    ...services.map((s) => url(`/services/${s.slug}`, s.updatedAt, '0.8')),
    ...INDUSTRY_SLUGS.map((s) => url(`/industries/${s}`, undefined, '0.6')),
    ...projects.map((p) => url(`/portfolio/${p.slug}`, p.updatedAt)),
    ...posts.map((p) => url(`/blog/${p.slug}`, p.updatedAt)),
    ...jobs.map((j) => url(`/careers/jobs/${j.slug}`, j.updatedAt, '0.7')),
  ];

  res
    .type('application/xml')
    .set('Cache-Control', 'public, max-age=3600')
    .send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries.join('')}</urlset>`);
}

export function robots(_req: Request, res: Response) {
  res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api\n\nSitemap: ${env.SITE_URL}/sitemap.xml\n`);
}
