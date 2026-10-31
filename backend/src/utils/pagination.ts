import type { Request } from 'express';

export function getPagination(req: Request, defaults = { pageSize: 20, max: 100 }) {
  const page = Math.max(1, Number.parseInt(String(req.query.page ?? '1'), 10) || 1);
  const requested = Number.parseInt(String(req.query.pageSize ?? defaults.pageSize), 10) || defaults.pageSize;
  const pageSize = Math.min(Math.max(1, requested), defaults.max);
  return { page, pageSize, skip: (page - 1) * pageSize, take: pageSize };
}

export function paginated<T>(items: T[], total: number, page: number, pageSize: number) {
  return { items, total, page, pageSize, totalPages: Math.max(1, Math.ceil(total / pageSize)) };
}

export const queryString = (v: unknown): string | undefined =>
  typeof v === 'string' && v.trim() !== '' ? v.trim() : undefined;
