import type { Request, Response } from 'express';
import type { Prisma } from '@prisma/client';
import bcrypt from 'bcryptjs';
import fs from 'node:fs';
import { prisma } from '../config/prisma.js';
import { applicationOmit, publicSelect } from '../models/index.js';
import { assertImageSignature } from '../middleware/upload.js';
import { getAllSettings, saveSetting } from '../services/settings.service.js';
import { deleteResume, resumePath, storeImage } from '../services/storage.service.js';
import { HttpError, badRequest, notFound } from '../utils/http-error.js';
import { getPagination, paginated, queryString } from '../utils/pagination.js';
import { SETTING_KEYS, settingSchemas, type SettingKey } from '../validators/admin.validators.js';

const csvCell = (v: unknown) => {
  let s = v instanceof Date ? v.toISOString() : String(v ?? '');
  if (/^[=+\-@]/.test(s)) s = `'${s}`; // neutralise spreadsheet formula injection
  return `"${s.replace(/"/g, '""')}"`;
};
const toCsv = (rows: Record<string, unknown>[], columns: string[]) =>
  [columns.join(','), ...rows.map((r) => columns.map((c) => csvCell(r[c])).join(','))].join('\n');

// ─── Dashboard ───────────────────────────────────────────────────────────────

export async function stats(_req: Request, res: Response) {
  const since = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
  const [
    newInquiries,
    inquiries30d,
    totalInquiries,
    newApplications,
    applications30d,
    totalApplications,
    openJobs,
    publishedProjects,
    publishedPosts,
    subscribers,
    recentInquiries,
    recentApplications,
    byStatus,
  ] = await Promise.all([
    prisma.inquiry.count({ where: { status: 'NEW' } }),
    prisma.inquiry.count({ where: { createdAt: { gte: since } } }),
    prisma.inquiry.count(),
    prisma.application.count({ where: { status: 'RECEIVED' } }),
    prisma.application.count({ where: { createdAt: { gte: since } } }),
    prisma.application.count(),
    prisma.job.count({ where: { isPublished: true, OR: [{ deadline: null }, { deadline: { gte: new Date() } }] } }),
    prisma.project.count({ where: { isPublished: true } }),
    prisma.blogPost.count({ where: { isPublished: true } }),
    prisma.subscriber.count({ where: { isActive: true } }),
    prisma.inquiry.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      select: { id: true, fullName: true, email: true, serviceInterest: true, status: true, type: true, createdAt: true },
    }),
    prisma.application.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      select: { id: true, fullName: true, positionTitle: true, status: true, createdAt: true },
    }),
    prisma.application.groupBy({ by: ['status'], _count: { _all: true } }),
  ]);

  // Daily inquiry + application counts for the last 30 days
  const [inqDaily, appDaily] = await Promise.all([
    prisma.inquiry.findMany({ where: { createdAt: { gte: since } }, select: { createdAt: true } }),
    prisma.application.findMany({ where: { createdAt: { gte: since } }, select: { createdAt: true } }),
  ]);
  const days: { date: string; inquiries: number; applications: number }[] = [];
  for (let i = 29; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000).toISOString().slice(0, 10);
    days.push({ date: d, inquiries: 0, applications: 0 });
  }
  const index = new Map(days.map((d, i) => [d.date, i]));
  for (const r of inqDaily) {
    const i = index.get(r.createdAt.toISOString().slice(0, 10));
    if (i !== undefined) days[i]!.inquiries++;
  }
  for (const r of appDaily) {
    const i = index.get(r.createdAt.toISOString().slice(0, 10));
    if (i !== undefined) days[i]!.applications++;
  }

  res.json({
    inquiries: { new: newInquiries, last30d: inquiries30d, total: totalInquiries },
    applications: { new: newApplications, last30d: applications30d, total: totalApplications },
    openJobs,
    publishedProjects,
    publishedPosts,
    subscribers,
    recentInquiries,
    recentApplications,
    applicationsByStatus: byStatus.map((s) => ({ status: s.status, count: s._count._all })),
    daily: days,
  });
}

