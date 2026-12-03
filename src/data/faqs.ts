import { freeAudioSummary, freeWordSummary } from '../config/site';

export interface Faq {
  question: string;
  answer: string;
}

// Single source for the visible FAQ and the FAQPage structured data.
export const faqs: Faq[] = [
  {
    question: 'What is Lawh?',
    answer:
      'A Quran companion. Identify a verse from recitation or audio, then explore the Quran through word search: find words in Arabic, English or transliteration, see their occurrences and forms, and compare ayahs.',
  },
  {
    question: 'Is it free?',
    answer: `Yes. The free plan includes ${freeAudioSummary}, and ${freeWordSummary}. Premium removes the limits and the ads.`,
  },
  {
    question: 'Does the reciter or recitation style matter?',
    answer:
      "Lawh is built to recognise recitation across different reciters and styles, whether it's your imam, a recording or your own voice.",
  },
  {
    question: 'Is there a Shazam for the Quran?',
    answer:
      "That's what Lawh does first. Tap record while a recitation plays and Lawh identifies the verse, with the Arabic, transliteration and translation. Then it goes further, letting you explore every word.",
  },
  {
    question: 'How can I search the Quran with Lawh?',
    answer: 'Search in Arabic, English or transliteration, even with part of a word.',
  },
  {
    question: 'What can I discover through word search?',
    answer:
      'How often a word appears, where it occurs, the different forms it takes, and whether two Arabic words ever appear together.',
  },
  {
    question: 'Can I use Lawh during Taraweeh and Ramadan?',
    answer:
      "Yes. It's made for moments like Taraweeh and Tahajjud, so you can identify what the imam recited and return to it later.",
  },
  {
    question: 'Can I give feedback?',
    answer: 'Please do. Write to us any time; we read every message and reply within 48 hours.',
  },
];
