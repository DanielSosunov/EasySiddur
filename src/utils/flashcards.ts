import type {
  Flashcard,
  FlashcardProgress,
  FlashcardProgressMap,
  ReviewRating,
  DeckStats,
} from '../types/flashcard';
import type { Prayer } from '../types/prayer';

const DAY_MS = 24 * 60 * 60 * 1000;
const DEFAULT_EASE = 2.5;
const MIN_EASE = 1.3;

/**
 * Extract and deduplicate all unique words from a prayer (optionally filtered by sectionId).
 */
export function buildFlashcardDeck(prayer: Prayer, sectionId?: string): Flashcard[] {
  const seen = new Set<string>();
  const cards: Flashcard[] = [];

  for (const section of prayer.sections) {
    if (sectionId && section.id !== sectionId) continue;

    for (const segment of section.segments) {
      for (const word of segment.words) {
        const key = word.he.trim();
        if (!key || seen.has(key)) continue;
        seen.add(key);

        cards.push({
          id: `${prayer.nusach}:${prayer.id}:${key}`,
          he: word.he,
          tr: word.tr,
          en: word.en,
          sectionTitleEn: section.titleEn,
          sectionId: section.id,
        });
      }
    }
  }

  return cards;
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
  } else if (base.total > 0 && studiedCount === base.total && base.dueCount === 0) {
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
