/**
 * Seeds the database with the service catalogue, starter articles and the first super admin.
 * Company facts (contact details, statistics, projects, testimonials, team, job openings) are
 * intentionally NOT seeded — they must be entered by the company through the admin dashboard.
 */
import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';
import { blogAuthor, posts } from './data/blog.js';
import { services } from './data/services.js';

const prisma = new PrismaClient();

async function main() {
  for (const [order, s] of services.entries()) {
    await prisma.service.upsert({
      where: { slug: s.slug },
      create: { ...s, order },
      update: {}, // never overwrite edits made in the admin
    });
  }
  console.info(`Services: ${services.length} ensured`);

  for (const p of posts) {
    const words = p.content.split(/\s+/).length;
    await prisma.blogPost.upsert({
      where: { slug: p.slug },
      create: {
        ...p,
        authorName: blogAuthor,
        readMinutes: Math.max(1, Math.ceil(words / 200)),
        isPublished: true,
        publishedAt: new Date(p.publishedAt),
      },
      update: {},
    });
  }
  console.info(`Articles: ${posts.length} ensured`);

  const email = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.SEED_ADMIN_PASSWORD ?? '';
  if (email && password.length >= 10) {
    const exists = await prisma.adminUser.findUnique({ where: { email } });
    if (!exists) {
      await prisma.adminUser.create({
        data: {
          email,
          name: process.env.SEED_ADMIN_NAME || 'Administrator',
          passwordHash: await bcrypt.hash(password, 12),
          role: 'SUPER_ADMIN',
        },
      });
      console.info(`Super admin created: ${email}`);
    }
  } else {
    console.info('SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD not set — skipping admin creation (use `npm run admin:create`).');
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
