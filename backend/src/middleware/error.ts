import type { NextFunction, Request, Response } from 'express';
import multer from 'multer';
import { Prisma } from '@prisma/client';
import { env } from '../config/env.js';
import { HttpError } from '../utils/http-error.js';

export function notFoundHandler(req: Request, res: Response) {
  res.status(404).json({ error: { message: `Route ${req.method} ${req.path} not found` } });
}

// Express recognises error handlers by their four-argument signature.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function errorHandler(err: unknown, req: Request, res: Response, _next: NextFunction) {
  if (err instanceof HttpError) {
    return res
      .status(err.status)
      .json({ error: { message: err.message, ...(err.details ? (err.details as object) : {}) } });
  }
  if (err instanceof multer.MulterError) {
    const message = err.code === 'LIMIT_FILE_SIZE' ? 'The file is too large' : 'The upload could not be processed';
    return res.status(422).json({ error: { message, fieldErrors: { [err.field ?? 'file']: message } } });
  }
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === 'P2002') {
      const target = (err.meta?.target as string[] | undefined)?.join(', ');
      return res.status(409).json({ error: { message: `A record with this ${target ?? 'value'} already exists` } });
    }
    if (err.code === 'P2025') return res.status(404).json({ error: { message: 'Record not found' } });
  }
  if (err && typeof err === 'object' && 'type' in err && (err as { type: string }).type === 'entity.parse.failed') {
    return res.status(400).json({ error: { message: 'Malformed JSON body' } });
  }

  console.error(`[${req.method} ${req.originalUrl}]`, err);
  // Never leak internals in production
  res.status(500).json({
    error: {
      message: 'Something went wrong on our side. Please try again.',
      ...(env.isProd ? {} : { debug: String(err) }),
    },
  });
}