// ─── Inquiries ───────────────────────────────────────────────────────────────

function inquiryWhere(req: Request): Prisma.InquiryWhereInput {
  const where: Prisma.InquiryWhereInput = {};
  const search = queryString(req.query.search);
  const status = queryString(req.query.status);
  const type = queryString(req.query.type);
  if (status) where.status = status as Prisma.InquiryWhereInput['status'];
  if (type) where.type = type;
  if (search) {
    where.OR = ['fullName', 'email', 'companyName', 'serviceInterest', 'message'].map((f) => ({
      [f]: { contains: search, mode: 'insensitive' },
    }));
  }
  return where;
}

export async function listInquiries(req: Request, res: Response) {
  const { page, pageSize, skip, take } = getPagination(req);
  const where = inquiryWhere(req);
  const [items, total] = await Promise.all([
    prisma.inquiry.findMany({ where, skip, take, orderBy: { createdAt: 'desc' }, omit: { userAgent: true } }),
    prisma.inquiry.count({ where }),
  ]);
  res.json(paginated(items, total, page, pageSize));
}

export async function getInquiry(req: Request, res: Response) {
  const item = await prisma.inquiry.findUnique({ where: { id: String(req.params.id) } });
  if (!item) throw notFound('Inquiry');
  res.json(item);
}

export async function updateInquiry(req: Request, res: Response) {
  res.json(await prisma.inquiry.update({ where: { id: String(req.params.id) }, data: req.body }));
}

export async function deleteInquiry(req: Request, res: Response) {
  await prisma.inquiry.delete({ where: { id: String(req.params.id) } });
  res.status(204).end();
}

export async function exportInquiries(req: Request, res: Response) {
  const rows = await prisma.inquiry.findMany({ where: inquiryWhere(req), orderBy: { createdAt: 'desc' } });
  const cols = ['createdAt', 'type', 'status', 'fullName', 'email', 'phone', 'companyName', 'serviceInterest', 'budget', 'message'];
  res.attachment(`inquiries-${new Date().toISOString().slice(0, 10)}.csv`).type('text/csv').send(toCsv(rows, cols));
}

// ─── Applications ────────────────────────────────────────────────────────────

export async function listApplications(req: Request, res: Response) {
  const { page, pageSize, skip, take } = getPagination(req);
  const where: Prisma.ApplicationWhereInput = {};
  const search = queryString(req.query.search);
  const status = queryString(req.query.status);
  const jobId = queryString(req.query.jobId);
  if (status) where.status = status as Prisma.ApplicationWhereInput['status'];
  if (jobId) where.jobId = jobId === 'general' ? null : jobId;
  if (search) {
    where.OR = ['fullName', 'email', 'positionTitle', 'currentLocation'].map((f) => ({
      [f]: { contains: search, mode: 'insensitive' },
    }));
  }
  const [items, total] = await Promise.all([
    prisma.application.findMany({ where, skip, take, orderBy: { createdAt: 'desc' }, omit: applicationOmit }),
    prisma.application.count({ where }),
  ]);
  res.json(paginated(items, total, page, pageSize));
}

export async function getApplication(req: Request, res: Response) {
  const item = await prisma.application.findUnique({
    where: { id: String(req.params.id) },
    omit: applicationOmit,
    include: { job: { select: { id: true, title: true, slug: true } } },
  });
  if (!item) throw notFound('Application');
  res.json(item);
}

export async function updateApplication(req: Request, res: Response) {
  res.json(
    await prisma.application.update({ where: { id: String(req.params.id) }, data: req.body, omit: applicationOmit }),
  );
}

export async function deleteApplication(req: Request, res: Response) {
  const app = await prisma.application.delete({ where: { id: String(req.params.id) } });
  await deleteResume(app.resumeKey);
  res.status(204).end();
}

