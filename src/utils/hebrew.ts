import type { BetRafePronunciation, WordToken } from '../types/prayer';

/**
 * Strips Hebrew cantillation marks (te'amim) and vowel points (nikud)
 * while preserving letters, maqaf, geresh, and punctuation.
 */
const NIKUD_AND_TEAMIM_REGEX = /[\u0591-\u05C7]/g;
const FLASHCARD_EDGE_PUNCT_REGEX = /^[,.:;?!׃]+|[,.:;?!׃]+$/g;
const HEBREW_CLUSTER_REGEX = /([\u05D0-\u05EA])([\u05B0-\u05C7]*)/g;
const VOWEL_MARK_REGEX = /[\u05B0-\u05BB\u05C7]/g;
const DAGESH = '\u05BC';
const HOLAM = '\u05B9';
const SHEVA = '\u05B0';

export type HebrewVEvent = 'bet' | 'vav';

/**
 * Lists every letter in a pointed Hebrew word that maps to a 'v'/'V' sound in
 * standard Sephardic transliteration: soft bet (ב without dagesh) or consonant vav (ו).
 */
export function getHebrewVEvents(he: string): HebrewVEvent[] {
  const clusters = Array.from(he.normalize('NFC').matchAll(HEBREW_CLUSTER_REGEX));
  const events: HebrewVEvent[] = [];

  for (let i = 0; i < clusters.length; i += 1) {
    const ch = clusters[i][1];
    const marks = clusters[i][2];

    if (ch === 'ב') {
      if (!marks.includes(DAGESH)) {
        events.push('bet');
      }
    } else if (ch === 'ו') {
      const vowels = marks.match(VOWEL_MARK_REGEX) ?? [];
      const hasDagesh = marks.includes(DAGESH);
      const isVowelHolam = vowels.length === 1 && vowels[0] === HOLAM && !hasDagesh;
      const prevHasSheva = i > 0 && clusters[i - 1][2].includes(SHEVA);

      if (vowels.length > 0 && !isVowelHolam) {
        events.push('vav');
      } else if (vowels.length === 0 && !hasDagesh) {
        events.push('vav');
      } else if (isVowelHolam && prevHasSheva) {
        events.push('vav');
      }
    }
  }

  return events;
}

function applyVEvents(tr: string, events: HebrewVEvent[], mode: BetRafePronunciation): string {
  if (mode === 'v' || events.length === 0) return tr;
  let idx = 0;
  return tr.replace(/[vV]/g, (ch) => {
    const event = events[idx++];
    if (event !== 'bet') return ch;
    return ch === 'V' ? 'B' : 'b';
  });
}

export function formatWordTranslit(
  he: string,
  tr: string,
  mode: BetRafePronunciation = 'v',
): string {
  if (mode === 'v') return tr;
  return applyVEvents(tr, getHebrewVEvents(he), mode);
}

export function formatSegmentTranslit(
  words: Pick<WordToken, 'he' | 'tr'>[],
  tr: string | undefined,
  mode: BetRafePronunciation = 'v',
): string {
  const source = tr ?? words.map((w) => w.tr).join(' ');
  if (mode === 'v') return source;

  const events = words.flatMap((w) => getHebrewVEvents(w.he));
  const vCount = (source.match(/[vV]/g) ?? []).length;
  if (events.length === vCount) {
    return applyVEvents(source, events, mode);
  }
  return words.map((w) => formatWordTranslit(w.he, w.tr, mode)).join(' ');
}

const LABEL_BET_RAFE_REPLACEMENTS: ReadonlyArray<readonly [RegExp, string]> = [
  [/\b([Vv])(e?['’])ahavta\b/g, '$1$2ahabta'],
  [/\b([Aa])vot\b/g, '$1bot'],
  [/\b([Gg])evurot\b/g, '$1eburot'],
  [/\b([Tt])eshuvah\b/g, '$1eshubah'],
  [/\b([Hh])ashivenu\b/g, '$1ashibenu'],
  [/\b([Hh])ashivah\b/g, '$1ashibah'],
  [/\b([Vv])(['’])yavo\b/g, '$1$2yabo'],
  [/\b([Hh])avdalah\b/g, '$1abdalah'],
  [/\b([Yy])oshvei\b/g, '$1oshbei'],
  [/\bVeitecha\b/g, 'Beitecha'],
  [/\bveitecha\b/g, 'beitecha'],
  [/\b([Ss])hevach\b/g, '$1hebach'],
  [/\b([Uu])chtov\b/g, '$1chtob'],
  [/\b([Mm])ashiv\b/g, '$1ashib'],
  [/\b([Bb])ekavod\b/g, '$1ekabod'],
  [/\bke-VOD\b/g, 'ke-BOD'],
];

/**
 * Applies the soft-bet (ב without dagesh) pronunciation toggle to UI labels,
 * titles, pills, badges, and kavana notes. Only targets verified soft-ב Hebrew
 * transliterations; vav (ו) words like V’haya, Vayomer, David, Kavana, and
 * Mitzvot stay 'v'.
 */
export function formatLabelTranslit(
  text: string,
  mode: BetRafePronunciation = 'v',
): string {
  if (mode === 'v') return text;
  let result = text;
  for (const [pattern, replacement] of LABEL_BET_RAFE_REPLACEMENTS) {
    result = result.replace(pattern, replacement);
  }
  return result;
}

export function stripNikud(text: string): string {
  return text.normalize('NFC').replace(NIKUD_AND_TEAMIM_REGEX, '');
}

export function formatHebrew(text: string, showNikud: boolean): string {
  const normalized = text.normalize('NFC');
  return showNikud ? normalized : stripNikud(normalized);
}

/**
 * Normalizes a Hebrew word for flashcard matching/display by trimming whitespace,
 * normalizing Unicode (NFC), and stripping surrounding sentence punctuation
 * while keeping letters, nikud, maqaf, and geresh intact.
 */
export function normalizeFlashcardHebrew(text: string): string {
  return text
    .normalize('NFC')
    .trim()
    .replace(FLASHCARD_EDGE_PUNCT_REGEX, '')
    .trim();
}
