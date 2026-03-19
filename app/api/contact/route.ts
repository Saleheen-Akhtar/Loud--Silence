import { NextRequest } from 'next/server';
import nodemailer from 'nodemailer';

type SubmissionType = 'booking' | 'demo' | 'contact';

type ValidationErrors = Record<string, string[]>;

type ContactPayload = {
  type?: string;
  data?: Record<string, unknown>;
  honeypot?: string;
  captchaToken?: string;
};

type ValidatedSubmission = {
  type: SubmissionType;
  data: Record<string, string>;
  honeypot: string;
  captchaToken: string;
};

const RECIPIENT_EMAIL = 'loudsilencebangalore@gmail.com';
const RATE_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const ipRequestStore = new Map<string, number[]>();

function cleanupIpRequestStore() {
  const cutoff = Date.now() - RATE_WINDOW_MS;
  for (const [ip, timestamps] of ipRequestStore) {
    if (!Array.isArray(timestamps) || timestamps.length === 0) {
      ipRequestStore.delete(ip);
      continue;
    }
    let lastValidIndex = timestamps.length - 1;
    while (lastValidIndex >= 0 && timestamps[lastValidIndex] < cutoff) {
      lastValidIndex--;
    }
    if (lastValidIndex < 0) {
      ipRequestStore.delete(ip);
    } else if (lastValidIndex < timestamps.length - 1) {
      timestamps.length = lastValidIndex + 1;
    }
  }
}
const ipRequestStoreCleanupInterval = setInterval(cleanupIpRequestStore, RATE_WINDOW_MS);
(ipRequestStoreCleanupInterval as ReturnType<typeof setInterval>).unref?.();


const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const urlRegex = /^https?:\/\//i;

function addError(errors: ValidationErrors, key: string, message: string) {
  if (!errors[key]) {
    errors[key] = [];
  }
  errors[key].push(message);
}

function sanitizePlainText(value: unknown): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\r\n\t]/g, '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatMultilineForHtml(value: string): string {
  return escapeHtml(value).replace(/\n/g, '<br/>');
}

function getClientIp(request: NextRequest): string {
  const forwardedFor = request.headers.get('x-forwarded-for');
  if (forwardedFor) {
    return forwardedFor.split(',')[0]?.trim() || 'unknown';
  }
  return request.headers.get('x-real-ip') || 'unknown';
}

function isRateLimited(ip: string): boolean {
  if (ip === 'unknown') return false;
  const now = Date.now();
  const existing = ipRequestStore.get(ip) || [];
  const recentRequests = existing.filter((timestamp) => now - timestamp < RATE_WINDOW_MS);

  if (recentRequests.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipRequestStore.set(ip, recentRequests);
    return true;
  }

  recentRequests.push(now);
  ipRequestStore.set(ip, recentRequests);
  return false;
}

function validateRequiredString(
  data: Record<string, unknown>,
  field: string,
  errors: ValidationErrors,
  { maxLength = 5000 }: { maxLength?: number } = {},
): string {
  const value = sanitizePlainText(data[field]);
  if (!value) {
    addError(errors, field, 'This field is required.');
    return '';
  }

  if (value.length > maxLength) {
    addError(errors, field, `Must be at most ${maxLength} characters.`);
  }

  return value;
}

function validateOptionalString(
  data: Record<string, unknown>,
  field: string,
  errors: ValidationErrors,
  { maxLength = 5000 }: { maxLength?: number } = {},
): string {
  const value = sanitizePlainText(data[field]);

  if (value.length > maxLength) {
    addError(errors, field, `Must be at most ${maxLength} characters.`);
  }

  return value;
}

function validateEmail(value: string, field: string, errors: ValidationErrors) {
  if (value && !emailRegex.test(value)) {
    addError(errors, field, 'Must be a valid email address.');
  }
}

function validateUrl(value: string, field: string, errors: ValidationErrors) {
  if (value && !urlRegex.test(value)) {
    addError(errors, field, 'Must be a valid URL starting with http:// or https://.');
  }
}

