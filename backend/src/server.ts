import { createApp } from './app.js';
import { env } from './config/env.js';
import { prisma } from './config/prisma.js';

const app = createApp();

const server = app.listen(env.PORT, () => {
  console.info(`Brandingo API listening on http://localhost:${env.PORT}`);
  if (!env.smtpEnabled) console.info('SMTP not configured — emails will be logged instead of sent.');
  if (!env.cloudinaryEnabled) console.info('Cloudinary not configured — images are stored in uploads/images.');
});

async function shutdown(signal: string) {
  console.info(`${signal} received, shutting down…`);
  server.close();
  await prisma.$disconnect();
  process.exit(0);
}
process.on('SIGINT', () => void shutdown('SIGINT'));
process.on('SIGTERM', () => void shutdown('SIGTERM'));
