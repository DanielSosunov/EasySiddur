import type {
  Flashcard,
  FlashcardProgress,
  FlashcardProgressMap,
  ReviewRating,
  DeckStats,
} from '../types/flashcard';
import type { Prayer, PrayerSection, SegmentCondition, SpecialDay } from '../types/prayer';
import { isConditionActive, isRegularWeekdayCondition, SPECIAL_DAY_OPTIONS } from './conditions';

const DAY_MS = 24 * 60 * 60 * 1000;
const DEFAULT_EASE = 2.5;
const MIN_EASE = 1.3;

export const INSERTION_FILTER_PREFIX = 'insertion:';

function matchesInsertionDay(
  sectionWhen: SegmentCondition | undefined,
  segmentWhen: SegmentCondition | undefined,
  day: SpecialDay | 'all',
): boolean {
  if (day === 'none') return false;
  if (day === 'all') {
    return (
      (sectionWhen !== undefined && !isRegularWeekdayCondition(sectionWhen)) ||
      (segmentWhen !== undefined && !isRegularWeekdayCondition(segmentWhen))
    );
  }
  const sectionIsInsertion =
    sectionWhen !== undefined &&
    !isRegularWeekdayCondition(sectionWhen) &&
    isConditionActive(sectionWhen, 'winter', day);
  if (sectionIsInsertion) {
    return isConditionActive(segmentWhen, 'winter', day);
  }
  return (
    segmentWhen !== undefined &&
    !isRegularWeekdayCondition(segmentWhen) &&
    isConditionActive(segmentWhen, 'winter', day)
  );
}

export function prayerHasSpecialInsertions(prayer: Prayer): boolean {
  return prayer.sections.some(
    (sec) =>
      (sec.when !== undefined && !isRegularWeekdayCondition(sec.when)) ||
      sec.segments.some(
        (seg) => seg.when !== undefined && !isRegularWeekdayCondition(seg.when),
      ),
  );
}

export function getWeekdaySections(prayer: Prayer): PrayerSection[] {
  return prayer.sections.filter((sec) => isRegularWeekdayCondition(sec.when));
}

export function getDefaultStudyFilter(prayer: Prayer): string {
  return prayerHasSpecialInsertions(prayer) ? 'weekday' : 'all';
}

export interface StudyInsertionOption {
  id: string;
  label: string;
}

export function getAvailableInsertionOptions(prayer: Prayer): StudyInsertionOption[] {
  if (!prayerHasSpecialInsertions(prayer)) return [];

  const options: StudyInsertionOption[] = [
    { id: `${INSERTION_FILTER_PREFIX}all`, label: 'All Insertions' },
  ];

  for (const opt of SPECIAL_DAY_OPTIONS) {
    if (opt.id === 'none') continue;
    const hasMatches = prayer.sections.some((sec) =>
      sec.segments.some(
        (seg) => seg.words.length > 0 && matchesInsertionDay(sec.when, seg.when, opt.id),
      ),
    );
    if (hasMatches) {
      options.push({ id: `${INSERTION_FILTER_PREFIX}${opt.id}`, label: opt.label });
    }
  }

  return options;
}

export function getInsertionInfo(
  prayer: Prayer,
  day: Exclude<SpecialDay, 'none'>,
): { sectionIds: string[]; locationLabel: string; previewHe: string } {
  const sectionIds: string[] = [];
  const sectionLabels: string[] = [];
  let previewHe = '';

  for (const sec of prayer.sections) {
    let matchedSection = false;
    for (const seg of sec.segments) {
      if (seg.words.length > 0 && matchesInsertionDay(sec.when, seg.when, day)) {
        if (!matchedSection) {
          sectionIds.push(sec.id);
          sectionLabels.push(sec.shortLabel ?? sec.titleEn);
          matchedSection = true;
        }
        if (!previewHe) {
          previewHe = seg.words
            .slice(0, 3)
            .map((w) => w.he)
            .join(' ');
        }
      }
    }
  }

  const locationLabel =
    sectionLabels.length === 0
      ? ''
      : sectionLabels.length <= 2
        ? `In ${sectionLabels.join(' & ')}`
        : `Across ${sectionLabels.length} sections (${sectionLabels.slice(0, 2).join(', ')}…)`;

  return { sectionIds, locationLabel, previewHe };
}

