import type { CookieOptions, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { env } from '../config/env.js';
import { prisma } from '../config/prisma.js';
import { AUTH_COOKIE, signToken } from '../middleware/auth.js';
import { HttpError } from '../utils/http-error.js';

const cookieOptions: CookieOptions = {
  httpOnly: true,
  secure: env.isProd,
  sameSite: 'strict',
  path: '/api',
  maxAge: 8 * 60 * 60 * 1000,
};

// Comparing against a throwaway hash keeps response time constant for unknown emails
const DUMMY_HASH = bcrypt.hashSync(Math.random().toString(36), 12);

export async function login(req: Request, res: Response) {
  const { email, password } = req.body as { email: string; password: string };
  const user = await prisma.adminUser.findUnique({ where: { email } });
  const valid = await bcrypt.compare(password, user?.passwordHash ?? DUMMY_HASH);
  if (!user || !valid) throw new HttpError(401, 'Invalid email or password');
  if (!user.isActive) throw new HttpError(403, 'This account has been disabled');

  await prisma.adminUser.update({ where: { id: user.id }, data: { lastLoginAt: new Date() } });
  res.cookie(AUTH_COOKIE, signToken(user.id), cookieOptions);
  res.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role } });
}

export function logout(_req: Request, res: Response) {
  res.clearCookie(AUTH_COOKIE, { ...cookieOptions, maxAge: undefined });
  res.status(204).end();
}

export function me(req: Request, res: Response) {
  res.json({ user: req.user });
}

export async function changePassword(req: Request, res: Response) {
  const { currentPassword, newPassword } = req.body as { currentPassword: string; newPassword: string };
  const user = await prisma.adminUser.findUniqueOrThrow({ where: { id: req.user!.id } });
  if (!(await bcrypt.compare(currentPassword, user.passwordHash))) {
    throw new HttpError(422, 'Current password is incorrect', { fieldErrors: { currentPassword: 'Incorrect password' } });
  }
  await prisma.adminUser.update({
    where: { id: user.id },
    data: { passwordHash: await bcrypt.hash(newPassword, 12) },
  });
  res.json({ message: 'Password updated' });
}
