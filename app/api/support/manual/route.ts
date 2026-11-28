import { NextRequest } from 'next/server';
import {
  EMAIL_REGEX,
  URL_REGEX,
  createIpRateLimiter,
  getClientIp,
  safeStringEqual,
  sanitizePlainText,
  sendTransactionalEmail,
} from '../../../../lib/apiSecurity';
import { buildVaultRewardEmail } from '../../../../lib/vaultEmail';

type ManualRewardType = 'prototype' | 'guestlist' | 'custom';

type ManualDispatchPayload = {
  adminSecret?: string;
  donorName?: string;
  donorEmail?: string;
  amount?: string;
  orderRef?: string;
  rewardType?: ManualRewardType;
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

  const expectedSecret = process.env.ADMIN_SECRET?.trim();
  if (!expectedSecret) {
    return Response.json(
      {
        success: false,
        message: 'Set ADMIN_SECRET in environment variables to enable manual vault dispatches.',
      },
      { status: 403 },
    );
  }

  try {
    let payload: ManualDispatchPayload;
    try {
      payload = (await request.json()) as ManualDispatchPayload;
    } catch {
      return Response.json({ success: false, message: 'Invalid JSON body.' }, { status: 400 });
    }

    const providedSecret = sanitizePlainText(payload.adminSecret);
    if (!providedSecret || !safeStringEqual(providedSecret, expectedSecret)) {
      return Response.json({ success: false, message: 'Incorrect Admin PIN.' }, { status: 401 });
    }

    const donorName = sanitizePlainText(payload.donorName);
    const donorEmail = sanitizePlainText(payload.donorEmail);
    const amount = sanitizePlainText(payload.amount) || 'Support';
    const orderRef =
      sanitizePlainText(payload.orderRef).toUpperCase() ||
      `LS-MAN-${Date.now().toString().slice(-4)}`;
    const rewardTitle = sanitizePlainText(payload.rewardTitle);
    const rewardLink = sanitizePlainText(payload.rewardLink);
    const rewardMessage = sanitizePlainText(payload.rewardMessage, { allowNewlines: true });

    if (!donorName || donorName.length > 120) {
      return Response.json({ success: false, message: 'Enter a valid supporter name.' }, { status: 400 });
    }
    if (!donorEmail || !EMAIL_REGEX.test(donorEmail)) {
      return Response.json({ success: false, message: 'Enter a valid supporter email.' }, { status: 400 });
    }
    if (rewardLink && !URL_REGEX.test(rewardLink)) {
      return Response.json(
        { success: false, message: 'Reward link must start with https:// or http://' },
        { status: 400 },
      );
    }
    if (!rewardMessage && !rewardLink) {
      return Response.json(
        { success: false, message: 'Provide a message or private vault link.' },
        { status: 400 },
      );
    }

    const rewardType: ManualRewardType =
      payload.rewardType === 'prototype' ||
      payload.rewardType === 'guestlist' ||
      payload.rewardType === 'custom'
        ? payload.rewardType
        : 'custom';

    const passCode = `LS-PASS-${orderRef.replace('LS-', '')}`;
    const badge =
      rewardType === 'prototype'
        ? 'MYSTERY VAULT // NEVER ON STREAMING'
        : rewardType === 'guestlist'
        ? 'MYSTERY VAULT // DOOR GUESTLIST'
        : 'MYSTERY VAULT // SURPRISE DROP';

    const headline =
      rewardTitle ||
      (rewardType === 'guestlist'
        ? 'Official Show Guestlist Pass'
        : rewardType === 'prototype'
        ? 'Vault-Only Song Version (Off Streaming Forever)'
        : 'Loud Silence Mystery Vault Reward');

    const bodyText =
      rewardType === 'guestlist'
        ? `${rewardMessage ? `${rewardMessage}\n\n` : ''}Guest Name: ${donorName}\nPass Code: ${passCode}\nRule: Show photo ID matching "${donorName}" at the door.`
        : rewardMessage;

    const subject =
      rewardType === 'guestlist'
        ? `Confirmed: Loud Silence Show Guestlist Pass (${passCode})`
        : `Unlocked: ${headline} (${orderRef})`;

    const emailContent = buildVaultRewardEmail({
      recipientName: donorName,
      orderRef,
      amount,
      badge,
      headline,
      bodyText,
      rewardLink,
      subject,
    });

    const emailSent = await sendTransactionalEmail({
      to: donorEmail,
      senderName: 'Loud Silence Studio',
      ...emailContent,
      meta: { ip: clientIp, type: 'manual-vault-dispatch', orderRef, rewardType },
    });

    return Response.json(
      {
        success: true,
        emailSent,
        message: emailSent
          ? `Reward sent to ${donorEmail} (${orderRef})!`
          : `Validated locally (SMTP skipped — missing local .env.local credentials).`,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error('Manual vault dispatch error', {
      ip: clientIp,
      error: error instanceof Error ? error.message : 'Unknown error',
    });
    return Response.json({ success: false, message: 'Server error' }, { status: 500 });
  }
}