function validateSubmission(payload: ContactPayload): { validated?: ValidatedSubmission; errors: ValidationErrors } {
  const errors: ValidationErrors = {};
  let type: SubmissionType;
  if (payload.type === 'booking' || payload.type === 'demo' || payload.type === 'contact') {
    type = payload.type;
  } else {
    if (typeof payload.type === 'string' && payload.type.trim() !== '') {
      addError(errors, 'type', 'Must be one of booking, demo, or contact.');
    }
    type = 'contact';
  }

  const data = payload.data && typeof payload.data === 'object' ? payload.data : {};
  const normalizedData: Record<string, string> = {};

  if (type === 'booking') {
    normalizedData.name = validateRequiredString(data, 'name', errors, { maxLength: 120 });
    normalizedData.email = validateRequiredString(data, 'email', errors, { maxLength: 200 });
    validateEmail(normalizedData.email, 'email', errors);

    normalizedData.organization = validateOptionalString(data, 'organization', errors, { maxLength: 200 });
    normalizedData.eventType = validateOptionalString(data, 'eventType', errors, { maxLength: 120 });
    normalizedData.eventDate = validateOptionalString(data, 'eventDate', errors, { maxLength: 40 });
    normalizedData.budget = validateOptionalString(data, 'budget', errors, { maxLength: 80 });
    normalizedData.details = validateRequiredString(data, 'details', errors, { maxLength: 4000 });
  } else if (type === 'demo') {
    normalizedData.artistName = validateRequiredString(data, 'artistName', errors, { maxLength: 120 });
    normalizedData.email = validateRequiredString(data, 'email', errors, { maxLength: 200 });
    validateEmail(normalizedData.email, 'email', errors);

    normalizedData.link = validateRequiredString(data, 'link', errors, { maxLength: 1024 });
    validateUrl(normalizedData.link, 'link', errors);

    normalizedData.description = validateOptionalString(data, 'description', errors, { maxLength: 4000 });
  } else {
    normalizedData.name = validateRequiredString(data, 'name', errors, { maxLength: 120 });
    normalizedData.email = validateRequiredString(data, 'email', errors, { maxLength: 200 });
    validateEmail(normalizedData.email, 'email', errors);

    normalizedData.subject = validateOptionalString(data, 'subject', errors, { maxLength: 200 });
    normalizedData.message = validateRequiredString(data, 'message', errors, { maxLength: 4000 });
  }

  const honeypot = sanitizePlainText(payload.honeypot || '');
  const captchaToken = sanitizePlainText(payload.captchaToken || '');

  if (honeypot) {
    addError(errors, 'honeypot', 'Bot verification failed.');
  }

  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  return {
    errors,
    validated: {
      type,
      data: normalizedData,
      honeypot,
      captchaToken,
    },
  };
}

async function verifyCaptcha(token: string, ip: string): Promise<boolean> {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  const enforceCaptcha = process.env.RECAPTCHA_ENFORCE === 'true';

  if (!secret || !enforceCaptcha) {
    // Captcha verification is optional when no secret exists; honeypot + rate-limit still apply.
    return true;
  }

  if (!token) {
    return false;
  }

  const params = new URLSearchParams({
    secret,
    response: token,
    remoteip: ip,
  });

  try {
    const response = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: params,
    });

    if (!response.ok) return false;
    const result = await response.json() as { success?: boolean };
    return Boolean(result.success);
  } catch {
    return false;
  }
}

