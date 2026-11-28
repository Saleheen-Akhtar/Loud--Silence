import { escapeHtml, formatMultilineForHtml } from './apiSecurity';

export function buildVaultRewardEmail({
  recipientName,
  orderRef,
  amount,
  badge,
  headline,
  bodyText,
  rewardLink,
  subject,
}: {
  recipientName: string;
  orderRef: string;
  amount: string;
  badge: string;
  headline: string;
  bodyText: string;
  rewardLink?: string;
  subject: string;
}) {
  const formattedAmount = amount.startsWith('₹') ? amount : `₹${amount}`;
  const text = [
    `LOUD SILENCE // ${badge}`,
    ``,
    `Hey ${recipientName},`,
    ``,
    headline,
    bodyText,
    ...(rewardLink ? [``, `Access Link: ${rewardLink}`] : []),
    ``,
    `Ref: ${orderRef} • Amount: ${formattedAmount}`,
    `— Loud Silence (Bengaluru / 080)`,
  ].join('\n');

  const html = `
    <div style="font-family:monospace;background:#09090b;color:#ffffff;padding:28px;border:1px solid #27272a;border-radius:20px;max-width:600px;">
      <p style="color:#dc2626;font-size:11px;letter-spacing:2px;margin:0 0 8px;">LOUD SILENCE // ${escapeHtml(badge)}</p>
      <h2 style="margin:0 0 12px;font-size:26px;color:#ffffff;">${escapeHtml(headline)}</h2>
      <p style="color:#a1a1aa;font-size:13px;margin:0 0 18px;">
        Hey ${escapeHtml(recipientName)}, thank you for backing the album (Ref: <strong>${escapeHtml(orderRef)}</strong> • ${escapeHtml(formattedAmount)}).
      </p>
      <div style="background:#18181b;border-left:4px solid #dc2626;padding:16px;border-radius:8px;color:#e4e4e7;font-size:14px;line-height:1.6;">
        ${formatMultilineForHtml(bodyText)}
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

  return { subject, text, html };
}
