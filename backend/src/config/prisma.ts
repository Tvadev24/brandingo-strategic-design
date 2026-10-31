import { PrismaClient } from '@prisma/client';
import { env } from './env.js';

/**
 * Connection poolers in transaction mode (Neon's "-pooler" host, PgBouncer) don't support
 * prepared statements; Prisma needs `pgbouncer=true` to work through them, and serverless
 * functions should hold one connection each.
 */
function datasourceUrl(url: string) {
  if (!url.includes('-pooler.') || url.includes('pgbouncer=')) return url;
  const sep = url.includes('?') ? '&' : '?';
  return `${url}${sep}pgbouncer=true&connection_limit=1`;
}

export const prisma = new PrismaClient({
  datasourceUrl: datasourceUrl(env.DATABASE_URL),
  log: env.isProd ? ['error'] : ['warn', 'error'],
});
