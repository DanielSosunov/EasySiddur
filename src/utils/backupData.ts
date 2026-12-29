import { getPrayer } from '../data/prayers';
import type { FlashcardProgress, FlashcardProgressMap } from '../types/flashcard';
import type {
  DisplayMode,
  HebrewFont,
  PrayerId,
  ReaderSettings,
  SeasonOption,
  SpecialDay,
  TextScale,
} from '../types/prayer';
import { SPECIAL_DAY_OPTIONS } from './conditions';
import { getAvailableInsertionOptions, INSERTION_FILTER_PREFIX } from './flashcards';
import { normalizeFlashcardHebrew } from './hebrew';
import { getMergedStudyDays, toLocalDateKey } from './studyStreak';

export const BACKUP_FORMAT = 'easy-siddur-backup' as const;
export const BACKUP_VERSION = 1 as const;

export const VALID_PRAYERS: readonly PrayerId[] = [
  'birkat-hatorah',
  'shema',
  'ashrei',
  'amidah',
  'aleinu',
];

const VALID_DISPLAY_MODES: readonly DisplayMode[] = ['sentence', 'vocab'];
const VALID_HEBREW_FONTS: readonly HebrewFont[] = ['frank', 'noto', 'heebo'];
const VALID_TEXT_SCALES: readonly TextScale[] = ['sm', 'md', 'lg', 'xl'];
const VALID_SEASONS: readonly SeasonOption[] = ['summer', 'winter'];
const VALID_SPECIAL_DAYS: readonly SpecialDay[] = SPECIAL_DAY_OPTIONS.map((o) => o.id);

export interface GameStatsStorage {
  studyDays: string[];
  studiedStations?: string[];
}

export const DEFAULT_GAME_STATS: GameStatsStorage = {
  studyDays: [],
  studiedStations: [],
};

export const DEFAULT_SETTINGS: ReaderSettings = {
  nusach: 'edot-hamizrach',
  prayer: 'aleinu',
  showHebrew: true,
  showTranslit: true,
  showEnglish: true,
  showNikud: true,
  displayMode: 'vocab',
  hebrewFont: 'frank',
  textScale: 'md',
  englishTextScale: 'md',
  darkMode: false,
  season: 'winter',
  specialDay: 'none',
};

export interface EasySiddurBackup {
  format: typeof BACKUP_FORMAT;
  version: typeof BACKUP_VERSION;
  exportedAt: string;
  data: {
    settings: ReaderSettings;
    flashcardProgress: FlashcardProgressMap;
    gameStats: GameStatsStorage;
  };
}

export type ImportMode = 'replace' | 'merge';

export interface ParsedBackup {
  exportedAt: string | null;
  version: number;
  settings: ReaderSettings;
  hasSettings: boolean;
  flashcardProgress: FlashcardProgressMap;
  hasFlashcardProgress: boolean;
  gameStats: GameStatsStorage;
  hasGameStats: boolean;
  cardCount: number;
  masteredCount: number;
  studyDayCount: number;
  skippedEntries: number;
}

export type ParseBackupResult =
  | { ok: true; backup: ParsedBackup }
  | { ok: false; error: string };

export interface CurrentUserData {
  settings: ReaderSettings;
  flashcardProgress: FlashcardProgressMap;
  gameStats: GameStatsStorage;
}

