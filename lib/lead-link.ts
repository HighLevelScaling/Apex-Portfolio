// One website/ad link check shared by the lead form and POST /api/leads,
// so the browser and the server always agree.

export const LINK_LIMIT = 1000;

/** Forms rendered with askForLink. The link is required for these sources. */
export const AUDIT_SOURCES = ['ad_studio_audit', 'audit_landing'];

export const LINK_REQUIRED_ERROR = 'Please add your website or a link to an ad.';
export const LINK_INVALID_ERROR =
  'That link does not look right. Please enter a website address like example.com.';

/**
 * Returns the link as a full http(s) URL, or '' when it is missing or invalid.
 * A link typed without a scheme is treated as https://.
 */
export function leadLink(value: unknown) {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > LINK_LIMIT) return '';

  try {
    const url = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`);
    const host = url.hostname;
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return '';
    // "mailto:me@example.com" or "me@example.com" would otherwise parse as a login for a site.
    if (url.username || url.password) return '';
    if (!host.includes('.') || host.startsWith('.') || host.endsWith('.')) return '';
    return url.href;
  } catch {
    return '';
  }
}

/** The message to show the visitor, or '' when the link is acceptable. */
export function leadLinkError(value: unknown, required: boolean) {
  const missing =
    value === undefined || value === null || (typeof value === 'string' && !value.trim());
  if (missing) return required ? LINK_REQUIRED_ERROR : '';
  return leadLink(value) ? '' : LINK_INVALID_ERROR;
}