export function getStudyFilterLabel(prayer: Prayer, filterId?: string): string | null {
  if (!filterId || filterId === 'all') return null;
  if (filterId === 'weekday') return 'Regular Weekday';
  if (filterId.startsWith(INSERTION_FILTER_PREFIX)) {
    const day = filterId.slice(INSERTION_FILTER_PREFIX.length);
    if (day === 'all') return 'All Insertions';
    return SPECIAL_DAY_OPTIONS.find((o) => o.id === day)?.label ?? null;
  }
  return prayer.sections.find((s) => s.id === filterId)?.titleEn ?? null;
}

function buildSectionDeck(
  prayer: Prayer,
  section: PrayerSection,
  regularWeekdayOnly: boolean,
): Flashcard[] {
  const seen = new Set<string>();
  const cards: Flashcard[] = [];

  for (const segment of section.segments) {
    if (regularWeekdayOnly && isRegularWeekdayCondition(section.when)) {
      if (!isRegularWeekdayCondition(segment.when)) continue;
    }

    for (const word of segment.words) {
      const key = word.he.trim();
      if (!key || seen.has(key)) continue;
      seen.add(key);

      cards.push({
        id: `${prayer.nusach}:${prayer.id}:${section.id}:${key}`,
        he: word.he,
        tr: word.tr,
        en: word.en,
        sectionTitleEn: section.titleEn,
        sectionId: section.id,
      });
    }
  }

  return cards;
}

function buildInsertionDeck(
  prayer: Prayer,
  day: Exclude<SpecialDay, 'none'>,
): Flashcard[] {
  const scopeId = `${INSERTION_FILTER_PREFIX}${day}`;
  const scopeLabel = SPECIAL_DAY_OPTIONS.find((o) => o.id === day)?.label;
  const seen = new Set<string>();
  const cards: Flashcard[] = [];

  for (const section of prayer.sections) {
    for (const segment of section.segments) {
      if (!matchesInsertionDay(section.when, segment.when, day)) continue;

      for (const word of segment.words) {
        const key = word.he.trim();
        if (!key || seen.has(key)) continue;
        seen.add(key);

        cards.push({
          id: `${prayer.nusach}:${prayer.id}:${scopeId}:${key}`,
          he: word.he,
          tr: word.tr,
          en: word.en,
          sectionTitleEn: section.titleEn,
          sectionId: section.id,
          scopeLabel,
        });
      }
    }
  }

  return cards;
}

/**
 * Extract flashcards for a prayer or station, deduplicating only within each section/insertion
 * so studied/due progress is never shared across stations.
 * `filterId` can be:
 * - `'all'` or `undefined`: all weekday sections + all specific insertion decks
 * - `'weekday'`: all regular weekday sections
 * - `'insertion:all'`: all specific insertion decks
 * - `'insertion:<SpecialDay>'`: only the matching insertion deck
 * - a section ID: segments in that section (filtered to regular weekday if the section is regular)
 */
