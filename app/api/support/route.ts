import { NextRequest } from 'next/server';
import {
  EMAIL_REGEX,
  createIpRateLimiter,
  escapeHtml,
  formatMultilineForHtml,
  getClientIp,
  getPublicOrigin,
  sanitizePlainText,
  sendAdminEmail,
} from '../../../lib/apiSecurity';
import { signSupportToken } from '../../../lib/supportToken';

type SupportPayload = {
  orderRef?: string;
  name?: string;
  email?: string;
  amount?: number | string;
  utr?: string;
  note?: string;
  honeypot?: string;
};

const UTR_REGEX = /^[A-Za-z0-9]{8,24}$/;
const ORDER_REF_REGEX = /^LS-[A-Z0-9-]{3,24}$/;

const rateLimiter = createIpRateLimiter({
  windowMs: 60_000,
  maxRequests: 5,
});

export async function POST(request: NextRequest) {
  const clientIp = getClientIp(request);
  const rateLimit = rateLimiter.check(clientIp);

  if (rateLimit.limited) {
    console.warn('Support submission rate-limited', { ip: clientIp });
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
    let payload: SupportPayload;
    try {
      payload = (await request.json()) as SupportPayload;
    } catch {
      return Response.json(
        { success: false, message: 'Invalid JSON in request body.' },
        { status: 400 },
      );
    }

    // Silently discard automated spam bots that populate the hidden honeypot field.
    if (sanitizePlainText(payload.honeypot || '')) {
      console.warn('Support spam bot discarded via honeypot', { ip: clientIp });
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

    const errors: Record<string, string[]> = {};
    const addError = (field: string, msg: string) => {
      if (!errors[field]) errors[field] = [];
      errors[field].push(msg);
    };

    const name = sanitizePlainText(payload.name);
    if (!name) addError('name', 'Name is required.');
    else if (name.length > 120) addError('name', 'Name must be at most 120 characters.');

    const email = sanitizePlainText(payload.email);
    if (!email) addError('email', 'Email is required.');
    else if (!EMAIL_REGEX.test(email) || email.length > 200) {
      addError('email', 'Must be a valid email address.');
    }

    const rawAmount =
      typeof payload.amount === 'number'
        ? payload.amount
        : Number(sanitizePlainText(String(payload.amount ?? '')));
    if (!Number.isFinite(rawAmount) || rawAmount <= 0) {
      addError('amount', 'Enter a valid donation amount greater than ₹0.');
    }
    const formattedAmount = Number.isFinite(rawAmount)
      ? Number(rawAmount.toFixed(2)).toLocaleString('en-IN', {
          minimumFractionDigits: rawAmount % 1 === 0 ? 0 : 2,
          maximumFractionDigits: 2,
        })
      : '0';

    const orderRef = sanitizePlainText(payload.orderRef).toUpperCase();
    if (!ORDER_REF_REGEX.test(orderRef)) {
      addError('orderRef', 'Invalid payment reference.');
    }

    const utrRaw = sanitizePlainText(payload.utr).replace(/\s+/g, '');
    if (utrRaw && !UTR_REGEX.test(utrRaw)) {
      addError('utr', 'UTR / Reference ID should be 8–24 letters or digits (usually 12 digits).');
    }

    const note = sanitizePlainText(payload.note, { allowNewlines: true });
    if (note.length > 1000) {
      addError('note', 'Note must be at most 1000 characters.');
    }

    if (Object.keys(errors).length > 0) {
      const firstError = Object.values(errors)[0]?.[0] || 'Validation failed.';
      return Response.json(
        { success: false, message: firstError, errors },
        { status: 400 },
      );
    }

    const upiId = process.env.NEXT_PUBLIC_UPI_ID || 'loudsilencebangalore@oksbi';
    const token = signSupportToken({
      orderRef,
      name,
      email,
      amount: formattedAmount,
      rawAmount,
      utr: utrRaw,
      note,
    });
    const origin = getPublicOrigin(request);
    const confirmUrl = `${origin}/admin/confirm?token=${encodeURIComponent(token)}`;

    const subject = `Album Fund [₹${formattedAmount}]: ${name} (${orderRef})`;

    const text = [
      `ALBUM FUND DONATION — VERIFICATION NEEDED`,
      `Order Ref: ${orderRef}`,
      `Amount: ₹${formattedAmount} INR`,
      `Donor Name: ${name}`,
      `Donor Email: ${email}`,
      `UTR / UPI Ref: ${utrRaw || 'Not provided'}`,
      `UPI Handle Used: ${upiId}`,
      `Note / Preference: ${note || 'None'}`,
      ``,
      `Check your GPay / SBI notifications for ₹${formattedAmount}, then open this link to confirm & dispatch their Mystery Reward:`,
      confirmUrl,
    ].join('\n');

    const html = `
      <div style="font-family:monospace;background:#0a0a0a;color:#fff;padding:24px;border:2px solid #dc2626;max-width:600px;border-radius:16px;">
        <p style="color:#dc2626;font-size:12px;letter-spacing:2px;margin:0 0 8px;">LOUD SILENCE // ALBUM FUND DISPATCH</p>
        <h2 style="margin:0 0 16px;font-size:24px;">New Support Payment: ₹${escapeHtml(formattedAmount)}</h2>
        <p><strong>Order Ref:</strong> ${escapeHtml(orderRef)}</p>
        <p><strong>Donor Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Donor Email:</strong> <a href="mailto:${escapeHtml(email)}" style="color:#ef4444;">${escapeHtml(email)}</a></p>
        <p><strong>UTR / UPI Ref:</strong> ${escapeHtml(utrRaw || 'Not provided')}</p>
        <p><strong>UPI ID:</strong> ${escapeHtml(upiId)}</p>
        <p><strong>Note / Song Hint:</strong><br/>${formatMultilineForHtml(note || 'None')}</p>
        <div style="margin:24px 0;">
          <a href="${escapeHtml(confirmUrl)}" style="display:inline-block;background:#dc2626;color:#ffffff;text-decoration:none;font-weight:bold;padding:14px 22px;border-radius:999px;font-size:14px;letter-spacing:1px;">
            ✓ CONFIRM &amp; SEND MYSTERY REWARD ↗
          </a>
        </div>
        <hr style="border-color:#262626;margin:20px 0;"/>
        <p style="color:#a3a3a3;font-size:12px;">
          Check your GPay / SBI alert for ₹${escapeHtml(formattedAmount)} first, then tap the button above to choose and email ${escapeHtml(name)}&apos;s Mystery Reward.
        </p>
      </div>
    `;

    const emailSent = await sendAdminEmail({
      senderName: name,
      replyTo: email,
      subject,
      text,
      html,
      meta: { ip: clientIp, type: 'album-support', orderRef, amount: rawAmount },
    });

    return Response.json(
      {
        success: true,
        message: emailSent
          ? 'Payment notice sent to the studio. Your Mystery Reward will be emailed once verified!'
          : 'Notice logged locally (SMTP email skipped because local .env.local credentials are missing).',
        orderRef,
        emailSent,
        ...(process.env.NODE_ENV !== 'production' && !emailSent
          ? { previewConfirmUrl: confirmUrl }
          : {}),
      },
      {
        status: 200,
        headers: {
          'X-RateLimit-Limit': String(rateLimiter.maxRequests),
          'X-RateLimit-Remaining': String(rateLimit.remaining),
        },
      },
    );
  } catch (error) {
    console.error('Support API error', {
      ip: clientIp,
      error: error instanceof Error ? error.message : 'Unknown error',
    });
    return Response.json(
      { success: false, message: 'Server error' },
      { status: 500 },
    );
  }
}
