import { Router } from 'express';
import * as pub from '../controllers/public.controller.js';
import * as forms from '../controllers/forms.controller.js';
import { formLimiter } from '../middleware/rate-limit.js';
import { resumeUpload } from '../middleware/upload.js';
import { validateBody } from '../middleware/validate.js';
import { contactSchema, newsletterSchema } from '../validators/public.validators.js';

export const publicRoutes = Router();

publicRoutes.get('/settings', pub.getSettings);
publicRoutes.get('/services', pub.listServices);
publicRoutes.get('/services/:slug', pub.getService);
publicRoutes.get('/projects', pub.listProjects);
publicRoutes.get('/projects/:slug', pub.getProject);
publicRoutes.get('/blog', pub.listPosts);
publicRoutes.get('/blog/:slug', pub.getPost);
publicRoutes.get('/testimonials', pub.listTestimonials);
publicRoutes.get('/team', pub.listTeam);
publicRoutes.get('/jobs', pub.listJobs);
publicRoutes.get('/jobs/:slug', pub.getJob);

publicRoutes.post('/contact', formLimiter, validateBody(contactSchema), forms.submitContact);
publicRoutes.post('/applications', formLimiter, resumeUpload.single('resume'), forms.submitApplication);
publicRoutes.post('/newsletter', formLimiter, validateBody(newsletterSchema), forms.subscribe);
