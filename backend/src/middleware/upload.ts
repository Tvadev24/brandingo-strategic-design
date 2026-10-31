import multer from 'multer';
import path from 'node:path';
import { env } from '../config/env.js';
import { HttpError } from '../utils/http-error.js';

const RESUME_TYPES: Record<string, string[]> = {
  '.pdf': ['application/pdf'],
  '.doc': ['application/msword'],
  '.docx': ['application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
};
const IMAGE_TYPES: Record<string, string[]> = {
  '.jpg': ['image/jpeg'],
  '.jpeg': ['image/jpeg'],
  '.png': ['image/png'],
  '.webp': ['image/webp'],
  '.avif': ['image/avif'],
};

const byExtAndMime =
  (allowed: Record<string, string[]>, label: string): multer.Options['fileFilter'] =>
  (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowed[ext]?.includes(file.mimetype)) return cb(null, true);
    cb(
      new HttpError(422, `Unsupported file type. Allowed: ${label}`, {
        fieldErrors: { [file.fieldname]: `Allowed: ${label}` },
      }),
    );
  };

export const resumeUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: env.MAX_RESUME_MB * 1024 * 1024, files: 1, fields: 20 },
  fileFilter: byExtAndMime(RESUME_TYPES, 'PDF, DOC, DOCX'),
});

export const imageUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: env.MAX_IMAGE_MB * 1024 * 1024, files: 1 },
  fileFilter: byExtAndMime(IMAGE_TYPES, 'JPG, PNG, WEBP, AVIF'),
});

/** Checks the file's magic bytes so a renamed executable can't pass as a document. */
export function assertResumeSignature(buf: Buffer, ext: string) {
  const hex = buf.subarray(0, 8).toString('hex');
  const ok =
    (ext === '.pdf' && buf.subarray(0, 5).toString() === '%PDF-') ||
    (ext === '.doc' && hex.startsWith('d0cf11e0a1b11ae1')) ||
    (ext === '.docx' && hex.startsWith('504b0304'));
  if (!ok) {
    throw new HttpError(422, 'The uploaded file appears to be damaged or is not a real document', {
      fieldErrors: { resume: 'Upload a valid PDF, DOC or DOCX file' },
    });
  }
}

export function assertImageSignature(buf: Buffer) {
  const hex = buf.subarray(0, 12).toString('hex');
  const ok =
    hex.startsWith('ffd8ff') || // jpeg
    hex.startsWith('89504e47') || // png
    (hex.startsWith('52494646') && buf.subarray(8, 12).toString() === 'WEBP') ||
    buf.subarray(4, 12).toString().startsWith('ftypavi'); // avif
  if (!ok) throw new HttpError(422, 'The uploaded file is not a valid image');
}
