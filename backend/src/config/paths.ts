import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Resolve relative to the backend folder, both from src/ (tsx) and dist/src/ (compiled)
const here = path.dirname(fileURLToPath(import.meta.url));
export const BACKEND_ROOT = here.includes(`${path.sep}dist${path.sep}`)
  ? path.resolve(here, '../../..')
  : path.resolve(here, '../..');

export const UPLOADS_DIR = path.join(BACKEND_ROOT, 'uploads');
export const RESUMES_DIR = path.join(UPLOADS_DIR, 'resumes'); // private — never served statically
export const IMAGES_DIR = path.join(UPLOADS_DIR, 'images'); // public
