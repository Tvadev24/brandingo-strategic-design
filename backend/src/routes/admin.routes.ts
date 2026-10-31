import { Router } from 'express';
import * as admin from '../controllers/admin.controller.js';
import { ROLES, requireAuth, requireRole } from '../middleware/auth.js';
import { imageUpload } from '../middleware/upload.js';
import { validateBody } from '../middleware/validate.js';
import { crudRouter } from '../utils/crud.js';
import {
  applicationUpdateSchema,
  blogSchema,
  inquiryUpdateSchema,
  jobSchema,
  projectSchema,
  serviceSchema,
  teamSchema,
  testimonialSchema,
  userCreateSchema,
  userUpdateSchema,
} from '../validators/admin.validators.js';

export const adminRoutes = Router();
adminRoutes.use(requireAuth);

adminRoutes.get('/stats', admin.stats);

// Leads
const leads = requireRole(...ROLES.leads);
adminRoutes.get('/inquiries', leads, admin.listInquiries);
adminRoutes.get('/inquiries/export', leads, admin.exportInquiries);
adminRoutes.get('/inquiries/:id', leads, admin.getInquiry);
adminRoutes.patch('/inquiries/:id', leads, validateBody(inquiryUpdateSchema), admin.updateInquiry);
adminRoutes.delete('/inquiries/:id', leads, admin.deleteInquiry);

adminRoutes.get('/subscribers', leads, admin.listSubscribers);
adminRoutes.get('/subscribers/export', leads, admin.exportSubscribers);
adminRoutes.delete('/subscribers/:id', leads, admin.deleteSubscriber);

// Hiring
const hiring = requireRole(...ROLES.hiring);
adminRoutes.get('/applications', hiring, admin.listApplications);
adminRoutes.get('/applications/:id', hiring, admin.getApplication);
adminRoutes.get('/applications/:id/resume', hiring, admin.downloadResume);
adminRoutes.patch('/applications/:id', hiring, validateBody(applicationUpdateSchema), admin.updateApplication);
adminRoutes.delete('/applications/:id', hiring, admin.deleteApplication);

adminRoutes.use(
  '/jobs',
  crudRouter({
    model: 'job',
    schema: jobSchema,
    roles: ROLES.hiring,
    searchFields: ['title', 'department', 'location'],
    slugFrom: 'title',
    booleanFilters: ['isPublished'],
  }),
);

// Content
const wordsToMinutes = (data: Record<string, unknown>) => ({
  ...data,
  readMinutes: data.readMinutes ?? Math.max(1, Math.ceil(String(data.content ?? '').split(/\s+/).length / 200)),
  publishedAt: data.isPublished ? (data.publishedAt ?? new Date()) : data.publishedAt,
});

adminRoutes.use(
  '/services',
  crudRouter({
    model: 'service',
    schema: serviceSchema,
    roles: ROLES.content,
    searchFields: ['title', 'tagline'],
    slugFrom: 'title',
    orderBy: [{ order: 'asc' }, { title: 'asc' }],
    booleanFilters: ['isPublished'],
  }),
);
adminRoutes.use(
  '/projects',
  crudRouter({
    model: 'project',
    schema: projectSchema,
    roles: ROLES.content,
    searchFields: ['title', 'client', 'industry', 'category'],
    slugFrom: 'title',
    orderBy: [{ order: 'asc' }, { createdAt: 'desc' }],
    booleanFilters: ['isPublished', 'isFeatured'],
  }),
);
adminRoutes.use(
  '/blog',
  crudRouter({
    model: 'blogPost',
    schema: blogSchema,
    roles: ROLES.content,
    searchFields: ['title', 'excerpt', 'category'],
    slugFrom: 'title',
    booleanFilters: ['isPublished'],
    beforeSave: wordsToMinutes,
  }),
);
adminRoutes.use(
  '/testimonials',
  crudRouter({
    model: 'testimonial',
    schema: testimonialSchema,
    roles: ROLES.content,
    searchFields: ['clientName', 'company'],
    orderBy: [{ order: 'asc' }, { createdAt: 'desc' }],
    booleanFilters: ['isPublished'],
  }),
);
adminRoutes.use(
  '/team',
  crudRouter({
    model: 'teamMember',
    schema: teamSchema,
    roles: ROLES.content,
    searchFields: ['name', 'role'],
    orderBy: [{ order: 'asc' }, { createdAt: 'asc' }],
  }),
);

adminRoutes.get('/settings', requireRole(...ROLES.content), admin.getSettingsAdmin);
adminRoutes.put('/settings/:key', requireRole(...ROLES.content), admin.updateSetting);
adminRoutes.post('/uploads/image', requireRole(...ROLES.content), imageUpload.single('image'), admin.uploadImage);

// Admin users (SUPER_ADMIN only — requireRole() with no roles admits only super admins)
const superOnly = requireRole();
adminRoutes.get('/users', superOnly, admin.listUsers);
adminRoutes.post('/users', superOnly, validateBody(userCreateSchema), admin.createUser);
adminRoutes.put('/users/:id', superOnly, validateBody(userUpdateSchema), admin.updateUser);
adminRoutes.delete('/users/:id', superOnly, admin.deleteUser);
