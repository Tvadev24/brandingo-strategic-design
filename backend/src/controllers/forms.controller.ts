import type { Request, Response } from 'express';
import path from 'node:path';
import { env } from '../config/env.js';
import { prisma } from '../config/prisma.js';
import { assertResumeSignature } from '../middleware/upload.js';
import { mailTemplates, sendMail } from '../services/mail.service.js';
import { notifyAddress } from '../services/settings.service.js';
import { deleteResume, storeResume } from '../services/storage.service.js';
import { HttpError } from '../utils/http-error.js';
import { applicationSchema } from '../validators/public.validators.js';

export async function submitContact(req: Request, res: Response) {
  const { website: _honeypot, ...data } = req.body;
  const inquiry = await prisma.inquiry.create({
    data: {
      ...data,
      ipAddress: req.ip,
      userAgent: req.get('user-agent')?.slice(0, 300),
    },
  });

  const to = await notifyAddress('admin', env.ADMIN_NOTIFY_EMAIL);
  await Promise.all([
    to &&
      sendMail({
        to,
        subject: `[Website] ${data.type === 'quote' ? 'Quote request' : 'New inquiry'} — ${data.fullName}`,
        html: mailTemplates.inquiryAdmin(data),
        replyTo: data.email,
      }),
    sendMail({
      to: data.email,
      subject: 'Thanks for contacting Brandingo Strategic Design',
      html: mailTemplates.inquiryConfirmation(data.fullName),
    }),
  ]);

  res.status(201).json({ id: inquiry.id, message: 'Thank you! Your message has been received.' });
}

export async function submitApplication(req: Request, res: Response) {
  const file = req.file;
  // Multipart fields arrive as strings; validate them like any JSON body
  const parsed = applicationSchema.safeParse(req.body ?? {});
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const i of parsed.error.issues) fieldErrors[i.path.join('.')] ??= i.message;
    throw new HttpError(422, 'Please correct the highlighted fields', { fieldErrors });
  }
  if (!file) {
    throw new HttpError(422, 'Please attach your résumé', { fieldErrors: { resume: 'Résumé is required' } });
  }
  const ext = path.extname(file.originalname).toLowerCase();
  assertResumeSignature(file.buffer, ext);

  const { website: _honeypot, jobSlug, ...data } = parsed.data;
  let jobId: string | null = null;
  let positionTitle = data.positionTitle;
  if (jobSlug) {
    const job = await prisma.job.findFirst({
      where: { slug: jobSlug, isPublished: true, OR: [{ deadline: null }, { deadline: { gte: new Date() } }] },
      select: { id: true, title: true },
    });
    if (!job) throw new HttpError(404, 'This position is no longer accepting applications');
    jobId = job.id;
    positionTitle = job.title;
  }

  const dedupeKey = `${data.email}::${jobId ?? 'general'}`;
  const existing = await prisma.application.findUnique({ where: { dedupeKey }, select: { id: true } });
  if (existing) {
    throw new HttpError(409, 'You have already applied for this position with this email address. Our team will be in touch.');
  }

  const resumeKey = await storeResume(file);
  try {
    await prisma.application.create({
      data: {
        ...data,
        positionTitle,
        jobId,
        dedupeKey,
        resumeKey,
        resumeFileName: path.basename(file.originalname).slice(0, 150),
        resumeMimeType: file.mimetype,
        resumeSize: file.size,
      },
    });
  } catch (err) {
    await deleteResume(resumeKey); // don't keep orphaned personal files
    throw err;
  }

  const to = await notifyAddress('hr', env.HR_NOTIFY_EMAIL);
  await Promise.all([
    to &&
      sendMail({
        to,
        subject: `[Careers] ${positionTitle} — ${data.fullName}`,
        html: mailTemplates.applicationHr({ ...data, positionTitle }),
        replyTo: data.email,
      }),
    sendMail({
      to: data.email,
      subject: `Application received — ${positionTitle}`,
      html: mailTemplates.applicationConfirmation(data.fullName, positionTitle),
    }),
  ]);

  res.status(201).json({ message: 'Your application has been submitted successfully.' });
}

export async function subscribe(req: Request, res: Response) {
  const { email } = req.body as { email: string };
  const existing = await prisma.subscriber.findUnique({ where: { email } });
  if (existing?.isActive) return res.json({ message: 'You are already subscribed. Thank you!' });
  await prisma.subscriber.upsert({ where: { email }, create: { email }, update: { isActive: true } });
  await sendMail({ to: email, subject: 'Welcome to Brandingo insights', html: mailTemplates.newsletterWelcome() });
  res.status(201).json({ message: 'Thanks for subscribing!' });
}
