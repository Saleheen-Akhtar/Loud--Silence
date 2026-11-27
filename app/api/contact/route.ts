import { NextRequest } from 'next/server';
import {
  EMAIL_REGEX,
  URL_REGEX,
  createIpRateLimiter,
  escapeHtml,
  formatMultilineForHtml,
  getClientIp,
  sanitizePlainText,
  sendAdminEmail,
} from '../../../lib/apiSecurity';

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

const rateLimiter = createIpRateLimiter({
  windowMs: 60_000,
  maxRequests: 5,
});

function addError(errors: ValidationErrors, key: string, message: string) {
  if (!errors[key]) {
    errors[key] = [];
  }
  errors[key].push(message);
}

function validateRequiredString(
  data: Record<string, unknown>,
  field: string,
  errors: ValidationErrors,
  { maxLength = 5000, allowNewlines = false }: { maxLength?: number; allowNewlines?: boolean } = {},
): string {
  const value = sanitizePlainText(data[field], { allowNewlines });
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
  { maxLength = 5000, allowNewlines = false }: { maxLength?: number; allowNewlines?: boolean } = {},
): string {
  const value = sanitizePlainText(data[field], { allowNewlines });

  if (value.length > maxLength) {
    addError(errors, field, `Must be at most ${maxLength} characters.`);
  }

  return value;
}

function validateEmail(value: string, field: string, errors: ValidationErrors) {
  if (value && !EMAIL_REGEX.test(value)) {
    addError(errors, field, 'Must be a valid email address.');
  }
}

function validateUrl(value: string, field: string, errors: ValidationErrors) {
  if (value && !URL_REGEX.test(value)) {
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
    normalizedData.details = validateRequiredString(data, 'details', errors, { maxLength: 4000, allowNewlines: true });
  } else if (type === 'demo') {
    normalizedData.artistName = validateRequiredString(data, 'artistName', errors, { maxLength: 120 });
    normalizedData.email = validateRequiredString(data, 'email', errors, { maxLength: 200 });
    validateEmail(normalizedData.email, 'email', errors);

    normalizedData.link = validateRequiredString(data, 'link', errors, { maxLength: 1024 });
    validateUrl(normalizedData.link, 'link', errors);

    normalizedData.description = validateOptionalString(data, 'description', errors, { maxLength: 4000, allowNewlines: true });
  } else {
    normalizedData.name = validateRequiredString(data, 'name', errors, { maxLength: 120 });
    normalizedData.email = validateRequiredString(data, 'email', errors, { maxLength: 200 });
    validateEmail(normalizedData.email, 'email', errors);

    normalizedData.subject = validateOptionalString(data, 'subject', errors, { maxLength: 200 });
    normalizedData.message = validateRequiredString(data, 'message', errors, { maxLength: 4000, allowNewlines: true });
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
  const rateLimit = rateLimiter.check(clientIp);

  if (rateLimit.limited) {
    console.warn('Contact submission rate-limited', { ip: clientIp });
    return Response.json(
      { success: false, message: 'Too many requests. Please try again shortly.' },
      {
        status: 429,
        headers: {
          'Retry-After': String(rateLimit.retryAfterSeconds),
          'X-RateLimit-Limit': String(rateLimiter.maxRequests),
          'X-RateLimit-Remaining': '0',
        },
      },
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

    // Silently discard automated spam bots that populate the hidden honeypot field.
    if (sanitizePlainText(payload.honeypot || '')) {
      console.warn('Spam bot discarded via honeypot', { ip: clientIp });
      return Response.json(
        { success: true, message: 'Received successfully' },
        {
          status: 200,
          headers: {
            'X-RateLimit-Limit': String(rateLimiter.maxRequests),
            'X-RateLimit-Remaining': String(rateLimit.remaining),
          },
        },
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

    await sendAdminEmail({
      senderName: validated.data.name || validated.data.artistName || 'Site Visitor',
      replyTo: validated.data.email,
      subject: content.subject,
      text: content.text,
      html: content.html,
      meta: { ip: clientIp, type: validated.type },
    });

    return Response.json(
      { success: true, message: 'Received successfully' },
      {
        status: 200,
        headers: {
          'X-RateLimit-Limit': String(rateLimiter.maxRequests),
          'X-RateLimit-Remaining': String(rateLimit.remaining),
        },
      },
    );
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