/** Streams a résumé to an authenticated admin; ?inline=1 opens PDFs in the browser. */
export async function downloadResume(req: Request, res: Response) {
  const app = await prisma.application.findUnique({
    where: { id: String(req.params.id) },
    select: { resumeKey: true, resumeFileName: true, resumeMimeType: true },
  });
  if (!app) throw notFound('Application');
  const file = resumePath(app.resumeKey);
  if (!fs.existsSync(file)) throw notFound('Résumé file');

  const inline = req.query.inline === '1' && app.resumeMimeType === 'application/pdf';
  const safeName = app.resumeFileName.replace(/[^\w.\- ]/g, '_');
  res.setHeader('Content-Type', app.resumeMimeType);
  res.setHeader('Content-Disposition', `${inline ? 'inline' : 'attachment'}; filename="${safeName}"`);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'private, no-store');
  fs.createReadStream(file).pipe(res);
}

// ─── Subscribers ─────────────────────────────────────────────────────────────

export async function listSubscribers(req: Request, res: Response) {
  const { page, pageSize, skip, take } = getPagination(req);
  const search = queryString(req.query.search);
  const where: Prisma.SubscriberWhereInput = search ? { email: { contains: search, mode: 'insensitive' } } : {};
  const [items, total] = await Promise.all([
    prisma.subscriber.findMany({ where, skip, take, orderBy: { createdAt: 'desc' } }),
    prisma.subscriber.count({ where }),
  ]);
  res.json(paginated(items, total, page, pageSize));
}

export async function deleteSubscriber(req: Request, res: Response) {
  await prisma.subscriber.delete({ where: { id: String(req.params.id) } });
  res.status(204).end();
}

export async function exportSubscribers(_req: Request, res: Response) {
  const rows = await prisma.subscriber.findMany({ where: { isActive: true }, orderBy: { createdAt: 'desc' } });
  res.attachment('subscribers.csv').type('text/csv').send(toCsv(rows, ['email', 'createdAt']));
}

// ─── Settings ────────────────────────────────────────────────────────────────

export async function getSettingsAdmin(_req: Request, res: Response) {
  res.json(await getAllSettings());
}

export async function updateSetting(req: Request, res: Response) {
  const key = String(req.params.key) as SettingKey;
  if (!SETTING_KEYS.includes(key)) throw badRequest('Unknown setting');
  const parsed = settingSchemas[key].safeParse(req.body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const i of parsed.error.issues) fieldErrors[i.path.join('.')] ??= i.message;
    throw new HttpError(422, 'Please correct the highlighted fields', { fieldErrors });
  }
  await saveSetting(key, parsed.data);
  res.json(parsed.data);
}

// ─── Uploads ─────────────────────────────────────────────────────────────────

export async function uploadImage(req: Request, res: Response) {
  if (!req.file) throw badRequest('No image uploaded');
  assertImageSignature(req.file.buffer);
  res.status(201).json(await storeImage(req.file));
}

// ─── Admin users ─────────────────────────────────────────────────────────────

export async function listUsers(_req: Request, res: Response) {
  res.json(await prisma.adminUser.findMany({ orderBy: { createdAt: 'asc' }, select: publicSelect.adminUser }));
}

export async function createUser(req: Request, res: Response) {
  const { password, ...data } = req.body;
  const user = await prisma.adminUser.create({
    data: { ...data, passwordHash: await bcrypt.hash(password, 12) },
    select: publicSelect.adminUser,
  });
  res.status(201).json(user);
}

export async function updateUser(req: Request, res: Response) {
  const id = String(req.params.id);
  const { password, ...data } = req.body;
  if (id === req.user!.id && (data.isActive === false || (data.role && data.role !== 'SUPER_ADMIN'))) {
    throw badRequest('You cannot disable or demote your own account');
  }
  const user = await prisma.adminUser.update({
    where: { id },
    data: { ...data, ...(password ? { passwordHash: await bcrypt.hash(password, 12) } : {}) },
    select: publicSelect.adminUser,
  });
  res.json(user);
}

export async function deleteUser(req: Request, res: Response) {
  const id = String(req.params.id);
  if (id === req.user!.id) throw badRequest('You cannot delete your own account');
  await prisma.adminUser.delete({ where: { id } });
  res.status(204).end();
}
