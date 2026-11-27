import crypto from 'crypto';
import { safeStringEqual } from './apiSecurity';

export interface SupportTokenPayload {
  orderRef: string;
  name: string;
  email: string;
  amount: string;
  rawAmount: number;
  utr: string;
  note: string;
  iat: number;
  exp: number;
}

const TOKEN_TTL_MS = 14 * 24 * 60 * 60 * 1000; // 14 days

function getTokenSecret(): string {
  const configured =
    process.env.ADMIN_CONFIRM_SECRET?.trim() ||
    process.env.ADMIN_SECRET?.trim() ||
    process.env.EMAIL_PASS?.trim();

  if (configured) return configured;

  if (process.env.NODE_ENV === 'production') {
    throw new Error('Missing ADMIN_CONFIRM_SECRET or EMAIL_PASS for support token signing.');
  }

  return 'dev-local-loud-silence-confirm-secret';
}

export function signSupportToken(
  data: Omit<SupportTokenPayload, 'iat' | 'exp'>,
): string {
  const now = Date.now();
  const payload: SupportTokenPayload = {
    ...data,
    iat: now,
    exp: now + TOKEN_TTL_MS,
  };

  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', getTokenSecret())
    .update(encoded)
    .digest('base64url');

  return `${encoded}.${sig}`;
}

export function verifySupportToken(token: string): SupportTokenPayload | null {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [encoded, providedSig] = parts;
  if (!encoded || !providedSig) return null;

  let expectedSig: string;
  try {
    expectedSig = crypto
      .createHmac('sha256', getTokenSecret())
      .update(encoded)
      .digest('base64url');
  } catch {
    return null;
  }

  if (!safeStringEqual(providedSig, expectedSig)) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, 'base64url').toString('utf8'),
    ) as SupportTokenPayload;

    if (
      !parsed ||
      typeof parsed.orderRef !== 'string' ||
      typeof parsed.email !== 'string' ||
      typeof parsed.exp !== 'number' ||
      Date.now() > parsed.exp
    ) {
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}
