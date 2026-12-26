import nodemailer, { type Transporter } from 'nodemailer';
import { env } from '../config/env.js';
import { escapeHtml } from '../utils/escape-html.js';

let transporter: Transporter;
if (env.smtpEnabled) {
  transporter = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_SECURE,
    auth: env.SMTP_USER ? { user: env.SMTP_USER, pass: env.SMTP_PASS } : undefined,
  });
} else {
  // Development fallback: render the message as JSON and print it instead of sending.
  transporter = nodemailer.createTransport({ jsonTransport: true });
}

interface MailInput {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
}

/**
 * Sends an email without ever failing the calling request — a form submission is already
 * stored in the database, so a mail outage must not show the visitor an error.
 */
export async function sendMail({ to, subject, html, replyTo }: MailInput): Promise<boolean> {
  try {
    const info = await transporter.sendMail({ from: env.MAIL_FROM, to, subject, html, replyTo });
    if (!env.smtpEnabled) console.info(`[mail:dev] to=${to} subject="${subject}" (SMTP not configured, not sent)`);
    else console.info(`[mail] sent ${info.messageId} to ${to}`);
    return true;
  } catch (err) {
    console.error(`[mail] failed to send "${subject}" to ${to}:`, err);
    return false;
  }
}

// ─── Templates ───────────────────────────────────────────────────────────────

const layout = (title: string, body: string) => `<!doctype html>
<html><body style="margin:0;background:#F6F7FB;font-family:Inter,Segoe UI,Arial,sans-serif;color:#171525">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:32px 16px">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#fff;border-radius:16px;overflow:hidden;border:1px solid #E7E6EF">
        <tr><td style="background:#1B083A;padding:24px 32px;color:#fff;font-weight:800;letter-spacing:.08em;font-size:15px">
          Brandingo <span style="font-weight:500;letter-spacing:.3em;font-size:11px;opacity:.75">STRATEGIC DESIGN</span>
        </td></tr>
        <tr><td style="padding:32px">
          <h1 style="margin:0 0 16px;font-size:20px;line-height:1.3;color:#171525">${escapeHtml(title)}</h1>
          ${body}
        </td></tr>
        <tr><td style="padding:16px 32px 28px;color:#77758A;font-size:12px;border-top:1px solid #EFEEF4">
          This message was sent by Brandingo Strategic Design · <a href="${escapeHtml(env.SITE_URL)}" style="color:#1677FF">${escapeHtml(env.SITE_URL.replace(/^https?:\/\//, ''))}</a>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;

const p = (text: string) => `<p style="margin:0 0 14px;font-size:15px;line-height:1.6">${text}</p>`;

const table = (rows: [string, unknown][]) =>
  `<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;margin:8px 0 20px;font-size:14px">${rows
    .filter(([, v]) => v !== undefined && v !== null && v !== '')
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 12px 8px 0;color:#77758A;width:170px;vertical-align:top;border-bottom:1px solid #F0EFF5">${escapeHtml(k)}</td><td style="padding:8px 0;border-bottom:1px solid #F0EFF5;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
    )
    .join('')}</table>`;

const button = (href: string, label: string) =>
  `<a href="${escapeHtml(href)}" style="display:inline-block;background:#321064;color:#fff;text-decoration:none;padding:12px 20px;border-radius:10px;font-weight:600;font-size:14px">${escapeHtml(label)}</a>`;

export const mailTemplates = {
  inquiryAdmin(i: Record<string, unknown>) {
    return layout(
      `New ${i.type === 'quote' ? 'quote request' : 'inquiry'} from ${String(i.fullName)}`,
      table([
        ['Name', i.fullName],
        ['Email', i.email],
        ['Phone', i.phone],
        ['Company', i.companyName],
        ['Service', i.serviceInterest],
        ['Budget', i.budget],
        ['Message', i.message],
      ]) + button(`${env.SITE_URL}/admin/inquiries`, 'Open in dashboard'),
    );
  },
  inquiryConfirmation(name: string) {
    return layout(
      'We have received your message',
      p(`Hi ${escapeHtml(name)},`) +
        p('Thank you for reaching out to Brandingo Strategic Design. Your message is with our team and we will get back to you shortly.') +
        p('If your request is urgent, simply reply to this email with any extra details.') +
        p('— The Brandingo Strategic Design team'),
    );
  },
  applicationHr(a: Record<string, unknown>) {
    return layout(
      `New application: ${String(a.positionTitle)}`,
      table([
        ['Candidate', a.fullName],
        ['Email', a.email],
        ['Phone', a.phone],
        ['Experience', a.experience],
        ['Location', a.currentLocation],
        ['LinkedIn', a.linkedinUrl],
        ['Portfolio', a.portfolioUrl],
        ['Cover letter', a.coverLetter],
      ]) + button(`${env.SITE_URL}/admin/applications`, 'Review application'),
    );
  },
  applicationConfirmation(name: string, position: string) {
    return layout(
      'Application received',
      p(`Hi ${escapeHtml(name)},`) +
        p(`Thank you for applying for <strong>${escapeHtml(position)}</strong> at Brandingo Strategic Design. We have received your application and résumé.`) +
        p('Our hiring team reviews every application personally. If your profile matches the role, we will contact you to arrange a conversation.') +
        p('— Talent team, Brandingo Strategic Design'),
    );
  },
  newsletterWelcome() {
    return layout(
      'You are subscribed',
      p('Thanks for subscribing to insights from Brandingo Strategic Design. We write occasionally about software engineering, product design and practical AI — no spam, and you can unsubscribe at any time by replying to this email.'),
    );
  },
};