export function buildFlashcardDeck(prayer: Prayer, filterId?: string): Flashcard[] {
  if (filterId === 'weekday') {
    const cards: Flashcard[] = [];
    for (const section of getWeekdaySections(prayer)) {
      cards.push(...buildSectionDeck(prayer, section, true));
    }
    return cards;
  }

  if (filterId === `${INSERTION_FILTER_PREFIX}all`) {
    const cards: Flashcard[] = [];
    for (const opt of getAvailableInsertionOptions(prayer)) {
      if (opt.id === `${INSERTION_FILTER_PREFIX}all`) continue;
      const day = opt.id.slice(INSERTION_FILTER_PREFIX.length) as Exclude<SpecialDay, 'none'>;
      cards.push(...buildInsertionDeck(prayer, day));
    }
    return cards;
  }

  if (filterId?.startsWith(INSERTION_FILTER_PREFIX)) {
    const day = filterId.slice(INSERTION_FILTER_PREFIX.length) as Exclude<SpecialDay, 'none'>;
    return buildInsertionDeck(prayer, day);
  }

  if (!filterId || filterId === 'all') {
    const cards: Flashcard[] = [];
    if (prayerHasSpecialInsertions(prayer)) {
      for (const section of getWeekdaySections(prayer)) {
        cards.push(...buildSectionDeck(prayer, section, true));
      }
      for (const opt of getAvailableInsertionOptions(prayer)) {
        if (opt.id === `${INSERTION_FILTER_PREFIX}all`) continue;
        const day = opt.id.slice(INSERTION_FILTER_PREFIX.length) as Exclude<SpecialDay, 'none'>;
        cards.push(...buildInsertionDeck(prayer, day));
      }
    } else {
      for (const section of prayer.sections) {
        cards.push(...buildSectionDeck(prayer, section, false));
      }
    }
    return cards;
  }

  const targetSection = prayer.sections.find((s) => s.id === filterId);
  if (!targetSection) return [];
  return buildSectionDeck(prayer, targetSection, true);
}

/**
 * Return a new Fisher-Yates shuffled copy of the given flashcards.
 */
