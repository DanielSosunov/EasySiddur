import { getPrayer } from '../data/prayers';
import type { FlashcardProgress, FlashcardProgressMap } from '../types/flashcard';
import type {
  AmidahServiceOption,
  BetRafePronunciation,
  DisplayMode,
  HebrewFont,
  NusachId,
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

const VALID_NUSACHS: readonly NusachId[] = ['edot-hamizrach', 'ashkenaz'];
const VALID_DISPLAY_MODES: readonly DisplayMode[] = ['sentence', 'vocab'];
const VALID_BET_RAFE_MODES: readonly BetRafePronunciation[] = ['v', 'b', 'ashkenazi'];
const VALID_HEBREW_FONTS: readonly HebrewFont[] = ['frank', 'noto', 'heebo'];
const VALID_TEXT_SCALES: readonly TextScale[] = ['sm', 'md', 'lg', 'xl'];
const VALID_SEASONS: readonly SeasonOption[] = ['summer', 'winter'];
const VALID_AMIDAH_SERVICES: readonly AmidahServiceOption[] = ['shacharit', 'minchah-maariv'];
const VALID_SPECIAL_DAYS: readonly SpecialDay[] = SPECIAL_DAY_OPTIONS.map((o) => o.id);

export interface HitbodedutStats {
  totalSeconds: number;
  sessions: number;
  lastSessionAt?: string;
  dailySeconds?: Record<string, number>;
}

export type AmidahTimerMode = 'read' | 'kavana' | 'focus';

export interface AmidahTimerEntry {
  id: string;
  completedAt: string;
  durationSeconds: number;
  mode: AmidahTimerMode;
  season: SeasonOption;
  specialDay: SpecialDay;
}

export interface AmidahTimerStats {
  entries: AmidahTimerEntry[];
}

export interface GameStatsStorage {
  studyDays: string[];
  studiedStations?: string[];
  hitbodedutStats?: HitbodedutStats;
  amidahTimerStats?: AmidahTimerStats;
}

export const DEFAULT_GAME_STATS: GameStatsStorage = {
  studyDays: [],
  studiedStations: [],
};

export const DEFAULT_SETTINGS: ReaderSettings = {
  nusach: 'edot-hamizrach',
  prayer: 'shema',
  showHebrew: true,
  showTranslit: true,
  showEnglish: true,
  showNikud: true,
  betRafePronunciation: 'v',
  displayMode: 'vocab',
  hebrewFont: 'frank',
  textScale: 'md',
  englishTextScale: 'md',
  darkMode: false,
  season: 'winter',
  amidahService: 'shacharit',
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
  addedHitbodedutSeconds: number;
  addedHitbodedutSessions: number;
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
    nusach: isValidOption(raw.nusach, VALID_NUSACHS) ? raw.nusach : fallback.nusach,
    prayer: isValidOption(raw.prayer, VALID_PRAYERS) ? raw.prayer : fallback.prayer,
    showHebrew: typeof raw.showHebrew === 'boolean' ? raw.showHebrew : fallback.showHebrew,
    showTranslit:
      typeof raw.showTranslit === 'boolean' ? raw.showTranslit : fallback.showTranslit,
    showEnglish: typeof raw.showEnglish === 'boolean' ? raw.showEnglish : fallback.showEnglish,
    showNikud: typeof raw.showNikud === 'boolean' ? raw.showNikud : fallback.showNikud,
    betRafePronunciation: isValidOption(raw.betRafePronunciation, VALID_BET_RAFE_MODES)
      ? raw.betRafePronunciation
      : fallback.betRafePronunciation,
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
    amidahService: isValidOption(raw.amidahService, VALID_AMIDAH_SERVICES)
      ? raw.amidahService
      : (fallback.amidahService ?? 'shacharit'),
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

function sanitizeDailySeconds(raw: unknown): Record<string, number> | undefined {
  if (!isPlainObject(raw)) return undefined;
  const entries = Object.entries(raw)
    .filter(([key, val]) => isDateKey(key) && isFiniteNumber(val) && val > 0)
    .map(([key, val]) => [key, Math.floor(val as number)] as const)
    .filter(([, val]) => val > 0)
    .sort(([a], [b]) => a.localeCompare(b));

  if (entries.length === 0) return undefined;
  return Object.fromEntries(entries);
}

export function sanitizeHitbodedutStats(raw: unknown): HitbodedutStats | undefined {
  if (!isPlainObject(raw)) return undefined;
  const dailySeconds = sanitizeDailySeconds(raw.dailySeconds);
  const dailySum = dailySeconds
    ? Object.values(dailySeconds).reduce((acc, v) => acc + v, 0)
    : 0;
  const rawTotal =
    isFiniteNumber(raw.totalSeconds) && raw.totalSeconds >= 0
      ? Math.floor(raw.totalSeconds)
      : 0;
  const totalSeconds = Math.max(rawTotal, dailySum);
  const sessions =
    isFiniteNumber(raw.sessions) && raw.sessions >= 0 ? Math.floor(raw.sessions) : 0;

  if (totalSeconds === 0 && sessions === 0) return undefined;

  const entry: HitbodedutStats = { totalSeconds, sessions };
  if (typeof raw.lastSessionAt === 'string' && !Number.isNaN(Date.parse(raw.lastSessionAt))) {
    entry.lastSessionAt = raw.lastSessionAt;
  }
  if (dailySeconds) {
    entry.dailySeconds = dailySeconds;
  }
  return entry;
}

export function formatDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  if (safe === 0) return '0m';
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;

  if (hours > 0) {
    return minutes > 0 ? `${hours}h ${minutes}m` : `${hours}h`;
  }
  if (minutes > 0) {
    return seconds > 0 ? `${minutes}m ${seconds}s` : `${minutes}m`;
  }
  return `${seconds}s`;
}

function mergeHitbodedutStats(
  a?: HitbodedutStats,
  b?: HitbodedutStats,
): HitbodedutStats | undefined {
  const sa = sanitizeHitbodedutStats(a);
  const sb = sanitizeHitbodedutStats(b);
  if (!sa && !sb) return undefined;
  if (!sa) return { ...sb!, ...(sb!.dailySeconds ? { dailySeconds: { ...sb!.dailySeconds } } : {}) };
  if (!sb) return { ...sa, ...(sa.dailySeconds ? { dailySeconds: { ...sa.dailySeconds } } : {}) };

  let mergedDaily: Record<string, number> | undefined;
  if (sa.dailySeconds || sb.dailySeconds) {
    const keys = Array.from(
      new Set([
        ...Object.keys(sa.dailySeconds ?? {}),
        ...Object.keys(sb.dailySeconds ?? {}),
      ]),
    ).sort();
    mergedDaily = {};
    for (const key of keys) {
      const value = Math.max(sa.dailySeconds?.[key] ?? 0, sb.dailySeconds?.[key] ?? 0);
      if (value > 0) mergedDaily[key] = value;
    }
    if (Object.keys(mergedDaily).length === 0) mergedDaily = undefined;
  }

  const dailySum = mergedDaily
    ? Object.values(mergedDaily).reduce((acc, v) => acc + v, 0)
    : 0;
  const totalSeconds = Math.max(sa.totalSeconds, sb.totalSeconds, dailySum);
  const sessions = Math.max(sa.sessions, sb.sessions);
  const aTime = sa.lastSessionAt ? Date.parse(sa.lastSessionAt) : NaN;
  const bTime = sb.lastSessionAt ? Date.parse(sb.lastSessionAt) : NaN;

  let lastSessionAt: string | undefined;
  if (!Number.isNaN(aTime) && !Number.isNaN(bTime)) {
    lastSessionAt = bTime >= aTime ? sb.lastSessionAt : sa.lastSessionAt;
  } else {
    lastSessionAt = sb.lastSessionAt ?? sa.lastSessionAt;
  }

  return {
    totalSeconds,
    sessions,
    ...(lastSessionAt ? { lastSessionAt } : {}),
    ...(mergedDaily ? { dailySeconds: mergedDaily } : {}),
  };
}

const VALID_AMIDAH_TIMER_MODES: readonly AmidahTimerMode[] = ['read', 'kavana', 'focus'];
const MAX_AMIDAH_TIMER_ENTRIES = 500;

export function sanitizeAmidahTimerStats(raw: unknown): AmidahTimerStats | undefined {
  if (!isPlainObject(raw) || !Array.isArray(raw.entries)) return undefined;
  const seenIds = new Set<string>();
  const cleaned: AmidahTimerEntry[] = [];

  for (const item of raw.entries) {
    if (!isPlainObject(item)) continue;
    if (typeof item.completedAt !== 'string' || Number.isNaN(Date.parse(item.completedAt))) continue;
    if (!isFiniteNumber(item.durationSeconds) || item.durationSeconds < 1 || item.durationSeconds > 14400) {
      continue;
    }
    const mode = VALID_AMIDAH_TIMER_MODES.includes(item.mode as AmidahTimerMode)
      ? (item.mode as AmidahTimerMode)
      : 'read';
    const season = VALID_SEASONS.includes(item.season as SeasonOption)
      ? (item.season as SeasonOption)
      : 'winter';
    const specialDay = VALID_SPECIAL_DAYS.includes(item.specialDay as SpecialDay)
      ? (item.specialDay as SpecialDay)
      : 'none';
    const durationSeconds = Math.floor(item.durationSeconds);
    const id =
      typeof item.id === 'string' && item.id.trim().length > 0
        ? item.id.trim()
        : `${item.completedAt}-${durationSeconds}-${mode}`;
    if (seenIds.has(id)) continue;
    seenIds.add(id);
    cleaned.push({
      id,
      completedAt: item.completedAt,
      durationSeconds,
      mode,
      season,
      specialDay,
    });
  }

  if (cleaned.length === 0) return undefined;
  cleaned.sort((a, b) => Date.parse(b.completedAt) - Date.parse(a.completedAt));
  return { entries: cleaned.slice(0, MAX_AMIDAH_TIMER_ENTRIES) };
}

function mergeAmidahTimerStats(
  a?: AmidahTimerStats,
  b?: AmidahTimerStats,
): AmidahTimerStats | undefined {
  const sa = sanitizeAmidahTimerStats(a);
  const sb = sanitizeAmidahTimerStats(b);
  if (!sa && !sb) return undefined;
  return sanitizeAmidahTimerStats({
    entries: [...(sa?.entries ?? []), ...(sb?.entries ?? [])],
  });
}

export function createBackupPayload(current: CurrentUserData): EasySiddurBackup {
  const hitbodedutStats = sanitizeHitbodedutStats(current.gameStats.hitbodedutStats);
  const amidahTimerStats = sanitizeAmidahTimerStats(current.gameStats.amidahTimerStats);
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
        ...(hitbodedutStats ? { hitbodedutStats } : {}),
        ...(amidahTimerStats ? { amidahTimerStats } : {}),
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
  let hitbodedutStats: HitbodedutStats | undefined;
  let amidahTimerStats: AmidahTimerStats | undefined;
  if (hasGameStats) {
    if (!isPlainObject(container.gameStats) || !Array.isArray(container.gameStats.studyDays)) {
      return { ok: false, error: 'Backup gameStats.studyDays section is invalid.' };
    }
    studyDays = normalizeStudyDays(
      container.gameStats.studyDays.filter((item): item is string => typeof item === 'string'),
    );
    studiedStations = normalizeStudiedStations(container.gameStats.studiedStations);
    hitbodedutStats = sanitizeHitbodedutStats(container.gameStats.hitbodedutStats);
    amidahTimerStats = sanitizeAmidahTimerStats(container.gameStats.amidahTimerStats);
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
      gameStats: {
        studyDays,
        studiedStations,
        ...(hitbodedutStats ? { hitbodedutStats } : {}),
        ...(amidahTimerStats ? { amidahTimerStats } : {}),
      },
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

  for (const nusach of VALID_NUSACHS) {
    for (const prayerId of VALID_PRAYERS) {
      const basePrefix = `${nusach}:${prayerId}:`;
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
  const currentHitbodedut = sanitizeHitbodedutStats(current.gameStats.hitbodedutStats);
  const incomingHitbodedut = sanitizeHitbodedutStats(incoming.gameStats.hitbodedutStats);
  const addedHitbodedutSeconds = Math.max(
    0,
    (incomingHitbodedut?.totalSeconds ?? 0) - (currentHitbodedut?.totalSeconds ?? 0),
  );
  const addedHitbodedutSessions = Math.max(
    0,
    (incomingHitbodedut?.sessions ?? 0) - (currentHitbodedut?.sessions ?? 0),
  );

  return {
    addedCards,
    updatedCards,
    keptCards,
    addedStudyDays,
    addedHitbodedutSeconds,
    addedHitbodedutSessions,
  };
}

export function applyBackupImport(
  current: CurrentUserData,
  incoming: ParsedBackup,
  mode: ImportMode,
  applySettings = true,
): CurrentUserData {
  if (mode === 'replace') {
    const incomingHitbodedut = sanitizeHitbodedutStats(incoming.gameStats.hitbodedutStats);
    const currentHitbodedut = sanitizeHitbodedutStats(current.gameStats.hitbodedutStats);
    const incomingAmidahTimer = sanitizeAmidahTimerStats(incoming.gameStats.amidahTimerStats);
    const currentAmidahTimer = sanitizeAmidahTimerStats(current.gameStats.amidahTimerStats);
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
            ...(incomingHitbodedut ? { hitbodedutStats: incomingHitbodedut } : {}),
            ...(incomingAmidahTimer ? { amidahTimerStats: incomingAmidahTimer } : {}),
          }
        : {
            studyDays: [...current.gameStats.studyDays],
            studiedStations: [...(current.gameStats.studiedStations ?? [])],
            ...(currentHitbodedut ? { hitbodedutStats: currentHitbodedut } : {}),
            ...(currentAmidahTimer ? { amidahTimerStats: currentAmidahTimer } : {}),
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
  const mergedHitbodedut = mergeHitbodedutStats(
    current.gameStats.hitbodedutStats,
    incoming.gameStats.hitbodedutStats,
  );
  const mergedAmidahTimer = mergeAmidahTimerStats(
    current.gameStats.amidahTimerStats,
    incoming.gameStats.amidahTimerStats,
  );

  return {
    settings:
      applySettings && incoming.hasSettings
        ? { ...incoming.settings }
        : { ...current.settings },
    flashcardProgress: mergedProgress,
    gameStats: {
      studyDays: mergedStudyDays,
      studiedStations: mergedStudiedStations,
      ...(mergedHitbodedut ? { hitbodedutStats: mergedHitbodedut } : {}),
      ...(mergedAmidahTimer ? { amidahTimerStats: mergedAmidahTimer } : {}),
    },
  };
}
