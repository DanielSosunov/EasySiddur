import type { TranslitStyle } from '../types/prayer';

const VOWELS = new Set(['a', 'e', 'i', 'o', 'u']);

function needsBoundaryDash(left: string, right: string): boolean {
  if (!left || !right) return false;
  const a = left[left.length - 1].toLowerCase();
  const b = right[0].toLowerCase();

  // Keep a separator between identical vowels so "ka-a" or "ve-e" stays clear
  if (VOWELS.has(a) && a === b) return true;

  // Avoid creating accidental English digraphs across syllable boundaries
  const pair = a + b;
  if (pair === 'sh' || pair === 'ch' || pair === 'tz' || pair === 'ph' || pair === 'th') {
    return true;
  }

  return false;
}

function compactWord(word: string): string {
  const parts = word.split('-');
  if (parts.length <= 1) return word;

  // Identify at most ONE boundary worth keeping a dash at
  let dashIndex = -1;
  for (let i = 0; i < parts.length - 1; i++) {
    if (needsBoundaryDash(parts[i], parts[i + 1])) {
      dashIndex = i;
      break;
    }
  }

  let result = parts[0];
  for (let i = 1; i < parts.length; i++) {
    result += (i - 1 === dashIndex ? '-' : '') + parts[i];
  }
  return result;
}

/**
 * Formats a stressed transliteration string:
 * - 'beginner': full syllable dashes (e.g., "te-hi-la-TE-cha")
 * - 'advanced': smooth flow with stressed caps and at most 1 dash per word
 *               (e.g., "tehilaTEcha", "ka-aSHER", "ve-eZUZ")
 */
export function formatTranslit(text: string, style: TranslitStyle): string {
  if (style === 'beginner') return text;

  return text
    .split(/(\s+)/)
    .map((chunk) => (/\s+/.test(chunk) ? chunk : compactWord(chunk)))
    .join('');
}