function buildMessageContent(submission: ValidatedSubmission) {
  const d = submission.data;

  if (submission.type === 'booking') {
    return {
      subject: `Booking Request: ${d.name}`,
      text: [
        `Name: ${d.name}`,
        `Email: ${d.email}`,
        `Organization: ${d.organization || 'N/A'}`,
        `Event Type: ${d.eventType || 'N/A'}`,
        `Date: ${d.eventDate || 'N/A'}`,
        `Budget: ${d.budget || 'N/A'}`,
        `Details: ${d.details || 'N/A'}`,
      ].join('\n'),
      html: `
        <h2>New Booking Request</h2>
        <p><strong>Name:</strong> ${escapeHtml(d.name)}</p>
        <p><strong>Email:</strong> <a href="mailto:${escapeHtml(d.email)}">${escapeHtml(d.email)}</a></p>
        <p><strong>Organization:</strong> ${escapeHtml(d.organization || 'N/A')}</p>
        <p><strong>Event Type:</strong> ${escapeHtml(d.eventType || 'N/A')}</p>
        <p><strong>Date:</strong> ${escapeHtml(d.eventDate || 'N/A')}</p>
        <p><strong>Budget:</strong> ${escapeHtml(d.budget || 'N/A')}</p>
        <p><strong>Details:</strong><br/>${formatMultilineForHtml(d.details || 'N/A')}</p>
      `,
    };
  }

  if (submission.type === 'demo') {
    return {
      subject: `Demo Submission: ${d.artistName}`,
      text: [
        `Artist Name: ${d.artistName}`,
        `Email: ${d.email}`,
        `Link: ${d.link}`,
        `Description: ${d.description || 'N/A'}`,
      ].join('\n'),
      html: `
        <h2>New Demo Submission</h2>
        <p><strong>Artist Name:</strong> ${escapeHtml(d.artistName)}</p>
        <p><strong>Email:</strong> <a href="mailto:${escapeHtml(d.email)}">${escapeHtml(d.email)}</a></p>
        <p><strong>Demo Link:</strong> <a href="${escapeHtml(d.link)}">${escapeHtml(d.link)}</a></p>
        <p><strong>Description:</strong><br/>${formatMultilineForHtml(d.description || 'N/A')}</p>
      `,
    };
  }

  return {
    subject: `Contact: ${d.subject || 'New Message'}`,
    text: [
      `Name: ${d.name}`,
      `Email: ${d.email}`,
      `Subject: ${d.subject || 'N/A'}`,
      `Message: ${d.message || 'N/A'}`,
    ].join('\n'),
    html: `
      <h2>New Message</h2>
      <p><strong>Name:</strong> ${escapeHtml(d.name)}</p>
      <p><strong>Email:</strong> <a href="mailto:${escapeHtml(d.email)}">${escapeHtml(d.email)}</a></p>
      <p><strong>Subject:</strong> ${escapeHtml(d.subject || 'N/A')}</p>
      <p><strong>Message:</strong><br/>${formatMultilineForHtml(d.message || 'N/A')}</p>
    `,
  };
}

export async function POST(request: NextRequest) {
  const clientIp = getClientIp(request);

  if (isRateLimited(clientIp)) {
    console.warn('Contact submission rate-limited', { ip: clientIp });
    return Response.json(
      { success: false, message: 'Too many requests. Please try again shortly.' },
      { status: 429 },
    );
  }

  try {
    let payload: ContactPayload;
    try {
      payload = (await request.json()) as ContactPayload;
    } catch (error) {
      console.warn('Invalid JSON in contact submission', {
        ip: clientIp,
        error: error instanceof Error ? error.message : 'Unknown error',
      });
      return Response.json(
        {
          success: false,
          message: 'Invalid JSON in request body.',
        },
        { status: 400 },
      );
    }
    const { validated, errors } = validateSubmission(payload);

    if (!validated) {
      console.warn('Contact validation failed', {
        ip: clientIp,
        type: payload.type || 'unknown',
        fields: Object.keys(errors),
      });

      return Response.json(
        {
          success: false,
          message: 'Validation failed.',
          errors,
        },
        { status: 400 },
      );
    }

    const captchaOk = await verifyCaptcha(validated.captchaToken, clientIp);
    if (!captchaOk) {
      return Response.json(
        {
          success: false,
          message: 'Captcha verification failed.',
          errors: {
            captchaToken: ['Captcha verification failed.'],
          },
        },
        { status: 400 },
      );
    }

    const content = buildMessageContent(validated);

    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });

      await transporter.sendMail({
        from: `"${((validated.data.name || validated.data.artistName || 'Site Visitor') as string).replace(/[\r\n<>"]/g, ' ').trim() || 'Site Visitor'}" <${process.env.EMAIL_USER}>`,
        replyTo: validated.data.email,
        to: RECIPIENT_EMAIL,
        subject: content.subject,
        text: content.text,
        html: content.html,
      });

      console.info('Contact email sent', {
        ip: clientIp,
        type: validated.type,
      });
    } else {
      console.warn('SMTP credentials missing; email send skipped', {
        ip: clientIp,
        type: validated.type,
        subject: content.subject,
      });
    }

    return Response.json({ success: true, message: 'Received successfully' }, { status: 200 });
  } catch (error) {
    console.error('Contact API error', {
      ip: clientIp,
      error: error instanceof Error ? error.message : 'Unknown error',
    });

    return Response.json(
      { success: false, message: 'Server error' },
      { status: 500 },
    );
  }
}
