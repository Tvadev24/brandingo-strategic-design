/**
 * Creates (or resets the password of) a super admin.
 * Usage: npm run admin:create -- --email you@company.com --name "Your Name" --password "S3cure-password"
 * Falls back to SEED_ADMIN_* variables from .env.
 */
import bcrypt from 'bcryptjs';
import { prisma } from '../config/prisma.js';

const arg = (name: string) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 ? process.argv[i + 1] : undefined;
};

const email = (arg('email') ?? process.env.SEED_ADMIN_EMAIL ?? '').trim().toLowerCase();
const name = arg('name') ?? process.env.SEED_ADMIN_NAME ?? 'Administrator';
const password = arg('password') ?? process.env.SEED_ADMIN_PASSWORD ?? '';

if (!email || password.length < 10) {
  console.error('Provide --email and a --password of at least 10 characters (or SEED_ADMIN_* in .env).');
  process.exit(1);
}

const passwordHash = await bcrypt.hash(password, 12);
const user = await prisma.adminUser.upsert({
  where: { email },
  create: { email, name, passwordHash, role: 'SUPER_ADMIN' },
  update: { passwordHash, isActive: true },
});
console.info(`Super admin ready: ${user.email}`);
await prisma.$disconnect();
