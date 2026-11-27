import crypto from 'crypto';
import { NextRequest } from 'next/server';
import nodemailer from 'nodemailer';

export const RECIPIENT_EMAIL = 'loudsilencebangalore@gmail.com';
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const URL_REGEX = /^https?:\/\//i;

export function sanitizePlainText(
  value: unknown,
  { allowNewlines = false }: { allowNewlines?: boolean } = {},
): string {
  if (typeof value !== 'string') return '';
  const normalized = allowNewlines
    ? value.replace(/\r\n?/g, '\n').replace(/\t/g, ' ')
    : value.replace(/[\r\n\t]/g, '');
  return normalized
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim();
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function formatMultilineForHtml(value: string): string {
  return escapeHtml(value).replace(/\n/g, '<br/>');
}

export function getClientIp(request: NextRequest): string {
  const forwardedFor = request.headers.get('x-forwarded-for');
  if (forwardedFor) {
    const firstIp = forwardedFor.split(',')[0]?.trim();
    if (firstIp) return firstIp;
  }
  return (
    request.headers.get('x-real-ip')?.trim() ||
    request.headers.get('cf-connecting-ip')?.trim() ||
    request.headers.get('x-vercel-forwarded-for')?.trim() ||
    '127.0.0.1'
  );
}

export function getPublicOrigin(request: NextRequest): string {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, '');
  if (envUrl && URL_REGEX.test(envUrl)) {
    return envUrl;
  }
  const forwardedHost = request.headers.get('x-forwarded-host')?.split(',')[0]?.trim();
  const host = forwardedHost || request.headers.get('host')?.trim();
  if (host) {
    const proto =
      request.headers.get('x-forwarded-proto')?.split(',')[0]?.trim() ||
      (host.startsWith('localhost') || host.startsWith('127.0.0.1') ? 'http' : 'https');
    return `${proto}://${host}`;
  }
  return request.nextUrl.origin;
}

export function safeStringEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function createIpRateLimiter({
  windowMs = 60_000,
  maxRequests = 5,
}: {
  windowMs?: number;
  maxRequests?: number;
} = {}) {
  const store = new Map<string, number[]>();

  const cleanup = () => {
    const cutoff = Date.now() - windowMs;
    for (const [ip, timestamps] of store) {
      if (!Array.isArray(timestamps) || timestamps.length === 0) {
        store.delete(ip);
        continue;
      }
      const validTimestamps = timestamps.filter((ts) => ts > cutoff);
      if (validTimestamps.length === 0) {
        store.delete(ip);
      } else if (validTimestamps.length !== timestamps.length) {
        store.set(ip, validTimestamps);
      }
    }
  };

  const interval = setInterval(cleanup, windowMs);
  (interval as ReturnType<typeof setInterval>).unref?.();

  return {
    maxRequests,
    check(ip: string) {
      const now = Date.now();
      const cutoff = now - windowMs;
      const existing = store.get(ip) || [];
      const recentRequests = existing.filter((ts) => ts > cutoff);

      if (recentRequests.length >= maxRequests) {
        store.set(ip, recentRequests);
        const oldestValid = recentRequests[0] ?? now;
        const retryAfterSeconds = Math.max(
          1,
          Math.ceil((oldestValid + windowMs - now) / 1000),
        );
        return { limited: true, remaining: 0, retryAfterSeconds };
      }

      recentRequests.push(now);
      store.set(ip, recentRequests);
      return {
        limited: false,
        remaining: Math.max(0, maxRequests - recentRequests.length),
        retryAfterSeconds: 0,
      };
    },
  };
}

export async function sendTransactionalEmail({
  to,
  senderName,
  replyTo,
  subject,
  text,
  html,
  meta,
}: {
  to: string;
  senderName: string;
  replyTo?: string;
  subject: string;
  text: string;
  html: string;
  meta: Record<string, unknown>;
}): Promise<boolean> {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.warn('SMTP credentials missing; email send skipped', {
      ...meta,
      to,
      subject,
    });
    return false;
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const safeSenderName =
    senderName.replace(/[\r\n<>"]/g, ' ').trim() || 'Loud Silence';

  await transporter.sendMail({
    from: `"${safeSenderName}" <${process.env.EMAIL_USER}>`,
    replyTo: replyTo || RECIPIENT_EMAIL,
    to,
    subject,
    text,
    html,
  });

  console.info('Email sent', { ...meta, to });
  return true;
}

export async function sendAdminEmail({
  senderName,
  replyTo,
  subject,
  text,
  html,
  meta,
}: {
  senderName: string;
  replyTo: string;
  subject: string;
  text: string;
  html: string;
  meta: Record<string, unknown>;
}): Promise<boolean> {
  return sendTransactionalEmail({
    to: RECIPIENT_EMAIL,
    senderName,
    replyTo,
    subject,
    text,
    html,
    meta,
  });
}
