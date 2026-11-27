import { NextRequest } from 'next/server';
import {
  URL_REGEX,
  createIpRateLimiter,
  escapeHtml,
  formatMultilineForHtml,
  getClientIp,
  safeStringEqual,
  sanitizePlainText,
  sendTransactionalEmail,
} from '../../../../lib/apiSecurity';
import { verifySupportToken } from '../../../../lib/supportToken';

type RewardType = 'prototype' | 'guestlist' | 'custom' | 'reject';

type ConfirmPayload = {
  token?: string;
  adminSecret?: string;
  rewardType?: RewardType;
  rewardTitle?: string;
  rewardLink?: string;
  rewardMessage?: string;
};

const rateLimiter = createIpRateLimiter({
  windowMs: 60_000,
  maxRequests: 10,
});

export async function POST(request: NextRequest) {
  const clientIp = getClientIp(request);
  const rateLimit = rateLimiter.check(clientIp);

  if (rateLimit.limited) {
    return Response.json(
      { success: false, message: 'Too many requests. Please wait a minute.' },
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
    let payload: ConfirmPayload;
    try {
      payload = (await request.json()) as ConfirmPayload;
    } catch {
      return Response.json({ success: false, message: 'Invalid JSON body.' }, { status: 400 });
    }

    const token = sanitizePlainText(payload.token);
    const verified = verifySupportToken(token);
    if (!verified) {
      return Response.json(
        { success: false, message: 'Invalid or expired confirmation link.' },
        { status: 401 },
      );
    }

    const expectedSecret = process.env.ADMIN_SECRET?.trim();
    if (expectedSecret) {
      const providedSecret = sanitizePlainText(payload.adminSecret);
      if (!providedSecret || !safeStringEqual(providedSecret, expectedSecret)) {
        return Response.json(
          { success: false, message: 'Incorrect Admin PIN / Secret.' },
          { status: 401 },
        );
      }
    }

    const rewardType: RewardType =
      payload.rewardType === 'prototype' ||
      payload.rewardType === 'guestlist' ||
      payload.rewardType === 'custom' ||
      payload.rewardType === 'reject'
        ? payload.rewardType
        : 'custom';

    const rewardTitle = sanitizePlainText(payload.rewardTitle);
    const rewardLink = sanitizePlainText(payload.rewardLink);
    const rewardMessage = sanitizePlainText(payload.rewardMessage, { allowNewlines: true });

    if (rewardLink && !URL_REGEX.test(rewardLink)) {
      return Response.json(
        { success: false, message: 'Reward link must start with https:// or http://' },
        { status: 400 },
      );
    }

    if (rewardType === 'prototype' && !rewardLink && !rewardMessage) {
      return Response.json(
        { success: false, message: 'Add a private prototype link or message for the donor.' },
        { status: 400 },
      );
    }

    let subject: string;
    let headline: string;
    let badge: string;
    let defaultBody: string;

    if (rewardType === 'reject') {
      subject = `Action Needed: Your Loud Silence Support Ref (${verified.orderRef})`;
      badge = 'VERIFICATION UPDATE';
      headline = `We Couldn't Match ₹${verified.amount} Yet`;
      defaultBody =
        rewardMessage ||
        `We checked our bank records for Reference ${verified.orderRef}${verified.utr ? ` (UTR: ${verified.utr})` : ''}, and haven't seen the transfer clear yet. If your payment succeeded, simply reply to this email with your GPay screenshot or 12-digit UTR and we'll unlock your reward right away.`;
    } else if (rewardType === 'prototype') {
      subject = `Unlocked: Unreleased Loud Silence Song Prototype (${verified.orderRef})`;
      badge = 'MYSTERY VAULT // PROTOTYPE UNLOCKED';
      headline = rewardTitle || 'Unreleased Album Song Prototype';
      defaultBody =
        rewardMessage ||
        `Thank you for backing the album (${verified.orderRef}). Here is exclusive early studio access to an unreleased Loud Silence prototype — keep this link private to the vault.`;
    } else if (rewardType === 'guestlist') {
      const passCode = `LS-PASS-${verified.orderRef.replace('LS-', '')}`;
      subject = `Confirmed: Loud Silence Show Guestlist Pass (${passCode})`;
      badge = 'MYSTERY VAULT // DOOR GUESTLIST';
      headline = rewardTitle || 'Official Show Guestlist Pass';
      defaultBody =
        (rewardMessage ? `${rewardMessage}\n\n` : '') +
        `Guest Name: ${verified.name}\nPass Code: ${passCode}\nRule: Show a valid photo ID matching "${verified.name}" at the venue door for entry.`;
    } else {
      subject = `Unlocked: Loud Silence Mystery Vault Reward (${verified.orderRef})`;
      badge = 'MYSTERY VAULT // SURPRISE DROP';
      headline = rewardTitle || 'Thank You For Backing The Album';
      defaultBody =
        rewardMessage ||
        `Thank you for supporting Loud Silence (${verified.orderRef}). Your Mystery Vault reward has been unlocked below!`;
    }

    const text = [
      `LOUD SILENCE // ${badge}`,
      ``,
      `Hey ${verified.name},`,
      ``,
      headline,
      defaultBody,
      ...(rewardLink ? [``, `Access Link: ${rewardLink}`] : []),
      ``,
      `Support Ref: ${verified.orderRef} • Amount: ₹${verified.amount}`,
      `— Loud Silence (Bengaluru / 080)`,
    ].join('\n');

    const html = `
      <div style="font-family:monospace;background:#09090b;color:#ffffff;padding:28px;border:1px solid #27272a;border-radius:20px;max-width:600px;">
        <p style="color:#dc2626;font-size:11px;letter-spacing:2px;margin:0 0 8px;">LOUD SILENCE // ${escapeHtml(badge)}</p>
        <h2 style="margin:0 0 12px;font-size:26px;color:#ffffff;">${escapeHtml(headline)}</h2>
        <p style="color:#a1a1aa;font-size:13px;margin:0 0 18px;">
          Hey ${escapeHtml(verified.name)}, thank you for backing the album (Ref: <strong>${escapeHtml(verified.orderRef)}</strong> • ₹${escapeHtml(verified.amount)}).
        </p>
        <div style="background:#18181b;border-left:4px solid #dc2626;padding:16px;border-radius:8px;color:#e4e4e7;font-size:14px;line-height:1.6;">
          ${formatMultilineForHtml(defaultBody)}
        </div>
        ${
          rewardLink
            ? `<div style="margin:24px 0;">
                <a href="${escapeHtml(rewardLink)}" style="display:inline-block;background:#dc2626;color:#ffffff;text-decoration:none;font-weight:bold;padding:14px 24px;border-radius:999px;font-size:14px;">
                  OPEN VAULT REWARD ↗
                </a>
              </div>`
            : ''
        }
        <p style="color:#71717a;font-size:11px;margin-top:24px;">
          Need help? Reply directly to this email. — Loud Silence (Bengaluru)
        </p>
      </div>
    `;

    const emailSent = await sendTransactionalEmail({
      to: verified.email,
      senderName: 'Loud Silence Studio',
      subject,
      text,
      html,
      meta: { ip: clientIp, type: 'reward-dispatch', orderRef: verified.orderRef, rewardType },
    });

    return Response.json(
      {
        success: true,
        emailSent,
        message: emailSent
          ? `Reward dispatched to ${verified.email}!`
          : `Confirmed cleanly (local SMTP skipped — configure EMAIL_USER & EMAIL_PASS to deliver live email).`,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error('Support confirm error', {
      ip: clientIp,
      error: error instanceof Error ? error.message : 'Unknown error',
    });
    return Response.json({ success: false, message: 'Server error' }, { status: 500 });
  }
}
