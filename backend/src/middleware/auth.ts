import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import type { Role } from '@prisma/client';
import { env } from '../config/env.js';
import { prisma } from '../config/prisma.js';
import { HttpError } from '../utils/http-error.js';

export const AUTH_COOKIE = 'vx_admin';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: Role;
}

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      user?: AuthUser;
    }
  }
}

export function signToken(userId: string) {
  return jwt.sign({ sub: userId }, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN as jwt.SignOptions['expiresIn'],
    issuer: 'brandingo-api',
  });
}

function readToken(req: Request): string | undefined {
  const fromCookie = req.cookies?.[AUTH_COOKIE];
  if (fromCookie) return fromCookie;
  const header = req.headers.authorization;
  return header?.startsWith('Bearer ') ? header.slice(7) : undefined;
}

/** Verifies the JWT and loads the (still active) admin user on every request. */
export async function requireAuth(req: Request, _res: Response, next: NextFunction) {
  const token = readToken(req);
  if (!token) throw new HttpError(401, 'Authentication required');

  let payload: jwt.JwtPayload;
  try {
    payload = jwt.verify(token, env.JWT_SECRET, { issuer: 'brandingo-api' }) as jwt.JwtPayload;
  } catch {
    throw new HttpError(401, 'Session expired, please sign in again');
  }

  const user = await prisma.adminUser.findUnique({
    where: { id: String(payload.sub) },
    select: { id: true, name: true, email: true, role: true, isActive: true },
  });
  if (!user || !user.isActive) throw new HttpError(401, 'Account is disabled or no longer exists');

  req.user = { id: user.id, name: user.name, email: user.email, role: user.role };
  next();
}

/** Role-based authorization. SUPER_ADMIN always passes. */
export const requireRole =
  (...roles: Role[]) =>
  (req: Request, _res: Response, next: NextFunction) => {
    const role = req.user?.role;
    if (!role) throw new HttpError(401, 'Authentication required');
    if (role !== 'SUPER_ADMIN' && !roles.includes(role)) {
      throw new HttpError(403, 'You do not have permission to perform this action');
    }
    next();
  };

export const ROLES = {
  content: ['ADMIN', 'EDITOR'] as Role[],
  hiring: ['ADMIN', 'HR'] as Role[],
  leads: ['ADMIN'] as Role[],
};
