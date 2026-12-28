import type { FlashcardProgressMap } from '../types/flashcard';

/**
 * Formats a timestamp into a local calendar date key (YYYY-MM-DD).
 */
export function toLocalDateKey(timestamp = Date.now()): string {
  const d = new Date(timestamp);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function shiftLocalDateKey(dateKey: string, deltaDays: number): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + deltaDays);
  return toLocalDateKey(dt.getTime());
}

/**
 * Merges explicitly recorded study days with any `lastReviewed` timestamps
 * already stored in flashcard progress.
 */
export function getMergedStudyDays(
  storedDays: string[],
  progressMap: FlashcardProgressMap,
): string[] {
  const set = new Set<string>(storedDays);
  for (const progress of Object.values(progressMap)) {
    if (progress?.lastReviewed) {
      set.add(toLocalDateKey(progress.lastReviewed));
    }
  }
  return Array.from(set).sort();
}

export interface StreakSummary {
  currentStreak: number;
  bestStreak: number;
  studiedToday: boolean;
  totalStudyDays: number;
}

export function getStreakSummary(
  storedDays: string[],
  progressMap: FlashcardProgressMap,
  now = Date.now(),
): StreakSummary {
  const days = getMergedStudyDays(storedDays, progressMap);
  const daySet = new Set(days);
  const today = toLocalDateKey(now);
  const yesterday = shiftLocalDateKey(today, -1);
  const studiedToday = daySet.has(today);

  let currentStreak = 0;
  let cursor = studiedToday ? today : daySet.has(yesterday) ? yesterday : null;
  while (cursor && daySet.has(cursor)) {
    currentStreak += 1;
    cursor = shiftLocalDateKey(cursor, -1);
  }

  let bestStreak = 0;
  let run = 0;
  let prev: string | null = null;
  for (const day of days) {
    if (prev && shiftLocalDateKey(prev, 1) === day) {
      run += 1;
    } else {
      run = 1;
    }
    if (run > bestStreak) bestStreak = run;
    prev = day;
  }

  return {
    currentStreak,
    bestStreak,
    studiedToday,
    totalStudyDays: days.length,
  };
}
