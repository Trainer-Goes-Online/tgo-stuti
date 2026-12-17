'use client';

import { readAttribution } from '@/lib/attribution';
import { ATTR_COOKIE, readAttrCookie, type Attribution } from '@/lib/attribution-edge';
import { readCookie } from '@/lib/client-signals';

/**
 * The ad behind this visit, as Cal embed config. `metadata[x]` comes back in
 * Cal's booking webhook as payload.metadata.x; the plain utm_* keys show on the
 * booking inside Cal. Empty values are left out.
 *
 * The names follow our ad urls: medium = campaign, campaign = ad set,
 * content = ad, term = ad id, source = placement.
 */
export function calTracking(): Record<string, string> {
  const a = savedAd();
  const all: Record<string, string | undefined> = {
    'metadata[campaign_name]': a.utmMedium,
    'metadata[adset_name]': a.utmCampaign,
    'metadata[ad_name]': a.utmContent,
    'metadata[ad_id]': a.utmTerm,
    'metadata[placement]': a.utmSource,
    utm_source: a.utmSource,
    utm_medium: a.utmMedium,
    utm_campaign: a.utmCampaign,
    utm_content: a.utmContent,
    utm_term: a.utmTerm,
  };
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(all)) if (v) out[k] = v;
  return out;
}

/* Cookie first: middleware sets it before any script runs, while localStorage
   may not be written yet when the booking page is the first page opened. */
function savedAd(): Partial<Attribution> {
  try {
    const c = readAttrCookie(readCookie(ATTR_COOKIE));
    if (c.utmSource || c.utmMedium || c.utmCampaign || c.utmContent || c.utmTerm) return c;
  } catch {
    /* unreadable cookie: use the stored copy */
  }
  return readAttribution();
}

/** The same details on Cal's own booking page link. */
export function withCalTracking(url: string): string {
  const q = new URLSearchParams(calTracking()).toString();
  return url && q ? `${url}?${q}` : url;
}
