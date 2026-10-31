// Vercel serverless entry: the Express API handles /api/*, /sitemap.xml and /robots.txt.
// The backend is compiled to backend/dist during the build (see vercel.json).
import { createApp } from '../backend/dist/src/app.js';

export default createApp();
