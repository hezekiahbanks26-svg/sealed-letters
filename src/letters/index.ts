import { abdulLetter } from './abdul';
import { bisolaLetter } from './bisola';
import { boluLetter } from './bolu';
import { daddyLetter } from './daddy';
import { drMangaLetter } from './dr-manga';
import { mummyLetter } from './mummy';
import { pastorTLetter } from './pastor-t';
import { tobiLetter } from './tobi';
import { LetterData } from './types';

/**
 * Registry of all sealed end-of-year letters.
 * Add each new letter file here so it becomes accessible via `#<slug>` or `?to=<slug>`.
 */
export const LETTERS: Record<string, LetterData> = {
  b: bisolaLetter,
  bisola: bisolaLetter,
  manga: drMangaLetter,
  'dr-manga': drMangaLetter,
  abdul: abdulLetter,
  tobi: tobiLetter,
  'tobi-the-storyteller': tobiLetter,
  'pastor-t': pastorTLetter,
  pt: pastorTLetter,
  daddy: daddyLetter,
  dad: daddyLetter,
  'pastor-ken': daddyLetter,
  mummy: mummyLetter,
  mum: mummyLetter,
  mom: mummyLetter,
  bolu: boluLetter,
  boluwatife: boluLetter,
};

/**
 * Which letter loads if someone visits the bare root URL with no `#slug` or `?to=slug`.
 */
export const DEFAULT_LETTER_SLUG = 'b';

export function resolveLetterFromUrl(): { letter: LetterData | null; requestedSlug: string } {
  if (typeof window === 'undefined') {
    return { letter: LETTERS[DEFAULT_LETTER_SLUG], requestedSlug: DEFAULT_LETTER_SLUG };
  }

  const params = new URLSearchParams(window.location.search);
  const querySlug = params.get('to')?.trim().toLowerCase();
  const hashSlug = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
  const slug = querySlug || hashSlug || DEFAULT_LETTER_SLUG;

  return {
    letter: LETTERS[slug] ?? null,
    requestedSlug: slug,
  };
}
