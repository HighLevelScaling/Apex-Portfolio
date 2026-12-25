const CAMPAIGN_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
// Ad platform click IDs. These run longer than campaign names.
const CLICK_ID_KEYS = ['fbclid', 'gclid', 'msclkid', 'ttclid'];
const CAMPAIGN_LIMIT = 160;
const CLICK_ID_LIMIT = 500;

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

  for (const key of [...CAMPAIGN_KEYS, ...CLICK_ID_KEYS]) {
    const limit = CLICK_ID_KEYS.includes(key) ? CLICK_ID_LIMIT : CAMPAIGN_LIMIT;
    const value = input instanceof URLSearchParams
      ? input.get(key)
      : (input as Record<string, unknown>)[key];
    if (typeof value !== 'string') continue;
    const cleaned = value.replace(/\s+/g, ' ').trim().slice(0, limit);
    if (cleaned) fields[key] = cleaned;
  }
  return fields;
}

const VISIT_KEY = 'apex_visit';

type Visit = { referrer: string; utm: Record<string, string> };

function readVisit(): Visit {
  try {
    const stored = JSON.parse(window.sessionStorage.getItem(VISIT_KEY) ?? '{}');
    return { referrer: referrerOrigin(stored?.referrer), utm: campaignFields(stored?.utm) };
  } catch {
    // Storage can be blocked. Attribution is optional.
    return { referrer: '', utm: {} };
  }
}

/** Campaign and referrer for this visit. A tagged URL wins over what was remembered. */
export function visitAttribution(): Visit {
  const utm = campaignFields(new URLSearchParams(window.location.search));
  const referrer = referrerOrigin(document.referrer);
  const external = referrer === window.location.origin ? '' : referrer;
  if (Object.keys(utm).length) return { referrer: external, utm };

  const stored = readVisit();
  return { referrer: stored.referrer || external, utm: stored.utm };
}

/** Keep the ad or link that brought the visitor here while they browse other pages. */
export function rememberVisit() {
  try {
    window.sessionStorage.setItem(VISIT_KEY, JSON.stringify(visitAttribution()));
  } catch {
    // Storage can be blocked. Attribution is optional.
  }
}
