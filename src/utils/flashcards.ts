import type {
  Flashcard,
  FlashcardProgress,
  FlashcardProgressMap,
  ReviewRating,
  DeckStats,
} from '../types/flashcard';
import type { Prayer, PrayerSection, PrayerSegment, SegmentCondition, SpecialDay } from '../types/prayer';
import { isConditionActive, isRegularWeekdayCondition, SPECIAL_DAY_OPTIONS } from './conditions';
import { normalizeFlashcardHebrew } from './hebrew';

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

function getCardStationId(
  section: PrayerSection,
  segment: PrayerSegment,
  insertionDay: SpecialDay | 'all' | null,
): string | undefined {
  if (insertionDay && insertionDay !== 'all') {
    return `${INSERTION_FILTER_PREFIX}${insertionDay}`;
  }
  if (isRegularWeekdayCondition(section.when) && isRegularWeekdayCondition(segment.when)) {
    return section.id;
  }
  const cond = segment.when ?? section.when;
  if (
    cond &&
    cond !== 'yaaleh-veyavo' &&
    cond !== 'al-hanissim' &&
    !isRegularWeekdayCondition(cond)
  ) {
    return `${INSERTION_FILTER_PREFIX}${cond}`;
  }
  return undefined;
}

/**
 * Extract and deduplicate all unique words from a prayer (ignoring edge punctuation).
 * `filterId` can be:
 * - `'all'` or `undefined`: all sections and all segments (including all insertions)
 * - `'weekday'`: regular weekday text (base + summer + winter + regular-only)
 * - `'insertion:all'` or `'insertion:<SpecialDay>'`: only the matching insertion segments
 * - a section ID: segments in that section (filtered to regular weekday if the section is regular)
 */
export function buildFlashcardDeck(prayer: Prayer, filterId?: string): Flashcard[] {
  const seen = new Set<string>();
  const cards: Flashcard[] = [];
  const isInsertionFilter = Boolean(filterId?.startsWith(INSERTION_FILTER_PREFIX));
  const insertionDay = isInsertionFilter
    ? (filterId!.slice(INSERTION_FILTER_PREFIX.length) as SpecialDay | 'all')
    : null;
  const isWeekdayOnly = filterId === 'weekday';
  const targetSectionId =
    filterId && filterId !== 'all' && filterId !== 'weekday' && !isInsertionFilter
      ? filterId
      : undefined;

  for (const section of prayer.sections) {
    if (targetSectionId && section.id !== targetSectionId) continue;
    if (isWeekdayOnly && !isRegularWeekdayCondition(section.when)) continue;

    for (const segment of section.segments) {
      if (isWeekdayOnly && !isRegularWeekdayCondition(segment.when)) continue;
      if (targetSectionId && isRegularWeekdayCondition(section.when)) {
        if (!isRegularWeekdayCondition(segment.when)) continue;
      }
      if (insertionDay && !matchesInsertionDay(section.when, segment.when, insertionDay)) {
        continue;
      }

      for (const word of segment.words) {
        const key = normalizeFlashcardHebrew(word.he);
        if (!key || seen.has(key)) continue;
        seen.add(key);

        cards.push({
          id: `${prayer.nusach}:${prayer.id}:${key}`,
          he: key,
          tr: word.tr,
          ...(word.trAshk ? { trAshk: word.trAshk } : {}),
          en: word.en,
          sectionTitleEn: section.titleEn,
          sectionId: section.id,
          stationId: getCardStationId(section, segment, insertionDay),
        });
      }
    }
  }

  return cards;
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
