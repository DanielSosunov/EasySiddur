/**
 * Strips Hebrew cantillation marks (te'amim) and vowel points (nikud)
 * while preserving letters, maqaf, geresh, and punctuation.
 */
const NIKUD_AND_TEAMIM_REGEX = /[\u0591-\u05C7]/g;

export function stripNikud(text: string): string {
  return text.normalize('NFC').replace(NIKUD_AND_TEAMIM_REGEX, '');
}

export function formatHebrew(text: string, showNikud: boolean): string {
  const normalized = text.normalize('NFC');
  return showNikud ? normalized : stripNikud(normalized);
}
