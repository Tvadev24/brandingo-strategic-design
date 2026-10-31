import type { NextFunction, Request, Response } from 'express';
import type { ZodTypeAny, z } from 'zod';
import { HttpError } from '../utils/http-error.js';

/** Validates req.body against a schema and replaces it with the parsed (trimmed, coerced) value. */
export const validateBody =
  <S extends ZodTypeAny>(schema: S) =>
  (req: Request, _res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body ?? {});
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const key = issue.path.join('.') || '_';
        fieldErrors[key] ??= issue.message;
      }
      throw new HttpError(422, 'Please correct the highlighted fields', { fieldErrors });
    }
    req.body = result.data as z.infer<S>;
    next();
  };
