const CAMPAIGN_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];

function httpUrl(value: unknown, base?: string) {
  if (!value || typeof value !== 'string') return;

  try {
    const url = new URL(value, base);
    if (url.protocol === 'https:' || url.protocol === 'http:') return url;
  } catch {
    // Missing or malformed attribution should not block the lead.
  }
}

export function pagePath(value: unknown) {
  // Older clients may send a full URL. Never fall back to the original string.
  const base = typeof value === 'string' && value.startsWith('/') ? 'https://site.invalid' : undefined;
  return httpUrl(value, base)?.pathname.slice(0, 1000) ?? '';
}

export function referrerOrigin(value: unknown) {
  const origin = httpUrl(value)?.origin ?? '';
  return origin.length <= 1000 ? origin : '';
}

export function campaignFields(input: unknown) {
  const fields: Record<string, string> = {};
  if (!input || typeof input !== 'object' || Array.isArray(input)) return fields;

  for (const key of CAMPAIGN_KEYS) {
    const value = input instanceof URLSearchParams
      ? input.get(key)
      : (input as Record<string, unknown>)[key];
    if (typeof value !== 'string') continue;
    const cleaned = value.replace(/\s+/g, ' ').trim().slice(0, 160);
    if (cleaned) fields[key] = cleaned;
  }
  return fields;
}
