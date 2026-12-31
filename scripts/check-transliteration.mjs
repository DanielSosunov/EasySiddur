import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';

/**
 * Checks that every prayer word and segment in src/data/edot-hamizrach/ and src/data/shared/
 * has a 1-to-1 alignment between Hebrew v-producing letters (dagesh-less ב or consonant ו)
 * and 'v'/'V' characters in transliteration (tr).
 *
 * NOTE: The pointed Hebrew (he, from Sefaria) is treated as the authority.
 * This script catches mismatches where AI-generated tr disagrees with he
 * (for example, writing 'be-' for a ב without a dagesh). It cannot detect an
 * error in the Hebrew pointing itself if tr matches that pointing.
 */

const REPO_ROOT = process.cwd();
const SCAN_DIRS = ['src/data/edot-hamizrach', 'src/data/shared'];

const HEBREW_CLUSTER_REGEX = /([\u05D0-\u05EA])([\u05B0-\u05C7]*)/g;
const VOWEL_MARK_REGEX = /[\u05B0-\u05BB\u05C7]/g;
const DAGESH = '\u05BC';
const HOLAM = '\u05B9';
const SHEVA = '\u05B0';

function getHebrewVEvents(he) {
  const clusters = Array.from(he.normalize('NFC').matchAll(HEBREW_CLUSTER_REGEX));
  const events = [];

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

function countV(tr) {
  return (tr.match(/[vV]/g) ?? []).length;
}

function lineNumberAt(text, index) {
  return text.slice(0, index).split('\n').length;
}

let wordCount = 0;
let segmentCount = 0;
const issues = [];

for (const dir of SCAN_DIRS) {
  const absDir = join(REPO_ROOT, dir);
  const files = readdirSync(absDir)
    .filter((f) => f.endsWith('.ts'))
    .sort();

  for (const file of files) {
    const absPath = join(absDir, file);
    const relPath = relative(REPO_ROOT, absPath).replace(/\\/g, '/');
    const content = readFileSync(absPath, 'utf8');

    // 1. Check every word entry: { he: '...', tr: '...', en: '...' }
    const wordRe = /\{\s*he:\s*'((?:\\'|[^'])*)',\s*tr:\s*'((?:\\'|[^'])*)',\s*en:\s*'((?:\\'|[^'])*)'/g;
    for (const m of content.matchAll(wordRe)) {
      const he = m[1];
      const tr = m[2];
      wordCount += 1;
      const events = getHebrewVEvents(he);
      const vCount = countV(tr);
      if (events.length !== vCount) {
        const line = lineNumberAt(content, m.index ?? 0);
        issues.push(
          `[WORD] ${relPath}:${line} — he="${he}" tr="${tr}" | expected ${events.length} v (${events.join(', ') || 'none'}), found ${vCount}`,
        );
      }
    }

    // 2. Check every segment sentence tr against the sum of its words' v-events
    const segRe =
      /id:\s*'([^']+)',(?:\s*(?:sourceRef|when|badge):\s*'(?:\\'|[^'])*',)*\s*tr:\s*'((?:\\'|[^'])*)',\s*en:\s*'(?:\\'|[^'])*',\s*words:\s*\[([\s\S]*?)\],/g;
    for (const m of content.matchAll(segRe)) {
      const segId = m[1];
      const segTr = m[2];
      const wordsBlock = m[3];
      const heWords = Array.from(wordsBlock.matchAll(/he:\s*'((?:\\'|[^'])*)'/g), (wm) => wm[1]);
      if (heWords.length === 0) continue;
      segmentCount += 1;
      const events = heWords.flatMap(getHebrewVEvents);
      const vCount = countV(segTr);
      if (events.length !== vCount) {
        const line = lineNumberAt(content, m.index ?? 0);
        issues.push(
          `[SEGMENT] ${relPath}:${line} (${segId}) — expected ${events.length} v from words, found ${vCount} in segment.tr="${segTr}"`,
        );
      }
    }
  }
}

if (issues.length > 0) {
  console.error(`Transliteration check failed with ${issues.length} mismatch(es):`);
  for (const issue of issues) {
    console.error(`  ${issue}`);
  }
  process.exit(1);
}

console.log(
  `Transliteration check passed: ${wordCount} words and ${segmentCount} segments aligned (he vs tr).`,
);
