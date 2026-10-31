import { Router, type Request, type Response } from 'express';
import type { Role } from '@prisma/client';
import type { ZodTypeAny } from 'zod';
import { prisma } from '../config/prisma.js';
import { requireRole } from '../middleware/auth.js';
import { validateBody } from '../middleware/validate.js';
import { notFound } from './http-error.js';
import { getPagination, paginated, queryString } from './pagination.js';
import { slugify } from './slugify.js';

type Delegate = {
  findMany(args: unknown): Promise<unknown[]>;
  findUnique(args: unknown): Promise<unknown>;
  findFirst(args: unknown): Promise<unknown>;
  count(args: unknown): Promise<number>;
  create(args: unknown): Promise<unknown>;
  update(args: unknown): Promise<unknown>;
  delete(args: unknown): Promise<unknown>;
};

interface CrudOptions {
  model: 'job' | 'service' | 'project' | 'blogPost' | 'testimonial' | 'teamMember';
  schema: ZodTypeAny;
  roles: Role[];
  searchFields: string[];
  /** Field used to derive a unique slug when the model has one. */
  slugFrom?: string;
  orderBy?: Record<string, 'asc' | 'desc'>[];
  /** Allows extra list filters from the query string, e.g. ?isPublished=true */
  booleanFilters?: string[];
  /** Hook to adjust data before writes (e.g. compute read time). */
  beforeSave?: (data: Record<string, unknown>) => Record<string, unknown>;
}

/** Builds a paginated, searchable admin CRUD router for a content model. */
export function crudRouter(opts: CrudOptions) {
  const router = Router();
  const db = (prisma as unknown as Record<string, Delegate>)[opts.model]!;
  router.use(requireRole(...opts.roles));

  async function uniqueSlug(base: string, excludeId?: string) {
    const root = slugify(base) || 'item';
    let candidate = root;
    for (let i = 2; ; i++) {
      const clash = await db.findFirst({
        where: { slug: candidate, ...(excludeId ? { NOT: { id: excludeId } } : {}) },
        select: { id: true },
      });
      if (!clash) return candidate;
      candidate = `${root}-${i}`;
    }
  }

  async function prepare(body: Record<string, unknown>, excludeId?: string) {
    let data = { ...body };
    if (opts.slugFrom) data.slug = await uniqueSlug(String(data.slug || data[opts.slugFrom]), excludeId);
    if (opts.beforeSave) data = opts.beforeSave(data);
    return data;
  }

  router.get('/', async (req: Request, res: Response) => {
    const { page, pageSize, skip, take } = getPagination(req);
    const search = queryString(req.query.search);
    const where: Record<string, unknown> = {};
    if (search) {
      where.OR = opts.searchFields.map((f) => ({ [f]: { contains: search, mode: 'insensitive' } }));
    }
    for (const f of opts.booleanFilters ?? []) {
      const v = queryString(req.query[f]);
      if (v === 'true' || v === 'false') where[f] = v === 'true';
    }
    const [items, total] = await Promise.all([
      db.findMany({ where, skip, take, orderBy: opts.orderBy ?? [{ createdAt: 'desc' }] }),
      db.count({ where }),
    ]);
    res.json(paginated(items, total, page, pageSize));
  });

  router.get('/:id', async (req, res) => {
    const item = await db.findUnique({ where: { id: req.params.id } });
    if (!item) throw notFound();
    res.json(item);
  });

  router.post('/', validateBody(opts.schema), async (req, res) => {
    const item = await db.create({ data: await prepare(req.body) });
    res.status(201).json(item);
  });

  router.put('/:id', validateBody(opts.schema), async (req, res) => {
    const id = req.params.id as string;
    const item = await db.update({ where: { id }, data: await prepare(req.body, id) });
    res.json(item);
  });

  router.delete('/:id', async (req, res) => {
    await db.delete({ where: { id: req.params.id } });
    res.status(204).end();
  });

  return router;
}
