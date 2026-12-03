import type { CaptureResult } from 'posthog-js';
import { posthogHost, posthogKey } from '../config/site';

// Search words and ad-click identifiers, which posthog-js collects by default.
const DENIED_PROPERTIES = [
  'ph_keyword', 'gad_source', 'mc_cid', 'gclid', 'gclsrc', 'dclid', 'gbraid', 'wbraid', 'fbclid', 'msclkid', 'twclid',
  'li_fat_id', 'igshid', 'ttclid', 'rdt_cid', 'epik', 'qclid', 'sccid', 'oppref', 'bfcid', 'irclid', '_kx',
];

/** Drops the fragment and every query parameter except utm_*. */
const cleanUrl = (value: string) => {
  try {
    const url = new URL(value);
    for (const key of [...url.searchParams.keys()]) {
      if (!key.startsWith('utm_')) url.searchParams.delete(key);
    }
    url.hash = '';
    return url.href;
  } catch {
    return value;
  }
};

const cleanEvent = (event: CaptureResult | null) => {
  if (!event) return event;
  for (const [key, value] of Object.entries(event.properties)) {
    if (typeof value === 'string' && /^https?:\/\//.test(value)) event.properties[key] = cleanUrl(value);
  }
  return event;
};

const load = async () => {
  try {
    const { default: posthog } = await import('posthog-js');
    posthog.init(posthogKey, {
      api_host: posthogHost,
      // Also needs cookieless tracking enabled in the PostHog project, or events are ignored.
      cookieless_mode: 'always',
      person_profiles: 'never',
      capture_pageview: true,
      capture_pageleave: true,
      // Store buttons send their own event, below.
      autocapture: { css_selector_ignorelist: ['a[data-store]'] },
      before_send: cleanEvent,
      property_denylist: DENIED_PROPERTIES,
      advanced_disable_flags: true,
      capture_dead_clicks: false,
      capture_exceptions: false,
      capture_heatmaps: false,
      capture_performance: false,
      disable_conversations: true,
      disable_external_dependency_loading: true,
      disable_product_tours: true,
      disable_session_recording: true,
      disable_surveys: true,
      disable_web_experiments: true,
    });
    return posthog;
  } catch {
    // Analytics must never affect the page.
    return null;
  }
};

let loading: ReturnType<typeof load> | undefined;
const start = () => (loading ??= load());

if (posthogKey) {
  // Listens from the start, so a click made before PostHog has loaded still counts.
  document.addEventListener('click', async (event) => {
    const link = (event.target as Element).closest<HTMLAnchorElement>('a[data-store]');
    if (!link) return;
    const { store, placement } = link.dataset;
    (await start())?.capture('download_store_selected', { store, placement });
  });
  if ('requestIdleCallback' in window) requestIdleCallback(() => void start(), { timeout: 1000 });
  else setTimeout(() => void start(), 1000);
}
