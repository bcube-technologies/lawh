// Nothing is stored in the browser, so the visit's source has to travel in the link to /download.
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
const MAX_LENGTH = 100;

const externalReferrer = () => {
  try {
    const { hostname } = new URL(document.referrer);
    return hostname === location.hostname ? '' : hostname;
  } catch {
    return '';
  }
};

const incoming = new URLSearchParams(location.search);
const source = new Map<string, string>();
for (const key of UTM_KEYS) {
  const value = incoming.get(key);
  if (value) source.set(key, value.slice(0, MAX_LENGTH));
}
const ref = externalReferrer();
if (ref) source.set('ref', ref.slice(0, MAX_LENGTH));

if (source.size > 0) {
  document.querySelectorAll<HTMLAnchorElement>('a[href^="/download"]').forEach((link) => {
    const url = new URL(link.href);
    source.forEach((value, key) => url.searchParams.set(key, value));
    link.href = url.pathname + url.search;
  });
}
