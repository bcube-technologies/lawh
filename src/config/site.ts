const env = import.meta.env;

export const iosUrl = env.PUBLIC_IOS_APP_URL || 'https://apps.apple.com/us/app/lawh/id6761894751';
export const androidUrl =
  env.PUBLIC_ANDROID_APP_URL || 'https://play.google.com/store/apps/details?id=com.bcube.lawh';
// Optional. Apple's provider token, from an App Store Connect campaign link.
export const iosProviderToken = env.PUBLIC_IOS_PROVIDER_TOKEN || '';

// Analytics is off when the key is empty.
export const posthogKey = env.PUBLIC_POSTHOG_KEY || '';
export const posthogHost = (env.PUBLIC_POSTHOG_HOST || 'https://us.i.posthog.com').replace(/\/+$/, '');

/** `placement` says which button was used. Keep it to lowercase letters and underscores. */
export const downloadPath = (placement: string) => `/download?placement=${placement}`;

export const contactEmail = env.PUBLIC_CONTACT_EMAIL || 'lawh@bcube.tech';

// Free tier. Keep in step with lawh-backend/app/core/config.py.
export const freeDailyLimit = env.PUBLIC_FREE_DAILY_LIMIT || '1';
export const freeMonthlyLimit = env.PUBLIC_FREE_MONTHLY_LIMIT || '3';
export const freeMonthlyWordLimit = env.PUBLIC_FREE_MONTHLY_WORD_LIMIT || '5';

export const monthlyPrice = env.PUBLIC_MONTHLY_PRICE || '1';
export const yearlyPrice = env.PUBLIC_YEARLY_PRICE || '10';

const plural = (count: string, noun: string) => (count === '1' ? noun : `${noun}es`);

export const freeAudioSummary = `${freeDailyLimit} audio ${plural(freeDailyLimit, 'search')} a day, up to ${freeMonthlyLimit} a month`;
export const freeWordSummary = `${freeMonthlyWordLimit} word ${plural(freeMonthlyWordLimit, 'search')} a month`;

export const siteDescription =
  'Shazam for Quran: hear a verse and Lawh identifies it in seconds, with Arabic, transliteration and translation. Then search every word. Free on iOS and Android.';

export const howItWorksVideo = {
  src: '/videos/lawh-how-it-works.mp4',
  poster: '/images/home/how-it-works.jpg',
  name: 'How Lawh works',
  description:
    'A 30-second look at Lawh: hear a verse, see it identified, read the Arabic, transliteration and translation, search any word, then save and share.',
  uploadDate: '2026-12-03T00:00:00+00:00',
  duration: 'PT30S',
};

export const wordSearchVideo = {
  src: '/videos/lawh-word-search.mp4',
  poster: '/images/home/word-search-video.jpg',
  name: 'Word search in Lawh',
  description:
    'A 30-second look at word search in Lawh: search a word, see how often it occurs in the Quran, refine the results and compare two ayahs.',
  uploadDate: '2026-12-03T00:00:00+00:00',
  duration: 'PT30S',
};