export function shuffleFlashcards(cards: Flashcard[]): Flashcard[] {
  const copy = [...cards];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Compute deck statistics (new, due, mastered) for a list of cards.
 */
export function getDeckStats(
  cards: Flashcard[],
  progressMap: FlashcardProgressMap,
  now = Date.now(),
): DeckStats {
  let newCount = 0;
  let dueCount = 0;
  let masteredCount = 0;

  for (const card of cards) {
    const p = progressMap[card.id];
    if (!p) {
      newCount += 1;
    } else {
      if (p.dueDate <= now) {
        dueCount += 1;
      }
      if (p.interval >= 7) {
        masteredCount += 1;
      }
    }
  }

  return {
    total: cards.length,
    newCount,
    dueCount,
    masteredCount,
  };
}

export interface SectionStudyStats extends DeckStats {
  seenCount: number;
  studiedCount: number;
  status: 'mastered' | 'practiced' | 'in-progress' | 'not-started';
}

/**
 * Compute detailed progress statistics for a prayer or section.
 */
export function getSectionStudyStats(
  cards: Flashcard[],
  progressMap: FlashcardProgressMap,
  now = Date.now(),
): SectionStudyStats {
  const base = getDeckStats(cards, progressMap, now);
  let studiedCount = 0;

  for (const card of cards) {
    const p = progressMap[card.id];
    if (p && p.repetitions >= 1) {
      studiedCount += 1;
    }
  }

  const seenCount = base.total - base.newCount;
  let status: SectionStudyStats['status'] = 'not-started';
  if (base.total > 0 && base.masteredCount === base.total) {
    status = 'mastered';
  } else if (base.total > 0 && studiedCount === base.total) {
    status = 'practiced';
  } else if (seenCount > 0) {
    status = 'in-progress';
  }

  return {
    ...base,
    seenCount,
    studiedCount,
    status,
  };
}

/**
 * Aggregate progress by unique Hebrew word across all stations of a prayer
 * (used for overall unique-word counts without double-counting shared words).
 */
export function getUniqueWordStats(
  prayer: Prayer,
  progressMap: FlashcardProgressMap,
  now = Date.now(),
): SectionStudyStats {
  const allStationCards = buildFlashcardDeck(prayer, 'all');
  const byWord = new Map<string, Flashcard[]>();

  for (const card of allStationCards) {
    const key = card.he.trim();
    if (!key) continue;
    const list = byWord.get(key);
    if (list) list.push(card);
    else byWord.set(key, [card]);
  }

  let newCount = 0;
  let dueCount = 0;
  let masteredCount = 0;
  let studiedCount = 0;

  for (const cards of byWord.values()) {
    let seen = false;
    let due = false;
    let mastered = false;
    let studied = false;

    for (const card of cards) {
      const p = progressMap[card.id];
      if (!p) continue;
      seen = true;
      if (p.dueDate <= now) due = true;
      if (p.interval >= 7) mastered = true;
      if (p.repetitions >= 1) studied = true;
    }

    if (!seen) newCount += 1;
    if (due) dueCount += 1;
    if (mastered) masteredCount += 1;
    if (studied) studiedCount += 1;
  }

  const total = byWord.size;
  const seenCount = total - newCount;
  let status: SectionStudyStats['status'] = 'not-started';
  if (total > 0 && masteredCount === total) {
    status = 'mastered';
  } else if (total > 0 && studiedCount === total) {
    status = 'practiced';
  } else if (seenCount > 0) {
    status = 'in-progress';
  }

  return {
    total,
    newCount,
    dueCount,
    masteredCount,
    seenCount,
    studiedCount,
    status,
  };
}

/**
 * Build the study queue: due cards first (oldest due first), then new cards.
 */
export function buildStudyQueue(
  cards: Flashcard[],
  progressMap: FlashcardProgressMap,
  now = Date.now(),
): Flashcard[] {
  const due: { card: Flashcard; dueDate: number }[] = [];
  const fresh: Flashcard[] = [];

  for (const card of cards) {
    const p = progressMap[card.id];
    if (!p) {
      fresh.push(card);
    } else if (p.dueDate <= now) {
      due.push({ card, dueDate: p.dueDate });
    }
  }

  due.sort((a, b) => a.dueDate - b.dueDate);
  return [...due.map((d) => d.card), ...fresh];
}

/**
 * SM-2 inspired scheduling for a single review rating.
 */
export function scheduleCard(
  cardId: string,
  prev: FlashcardProgress | undefined,
  rating: ReviewRating,
  now = Date.now(),
): FlashcardProgress {
  const ease = prev?.easeFactor ?? DEFAULT_EASE;
  const reps = prev?.repetitions ?? 0;
  const interval = prev?.interval ?? 0;

  let nextInterval: number;
  let nextReps: number;
  let nextEase = ease;

  switch (rating) {
    case 'again':
      nextReps = 0;
      nextInterval = 0;
      nextEase = Math.max(MIN_EASE, ease - 0.2);
      break;
    case 'hard':
      nextReps = reps + 1;
      nextInterval = interval === 0 ? 1 : Math.max(1, Math.round(interval * 1.2));
      nextEase = Math.max(MIN_EASE, ease - 0.15);
      break;
    case 'good':
      nextReps = reps + 1;
      if (reps === 0) nextInterval = 1;
      else if (reps === 1) nextInterval = 6;
      else nextInterval = Math.max(1, Math.round(interval * ease));
      break;
    case 'easy':
      nextReps = reps + 1;
      if (reps === 0) nextInterval = 4;
      else if (reps === 1) nextInterval = 8;
      else nextInterval = Math.max(1, Math.round(interval * ease * 1.3));
      nextEase = ease + 0.15;
      break;
  }

  const dueDate = rating === 'again' ? now : now + nextInterval * DAY_MS;

  return {
    cardId,
    interval: nextInterval,
    easeFactor: Number(nextEase.toFixed(2)),
    repetitions: nextReps,
    dueDate,
    lastReviewed: now,
  };
}

/**
 * Human-readable preview of the next interval for each rating button.
 */
export function formatIntervalPreview(
  prev: FlashcardProgress | undefined,
  rating: ReviewRating,
): string {
  if (rating === 'again') return '< 1m';
  const simulated = scheduleCard('preview', prev, rating, 0);
  const days = simulated.interval;
  if (days <= 0) return '< 1d';
  if (days === 1) return '1d';
  if (days < 30) return `${days}d`;
  const months = Math.round(days / 30);
  return `${months}mo`;
}
