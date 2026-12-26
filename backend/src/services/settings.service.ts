import type { Prisma } from '@prisma/client';
import { prisma } from '../config/prisma.js';
import { SETTING_KEYS, type SettingKey } from '../validators/admin.validators.js';

/** Defaults contain no invented facts: unknown company details stay empty until an admin fills them in. */
export const SETTING_DEFAULTS: Record<SettingKey, unknown> = {
  company: {
    legalName: 'Brandingo Strategic Design',
    tagline: 'Innovating Today. Engineering Tomorrow.',
    email: 'inquiry@brandingostrategicdesign.com',
    careersEmail: null,
    phone: '+91 99799 92804',
    whatsapp: null,
    address: '612, Emporis By Poddar Realty Group,\nbeside Decathlon Road, Motera,\nAhmedabad, Gujarat 380005',
    businessHours: null,
    mapQuery: 'BRANDINGO STRATEGIC DESIGN, 612, Emporis By Poddar Realty Group, beside Decathlon Road, Motera, Ahmedabad, Gujarat 380005',
    mapUrl: 'https://maps.app.goo.gl/tiUj12eWUDrgbPGX8',
    foundedYear: null,
  },
  socials: { linkedin: null, instagram: null, facebook: null, x: null, github: null, youtube: null },
  highlights: [],
  about: { intro: null, story: null, mission: null, vision: null },
};

export async function getAllSettings(): Promise<Record<SettingKey, unknown>> {
  const rows = await prisma.setting.findMany({ where: { key: { in: SETTING_KEYS } } });
  const result = { ...SETTING_DEFAULTS };
  for (const row of rows) {
    const def = SETTING_DEFAULTS[row.key as SettingKey];
    result[row.key as SettingKey] =
      Array.isArray(def) || typeof row.value !== 'object' || row.value === null
        ? row.value
        : { ...(def as object), ...(row.value as object) };
  }
  return result;
}

export async function saveSetting(key: SettingKey, value: unknown) {
  const json = value as Prisma.InputJsonValue;
  await prisma.setting.upsert({ where: { key }, create: { key, value: json }, update: { value: json } });
}

/** Contact addresses for notifications: env first, then the company email from settings. */
export async function notifyAddress(kind: 'admin' | 'hr', envValue?: string): Promise<string | null> {
  if (envValue) return envValue;
  const settings = await getAllSettings();
  const company = settings.company as { email: string | null; careersEmail: string | null };
  return (kind === 'hr' ? company.careersEmail || company.email : company.email) ?? null;
}