export interface ImportSummaryStats {
  addedCards: number;
  updatedCards: number;
  keptCards: number;
  addedStudyDays: number;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isValidOption<T extends string>(value: unknown, allowed: readonly T[]): value is T {
  return typeof value === 'string' && (allowed as readonly string[]).includes(value);
}

function isDateKey(value: unknown): value is string {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value);
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

export function sanitizeSettings(
  raw: unknown,
  fallback: ReaderSettings = DEFAULT_SETTINGS,
): ReaderSettings {
  if (!isPlainObject(raw)) return { ...fallback };

  const textScale = isValidOption(raw.textScale, VALID_TEXT_SCALES)
    ? raw.textScale
    : fallback.textScale;

  const englishTextScale = isValidOption(raw.englishTextScale, VALID_TEXT_SCALES)
    ? raw.englishTextScale
    : isValidOption(raw.textScale, VALID_TEXT_SCALES)
      ? raw.textScale
      : fallback.englishTextScale;

  const next: ReaderSettings = {
    nusach: 'edot-hamizrach',
    prayer: isValidOption(raw.prayer, VALID_PRAYERS) ? raw.prayer : fallback.prayer,
    showHebrew: typeof raw.showHebrew === 'boolean' ? raw.showHebrew : fallback.showHebrew,
    showTranslit:
      typeof raw.showTranslit === 'boolean' ? raw.showTranslit : fallback.showTranslit,
    showEnglish: typeof raw.showEnglish === 'boolean' ? raw.showEnglish : fallback.showEnglish,
    showNikud: typeof raw.showNikud === 'boolean' ? raw.showNikud : fallback.showNikud,
    displayMode: isValidOption(raw.displayMode, VALID_DISPLAY_MODES)
      ? raw.displayMode
      : fallback.displayMode,
    hebrewFont: isValidOption(raw.hebrewFont, VALID_HEBREW_FONTS)
      ? raw.hebrewFont
      : fallback.hebrewFont,
    textScale,
    englishTextScale,
    darkMode: typeof raw.darkMode === 'boolean' ? raw.darkMode : fallback.darkMode,
    season: isValidOption(raw.season, VALID_SEASONS) ? raw.season : fallback.season,
    specialDay: isValidOption(raw.specialDay, VALID_SPECIAL_DAYS)
      ? raw.specialDay
      : fallback.specialDay,
  };

  if (!next.showHebrew && !next.showTranslit && !next.showEnglish) {
    next.showHebrew = true;
  }

  return next;
}

function sanitizeCardProgress(key: string, raw: unknown): FlashcardProgress | null {
  if (!isPlainObject(raw)) return null;
  if (
    !isFiniteNumber(raw.interval) ||
    raw.interval < 0 ||
    !isFiniteNumber(raw.easeFactor) ||
    raw.easeFactor < 1 ||
    !isFiniteNumber(raw.repetitions) ||
    raw.repetitions < 0 ||
    !isFiniteNumber(raw.dueDate)
  ) {
    return null;
  }

  const cardId =
    typeof raw.cardId === 'string' && raw.cardId.trim() ? raw.cardId.trim() : key;
  if (!cardId) return null;

  const entry: FlashcardProgress = {
    cardId,
    interval: raw.interval,
    easeFactor: Number(raw.easeFactor.toFixed(2)),
    repetitions: Math.floor(raw.repetitions),
    dueDate: raw.dueDate,
  };

  if (isFiniteNumber(raw.lastReviewed) && raw.lastReviewed >= 0) {
    entry.lastReviewed = raw.lastReviewed;
  }

  return entry;
}

export function normalizeStudyDays(days: string[]): string[] {
  return Array.from(new Set(days.filter((d) => isDateKey(d)))).sort();
}

export function normalizeStudiedStations(stations: unknown): string[] {
  if (!Array.isArray(stations)) return [];
  return Array.from(
    new Set(
      stations
        .filter((s): s is string => typeof s === 'string')
        .map((s) => s.trim())
        .filter(Boolean),
    ),
  );
}

export function createBackupPayload(current: CurrentUserData): EasySiddurBackup {
  return {
    format: BACKUP_FORMAT,
    version: BACKUP_VERSION,
    exportedAt: new Date().toISOString(),
    data: {
      settings: sanitizeSettings(current.settings),
      flashcardProgress: { ...current.flashcardProgress },
      gameStats: {
        studyDays: getMergedStudyDays(
          normalizeStudyDays(current.gameStats.studyDays),
          current.flashcardProgress,
        ),
        studiedStations: normalizeStudiedStations(current.gameStats.studiedStations),
      },
    },
  };
}

export function getBackupFilename(now = Date.now()): string {
  return `easy-siddur-backup-${toLocalDateKey(now)}.json`;
}

export function parseBackupJson(rawText: string): ParseBackupResult {
  const trimmed = rawText.trim();
  if (!trimmed) {
    return { ok: false, error: 'Please choose a backup file or paste backup JSON first.' };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    return { ok: false, error: 'Invalid JSON syntax. Please check the backup file.' };
  }

  if (!isPlainObject(parsed)) {
    return { ok: false, error: 'Backup file must contain a JSON object.' };
  }

  if ('format' in parsed && parsed.format !== BACKUP_FORMAT) {
    return {
      ok: false,
      error: 'This file is not an Easy Siddur backup.',
    };
  }

  let version = 1;
  if ('version' in parsed && parsed.version !== undefined) {
    if (!isFiniteNumber(parsed.version) || parsed.version < 1) {
      return { ok: false, error: 'Invalid backup version.' };
    }
    if (parsed.version > BACKUP_VERSION) {
      return {
        ok: false,
        error: `Backup version ${parsed.version} is newer than this app supports (v${BACKUP_VERSION}).`,
      };
    }
    version = parsed.version;
  }

  const container: Record<string, unknown> | null = isPlainObject(parsed.data)
    ? parsed.data
    : 'format' in parsed
      ? null
      : parsed;

  if (!container) {
    return { ok: false, error: 'Backup is missing its data payload.' };
  }

  const hasSettings = 'settings' in container && container.settings !== undefined;
  const hasFlashcardProgress =
    'flashcardProgress' in container && container.flashcardProgress !== undefined;
  const hasGameStats = 'gameStats' in container && container.gameStats !== undefined;

  if (!hasSettings && !hasFlashcardProgress && !hasGameStats) {
    return {
      ok: false,
      error: 'No settings or study progress found in this backup.',
    };
  }

  if (hasSettings && !isPlainObject(container.settings)) {
    return { ok: false, error: 'Backup settings section is invalid.' };
  }

  const settings = hasSettings
    ? sanitizeSettings(container.settings, DEFAULT_SETTINGS)
    : { ...DEFAULT_SETTINGS };

  const flashcardProgress: FlashcardProgressMap = {};
  let skippedEntries = 0;
  let totalRawCards = 0;

  if (hasFlashcardProgress) {
    if (!isPlainObject(container.flashcardProgress)) {
      return { ok: false, error: 'Backup flashcardProgress section is invalid.' };
    }
    const entries = Object.entries(container.flashcardProgress);
    totalRawCards = entries.length;
    for (const [key, value] of entries) {
      const sanitized = sanitizeCardProgress(key, value);
      if (sanitized) {
        flashcardProgress[sanitized.cardId] = sanitized;
      } else {
        skippedEntries += 1;
      }
    }
    if (totalRawCards > 0 && Object.keys(flashcardProgress).length === 0) {
      return {
        ok: false,
        error: 'Flashcard progress entries in this backup could not be read.',
      };
    }
  }

  let studyDays: string[] = [];
  let studiedStations: string[] = [];
  if (hasGameStats) {
    if (!isPlainObject(container.gameStats) || !Array.isArray(container.gameStats.studyDays)) {
      return { ok: false, error: 'Backup gameStats.studyDays section is invalid.' };
    }
    studyDays = normalizeStudyDays(
      container.gameStats.studyDays.filter((item): item is string => typeof item === 'string'),
    );
    studiedStations = normalizeStudiedStations(container.gameStats.studiedStations);
  }

  const normalizedProgress = hasFlashcardProgress
    ? normalizeFlashcardProgress(flashcardProgress).normalized
    : flashcardProgress;

  const cardValues = Object.values(normalizedProgress);
  const masteredCount = cardValues.filter((c) => c.interval >= 7).length;

  return {
    ok: true,
    backup: {
      exportedAt: typeof parsed.exportedAt === 'string' ? parsed.exportedAt : null,
      version,
      settings,
      hasSettings,
      flashcardProgress: normalizedProgress,
      hasFlashcardProgress,
      gameStats: { studyDays, studiedStations },
      hasGameStats,
      cardCount: cardValues.length,
      masteredCount,
      studyDayCount: studyDays.length,
      skippedEntries,
    },
  };
}

let cachedScopePrefixesByPrayer: Map<PrayerId, string[]> | null = null;

function getScopePrefixesByPrayer(): Map<PrayerId, string[]> {
  if (cachedScopePrefixesByPrayer) return cachedScopePrefixesByPrayer;
  const map = new Map<PrayerId, string[]>();

  for (const prayerId of VALID_PRAYERS) {
    const prayer = getPrayer('edot-hamizrach', prayerId);
    const prefixes: string[] = [];
    for (const sec of prayer.sections) {
      prefixes.push(`${sec.id}:`);
    }
    for (const opt of getAvailableInsertionOptions(prayer)) {
      if (opt.id !== `${INSERTION_FILTER_PREFIX}all`) {
        prefixes.push(`${opt.id}:`);
      }
    }
    prefixes.sort((a, b) => b.length - a.length);
    map.set(prayerId, prefixes);
  }

  cachedScopePrefixesByPrayer = map;
  return map;
}

function toCanonicalSharedCardId(rawCardId: string): string {
  const scopePrefixesByPrayer = getScopePrefixesByPrayer();

  for (const prayerId of VALID_PRAYERS) {
    const basePrefix = `edot-hamizrach:${prayerId}:`;
    if (!rawCardId.startsWith(basePrefix)) continue;

    let rest = rawCardId.slice(basePrefix.length);
    const scopePrefixes = scopePrefixesByPrayer.get(prayerId) ?? [];
    for (const scopePrefix of scopePrefixes) {
      if (rest.startsWith(scopePrefix)) {
        rest = rest.slice(scopePrefix.length);
        break;
      }
    }

    const normalizedWord = normalizeFlashcardHebrew(rest);
    if (!normalizedWord) return rawCardId;
    return `${basePrefix}${normalizedWord}`;
  }

  return rawCardId;
}

/**
 * Normalizes flashcard progress keys into canonical shared card IDs
 * (`nusach:prayerId:word` without trailing punctuation, and merging any
 * temporary station-scoped IDs back into shared IDs without losing progress).
 */
export function normalizeFlashcardProgress(
  progressMap: FlashcardProgressMap,
): { normalized: FlashcardProgressMap; changed: boolean } {
  const entries = Object.entries(progressMap);
  if (entries.length === 0) {
    return { normalized: progressMap, changed: false };
  }

  const next: FlashcardProgressMap = {};
  let changed = false;

  for (const [key, entry] of entries) {
    if (!entry || typeof entry !== 'object') {
      changed = true;
      continue;
    }

    const sourceId =
      typeof entry.cardId === 'string' && entry.cardId.trim() ? entry.cardId : key;
    const canonicalId = toCanonicalSharedCardId(sourceId);
    if (canonicalId !== key || canonicalId !== entry.cardId) {
      changed = true;
    }

    const candidate: FlashcardProgress =
      entry.cardId === canonicalId ? entry : { ...entry, cardId: canonicalId };
    const existing = next[canonicalId];
    if (!existing || isIncomingCardPreferred(existing, candidate)) {
      next[canonicalId] = candidate;
    } else {
      changed = true;
    }
  }

  return changed
    ? { normalized: next, changed: true }
    : { normalized: progressMap, changed: false };
}

function isIncomingCardPreferred(
  existing: FlashcardProgress,
  incoming: FlashcardProgress,
): boolean {
  const existingReviewed = existing.lastReviewed ?? 0;
  const incomingReviewed = incoming.lastReviewed ?? 0;

  if (incomingReviewed !== existingReviewed) {
    return incomingReviewed > existingReviewed;
  }
  if (incoming.repetitions !== existing.repetitions) {
    return incoming.repetitions > existing.repetitions;
  }
  if (incoming.interval !== existing.interval) {
    return incoming.interval > existing.interval;
  }
  return incoming.dueDate > existing.dueDate;
}

export function getMergePreviewStats(
  current: CurrentUserData,
  incoming: ParsedBackup,
): ImportSummaryStats {
  let addedCards = 0;
  let updatedCards = 0;
  let keptCards = 0;

  for (const [cardId, card] of Object.entries(incoming.flashcardProgress)) {
    const existing = current.flashcardProgress[cardId];
    if (!existing) {
      addedCards += 1;
    } else if (isIncomingCardPreferred(existing, card)) {
      updatedCards += 1;
    } else {
      keptCards += 1;
    }
  }

  const currentDaySet = new Set(
    getMergedStudyDays(current.gameStats.studyDays, current.flashcardProgress),
  );
  const incomingDays = getMergedStudyDays(
    incoming.gameStats.studyDays,
    incoming.flashcardProgress,
  );
  const addedStudyDays = incomingDays.filter((day) => !currentDaySet.has(day)).length;

  return {
    addedCards,
    updatedCards,
    keptCards,
    addedStudyDays,
  };
}

export function applyBackupImport(
  current: CurrentUserData,
  incoming: ParsedBackup,
  mode: ImportMode,
  applySettings = true,
): CurrentUserData {
  if (mode === 'replace') {
    return {
      settings:
        applySettings && incoming.hasSettings
          ? { ...incoming.settings }
          : { ...current.settings },
      flashcardProgress: incoming.hasFlashcardProgress
        ? { ...incoming.flashcardProgress }
        : { ...current.flashcardProgress },
      gameStats: incoming.hasGameStats
        ? {
            studyDays: [...incoming.gameStats.studyDays],
            studiedStations: [...(incoming.gameStats.studiedStations ?? [])],
          }
        : {
            studyDays: [...current.gameStats.studyDays],
            studiedStations: [...(current.gameStats.studiedStations ?? [])],
          },
    };
  }

  const mergedProgress: FlashcardProgressMap = { ...current.flashcardProgress };
  for (const [cardId, card] of Object.entries(incoming.flashcardProgress)) {
    const existing = mergedProgress[cardId];
    if (!existing || isIncomingCardPreferred(existing, card)) {
      mergedProgress[cardId] = card;
    }
  }

  const mergedStudyDays = getMergedStudyDays(
    [...current.gameStats.studyDays, ...incoming.gameStats.studyDays],
    mergedProgress,
  );
  const mergedStudiedStations = normalizeStudiedStations([
    ...(current.gameStats.studiedStations ?? []),
    ...(incoming.gameStats.studiedStations ?? []),
  ]);

  return {
    settings:
      applySettings && incoming.hasSettings
        ? { ...incoming.settings }
        : { ...current.settings },
    flashcardProgress: mergedProgress,
    gameStats: {
      studyDays: mergedStudyDays,
      studiedStations: mergedStudiedStations,
    },
  };
}
