import { createHmac } from 'node:crypto';
import { isIP } from 'node:net';

const WINDOW_SECONDS = 600;
const MAX_SUBMISSIONS = 5;

// Only Vercel's edge can supply a trusted visitor address in this deployment.
// Elsewhere, use a single bucket so forged forwarding headers cannot reset it.
export function visitorIp(headers: Headers) {
  if (process.env.VERCEL !== '1') return '';
  const ip = headers.get('x-vercel-forwarded-for')?.trim() ?? '';
  return isIP(ip) ? ip : '';
}

let localWindow = -1;
let localCount = 0;

export async function leadRetryAfter(ip: string) {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  const now = Math.floor(Date.now() / 1000);
  const windowId = Math.floor(now / WINDOW_SECONDS);
  const retryAfter = WINDOW_SECONDS - (now % WINDOW_SECONDS);

  if (!url && !token && process.env.NODE_ENV !== 'production' && !process.env.VERCEL) {
    if (localWindow !== windowId) {
      localWindow = windowId;
      localCount = 0;
    }
    return ++localCount > MAX_SUBMISSIONS ? retryAfter : 0;
  }

  if (!url || !token || new URL(url).protocol !== 'https:') {
    throw new Error('Missing or invalid lead rate limit configuration.');
  }

  const visitor = createHmac('sha256', token).update(ip || 'unknown').digest('hex');
  const key = `apex:leads:${windowId}:${visitor}`;
  // The key changes at the window boundary. Expiration only cleans up old keys.
  const response = await fetch(new URL('/multi-exec', url), {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify([['INCR', key], ['EXPIRE', key, WINDOW_SECONDS]]),
    signal: AbortSignal.timeout(2000),
    redirect: 'error',
    cache: 'no-store',
  });
  if (!response.ok) throw new Error('Lead rate limit unavailable.');

  const [increment, expiry] = await response.json();
  const count = increment?.result;
  if (!Number.isSafeInteger(count) || count < 1 || expiry?.result !== 1) {
    throw new Error('Invalid lead rate limit response.');
  }
  return count > MAX_SUBMISSIONS ? retryAfter : 0;
}
