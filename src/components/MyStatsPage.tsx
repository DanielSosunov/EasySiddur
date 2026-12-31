import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  ChevronDown,
  ChevronUp,
  Database,
  Flame,
  GraduationCap,
  MessageCircleHeart,
  Timer,
  Trash2,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import type { FlashcardProgressMap } from '../types/flashcard';
import type { SpecialDay } from '../types/prayer';
import {
  formatDuration,
  type AmidahTimerEntry,
  type AmidahTimerMode,
  type GameStatsStorage,
} from '../utils/backupData';
import { SPECIAL_DAY_OPTIONS } from '../utils/conditions';
import type { BetRafePronunciation } from '../types/prayer';
import { formatLabelTranslit } from '../utils/hebrew';
import { getMergedStudyDays, toLocalDateKey, type StreakSummary } from '../utils/studyStreak';
import { computeAmidahTimerSummary, formatTimerClock } from './AmidahTimer';

const MODE_LABEL: Record<AmidahTimerMode, string> = {
  read: 'Read',
  kavana: 'Kavana',
  focus: 'Focus',
};

function parseLocalDateKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function getWeekStartKey(dateKey: string): string {
  const dt = parseLocalDateKey(dateKey);
  dt.setDate(dt.getDate() - dt.getDay());
  return toLocalDateKey(dt.getTime());
}

function formatDayLabel(dateKey: string, todayKey: string, yesterdayKey: string): string {
  if (dateKey === todayKey) return 'Today';
  if (dateKey === yesterdayKey) return 'Yesterday';
  return parseLocalDateKey(dateKey).toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

function formatWeekLabel(weekStartKey: string, currentWeekKey: string): string {
  if (weekStartKey === currentWeekKey) return 'This week';
  const start = parseLocalDateKey(weekStartKey);
  const end = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 6);
  const fmt = (d: Date) => d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  return `${fmt(start)} – ${fmt(end)}`;
}

function formatEntryDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

function getSpecialDayShortLabel(day: SpecialDay): string | null {
  if (day === 'none') return null;
  return SPECIAL_DAY_OPTIONS.find((o) => o.id === day)?.label ?? null;
}

interface MyStatsPageProps {
  gameStats: GameStatsStorage;
  flashcardProgress: FlashcardProgressMap;
  streakSummary: StreakSummary;
  betRafePronunciation?: BetRafePronunciation;
  onDeleteAmidahEntry: (id: string) => void;
  onResetAmidahStats: () => void;
  onResetHitbodedutStats: () => void;
  onOpenAmidah: () => void;
  onOpenHitbodedut: () => void;
  onOpenStudy: () => void;
  onOpenExportData: () => void;
  onBackToReader: () => void;
}

export function MyStatsPage({
  gameStats,
  flashcardProgress,
  streakSummary,
  betRafePronunciation = 'v',
  onDeleteAmidahEntry,
  onResetAmidahStats,
  onResetHitbodedutStats,
  onOpenAmidah,
  onOpenHitbodedut,
  onOpenStudy,
  onOpenExportData,
  onBackToReader,
}: MyStatsPageProps) {
  const [amidahExpanded, setAmidahExpanded] = useState(false);
  const [hitboExpanded, setHitboExpanded] = useState(false);
  const [studyExpanded, setStudyExpanded] = useState(false);
  const [hitboView, setHitboView] = useState<'day' | 'week'>('day');
  const [confirmClearAmidah, setConfirmClearAmidah] = useState(false);
  const [confirmClearHitbo, setConfirmClearHitbo] = useState(false);

  const amidahEntries: AmidahTimerEntry[] = gameStats.amidahTimerStats?.entries ?? [];
  const amidahSummary = useMemo(
    () => computeAmidahTimerSummary(amidahEntries),
    [amidahEntries],
  );
  const recentPaceBars = useMemo(
    () => amidahEntries.slice(0, 14).reverse(),
    [amidahEntries],
  );
  const maxPaceSeconds = Math.max(1, ...recentPaceBars.map((e) => e.durationSeconds));

  const hitboStats = gameStats.hitbodedutStats;
  const hitboTotalSeconds = hitboStats?.totalSeconds ?? 0;
  const hitboSessions = hitboStats?.sessions ?? 0;
  const hitboAvgSeconds = hitboSessions > 0 ? Math.round(hitboTotalSeconds / hitboSessions) : 0;

  const { dayRows, weekRows, todayHitboSeconds, thisWeekHitboSeconds, activeHitboDays } =
    useMemo(() => {
      const now = new Date();
      const todayKey = toLocalDateKey(now.getTime());
      const yesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
      const yesterdayKey = toLocalDateKey(yesterday.getTime());
      const currentWeekKey = getWeekStartKey(todayKey);

      const dailyMap: Record<string, number> = { ...(hitboStats?.dailySeconds ?? {}) };
      const activeDays = Object.values(dailyMap).filter((v) => v > 0).length;

      const recentDayKeys: string[] = [];
      for (let i = 0; i < 7; i += 1) {
        const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
        recentDayKeys.push(toLocalDateKey(d.getTime()));
      }
      const recentDaySet = new Set(recentDayKeys);
      const olderDayKeys = Object.keys(dailyMap)
        .filter((k) => !recentDaySet.has(k) && dailyMap[k] > 0)
        .sort((a, b) => b.localeCompare(a));

      const days = [...recentDayKeys, ...olderDayKeys].map((key) => ({
        key,
        label: formatDayLabel(key, todayKey, yesterdayKey),
        seconds: dailyMap[key] ?? 0,
      }));

      const weeklyTotals: Record<string, number> = {};
      for (const [dayKey, sec] of Object.entries(dailyMap)) {
        if (sec <= 0) continue;
        const wk = getWeekStartKey(dayKey);
        weeklyTotals[wk] = (weeklyTotals[wk] ?? 0) + sec;
      }

      const recentWeekKeys: string[] = [];
      const curStart = parseLocalDateKey(currentWeekKey);
      for (let i = 0; i < 4; i += 1) {
        const d = new Date(curStart.getFullYear(), curStart.getMonth(), curStart.getDate() - i * 7);
        recentWeekKeys.push(toLocalDateKey(d.getTime()));
      }
      const recentWeekSet = new Set(recentWeekKeys);
      const olderWeekKeys = Object.keys(weeklyTotals)
        .filter((k) => !recentWeekSet.has(k) && weeklyTotals[k] > 0)
        .sort((a, b) => b.localeCompare(a));

      const weeks = [...recentWeekKeys, ...olderWeekKeys].map((key) => ({
        key,
        label: formatWeekLabel(key, currentWeekKey),
        seconds: weeklyTotals[key] ?? 0,
      }));

      return {
        dayRows: days,
        weekRows: weeks,
        todayHitboSeconds: dailyMap[todayKey] ?? 0,
        thisWeekHitboSeconds: weeklyTotals[currentWeekKey] ?? 0,
        activeHitboDays: activeDays,
      };
    }, [hitboStats?.dailySeconds]);

  const activeHitboRows = hitboView === 'day' ? dayRows : weekRows;
  const maxHitboSeconds = Math.max(1, ...activeHitboRows.map((r) => r.seconds));

  const studyDetails = useMemo(() => {
    const cards = Object.values(flashcardProgress);
    const now = Date.now();
    const reviewedCount = cards.length;
    const masteredCount = cards.filter((c) => c.interval >= 7).length;
    const learningCount = Math.max(0, reviewedCount - masteredCount);
    const dueCount = cards.filter((c) => c.dueDate <= now).length;

    const mergedDays = getMergedStudyDays(gameStats.studyDays, flashcardProgress);
    const daySet = new Set(mergedDays);
    const todayDate = new Date();
    const last14 = Array.from({ length: 14 }, (_, idx) => {
      const d = new Date(
        todayDate.getFullYear(),
        todayDate.getMonth(),
        todayDate.getDate() - (13 - idx),
      );
      const key = toLocalDateKey(d.getTime());
      return {
        key,
        short: d.toLocaleDateString(undefined, { weekday: 'narrow' }),
        active: daySet.has(key),
        isToday: idx === 13,
      };
    });

    return {
      reviewedCount,
      masteredCount,
      learningCount,
      dueCount,
      last14,
      studiedStations: gameStats.studiedStations?.length ?? 0,
    };
  }, [flashcardProgress, gameStats.studyDays, gameStats.studiedStations]);

  const toggleAndScroll = (sectionId: string, open: () => void) => {
    open();
    window.requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  return (
    <main className="relative z-10 w-full min-w-0 mx-auto max-w-4xl px-4 py-8 sm:py-10 pb-24 space-y-6">
      {/* Page Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-parchment-200 dark:border-white/10 pb-5">
        <div>
          <button
            type="button"
            onClick={onBackToReader}
            className="mb-3 inline-flex items-center gap-1.5 text-xs font-medium text-ink-500 dark:text-white/55 hover:text-ink-900 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Reader</span>
          </button>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink-900 dark:text-[#F6F2EA] flex items-center gap-2.5">
            <BarChart3 className="h-6 w-6 text-brass-600 dark:text-[#E2B869]" />
            <span>My Stats</span>
          </h1>
          <p className="mt-1 text-sm text-ink-500 dark:text-white/60">
            Track your Amidah pace, Hitbodedut prayer time, and daily study streaks.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenExportData}
          className="inline-flex items-center gap-1.5 rounded-xl border border-parchment-300 dark:border-white/15 bg-white dark:bg-[#1C1A17] px-3.5 py-2 text-xs font-semibold text-ink-700 dark:text-[#F1ECE2] hover:border-brass-500/50 hover:text-brass-600 dark:hover:text-[#E2B869] transition-colors"
        >
          <Database className="h-3.5 w-3.5" />
          <span>Backup / Restore</span>
        </button>
      </div>

      {/* Top At-a-Glance Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <button
          type="button"
          onClick={() => toggleAndScroll('stats-amidah', () => setAmidahExpanded(true))}
          className="text-left rounded-2xl border border-parchment-200 dark:border-white/10 bg-white dark:bg-[#1C1A17] p-4 shadow-sm hover:border-brass-500/45 transition-all"
        >
          <div className="flex items-center justify-between text-xs font-semibold text-brass-600 dark:text-[#E2B869]">
            <span className="inline-flex items-center gap-1.5 uppercase tracking-[0.1em] text-[10px]">
              <Timer className="h-3.5 w-3.5" />
              Amidah Timer
            </span>
            <ChevronDown className="h-3.5 w-3.5 opacity-60" />
          </div>
          <div className="mt-2 text-2xl font-bold tabular-nums text-ink-900 dark:text-[#F6F2EA]">
            {amidahSummary.count > 0 ? formatTimerClock(amidahSummary.avgSeconds) : '—'}
          </div>
          <div className="mt-0.5 text-xs text-ink-500 dark:text-white/55 tabular-nums">
            {amidahSummary.count > 0
              ? `Avg · ${amidahSummary.count} completed`
              : 'No timed runs yet'}
          </div>
        </button>

        <button
          type="button"
          onClick={() => toggleAndScroll('stats-hitbo', () => setHitboExpanded(true))}
          className="text-left rounded-2xl border border-parchment-200 dark:border-white/10 bg-white dark:bg-[#1C1A17] p-4 shadow-sm hover:border-brass-500/45 transition-all"
        >
          <div className="flex items-center justify-between text-xs font-semibold text-brass-600 dark:text-[#E2B869]">
            <span className="inline-flex items-center gap-1.5 uppercase tracking-[0.1em] text-[10px]">
              <MessageCircleHeart className="h-3.5 w-3.5" />
              Hitbodedut
            </span>
            <ChevronDown className="h-3.5 w-3.5 opacity-60" />
          </div>
          <div className="mt-2 text-2xl font-bold tabular-nums text-ink-900 dark:text-[#F6F2EA]">
            {hitboTotalSeconds > 0 ? formatDuration(hitboTotalSeconds) : '0m'}
          </div>
          <div className="mt-0.5 text-xs text-ink-500 dark:text-white/55 tabular-nums">
            {hitboSessions} {hitboSessions === 1 ? 'session' : 'sessions'} · Today{' '}
            {formatDuration(todayHitboSeconds)}
          </div>
        </button>

        <button
          type="button"
          onClick={() => toggleAndScroll('stats-study', () => setStudyExpanded(true))}
          className="text-left rounded-2xl border border-parchment-200 dark:border-white/10 bg-white dark:bg-[#1C1A17] p-4 shadow-sm hover:border-brass-500/45 transition-all"
        >
          <div className="flex items-center justify-between text-xs font-semibold text-brass-600 dark:text-[#E2B869]">
            <span className="inline-flex items-center gap-1.5 uppercase tracking-[0.1em] text-[10px]">
              <Flame className="h-3.5 w-3.5" />
              Study Streak
            </span>
            <ChevronDown className="h-3.5 w-3.5 opacity-60" />
          </div>
          <div className="mt-2 text-2xl font-bold tabular-nums text-ink-900 dark:text-[#F6F2EA]">
            {streakSummary.currentStreak} {streakSummary.currentStreak === 1 ? 'day' : 'days'}
          </div>
          <div className="mt-0.5 text-xs text-ink-500 dark:text-white/55 tabular-nums">
            Best {streakSummary.bestStreak} · {studyDetails.masteredCount} mastered
          </div>
        </button>
      </div>

      {/* SECTION 1: Amidah Timer */}
      <section
        id="stats-amidah"
        className="scroll-mt-24 rounded-2xl border border-parchment-200 dark:border-white/10 bg-white dark:bg-[#1C1A17] p-5 shadow-sm space-y-4"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-sm font-bold text-ink-900 dark:text-[#F6F2EA] flex items-center gap-2">
              <Timer className="h-4 w-4 text-brass-600 dark:text-[#E2B869]" />
              Amidah Timer (19 Blessings)
            </h2>
            <p className="mt-0.5 text-xs text-ink-500 dark:text-white/55">
              Measured from{' '}
              <span className="font-medium">
                {formatLabelTranslit('Avot', betRafePronunciation)}
              </span>{' '}
              through <span className="font-medium">Sim Shalom</span> across Read, Kavana, and Focus modes.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenAmidah}
            className="inline-flex items-center gap-1 text-xs font-semibold text-brass-600 dark:text-[#E2B869] hover:opacity-80"
          >
            <span>Open Amidah</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {[
            { label: 'Completed', value: String(amidahSummary.count) },
            {
              label: 'Average',
              value: amidahSummary.count > 0 ? formatTimerClock(amidahSummary.avgSeconds) : '—',
            },
            {
              label: 'Median',
              value: amidahSummary.count > 0 ? formatTimerClock(amidahSummary.medianSeconds) : '—',
            },
            {
              label: 'Fastest',
              value: amidahSummary.count > 0 ? formatTimerClock(amidahSummary.fastestSeconds) : '—',
            },
            {
              label: 'Slowest',
              value: amidahSummary.count > 0 ? formatTimerClock(amidahSummary.slowestSeconds) : '—',
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-parchment-200/80 dark:border-white/10 bg-parchment-50/80 dark:bg-[#141311]/55 px-3 py-2.5 text-center"
            >
              <div className="text-[10px] font-semibold uppercase tracking-wider text-ink-500 dark:text-white/50">
                {stat.label}
              </div>
              <div className="mt-0.5 text-sm font-bold tabular-nums text-ink-900 dark:text-[#F6F2EA]">
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          aria-expanded={amidahExpanded}
          onClick={() => setAmidahExpanded((v) => !v)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brass-600 dark:text-[#E2B869] hover:opacity-80"
        >
          {amidahExpanded ? (
            <>
              <ChevronUp className="h-4 w-4" />
              <span>Hide Amidah breakdown &amp; history</span>
            </>
          ) : (
            <>
              <ChevronDown className="h-4 w-4" />
              <span>Expand Amidah breakdown &amp; history</span>
            </>
          )}
        </button>

        {amidahExpanded && (
          <div className="space-y-4 border-t border-parchment-200/80 dark:border-white/10 pt-4">
            {amidahSummary.count === 0 ? (
              <p className="text-xs text-ink-500 dark:text-white/55">
                No completed Amidah runs yet. Finish a timed prayer from{' '}
                {formatLabelTranslit('Avot', betRafePronunciation)} through Sim Shalom to unlock your pace chart and mode breakdown.
              </p>
            ) : (
              <>
                <div className="grid grid-cols-3 gap-2">
                  {(['read', 'kavana', 'focus'] as const).map((m) => {
                    const info = amidahSummary.byMode[m];
                    return (
                      <div
                        key={m}
                        className="rounded-xl border border-parchment-200/80 dark:border-white/10 px-3 py-2.5 text-center"
                      >
                        <div className="text-[10px] font-semibold uppercase tracking-wider text-brass-600 dark:text-[#E2B869]">
                          {MODE_LABEL[m]}
                        </div>
                        <div className="mt-0.5 text-sm font-bold tabular-nums text-ink-900 dark:text-[#F6F2EA]">
                          {info.count > 0 ? formatTimerClock(info.avgSeconds) : '—'}
                        </div>
                        <div className="text-[10px] text-ink-500 dark:text-white/50 tabular-nums">
                          {info.count} {info.count === 1 ? 'run' : 'runs'}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Recent pace trend bars */}
                <div className="space-y-1.5">
                  <div className="text-[11px] font-semibold text-ink-700 dark:text-white/70">
                    Recent pace ({recentPaceBars.length} latest {recentPaceBars.length === 1 ? 'run' : 'runs'})
                  </div>
                  <div className="flex items-end gap-1.5 h-24 rounded-xl border border-parchment-200/80 dark:border-white/10 bg-parchment-50/70 dark:bg-[#141311]/55 px-3 pt-4 pb-2">
                    {recentPaceBars.map((bar) => {
                      const pct = Math.max(12, Math.round((bar.durationSeconds / maxPaceSeconds) * 100));
                      return (
                        <div
                          key={bar.id}
                          className="flex-1 flex flex-col items-center justify-end h-full min-w-0 group"
                          title={`${formatEntryDate(bar.completedAt)} · ${MODE_LABEL[bar.mode]} · ${formatTimerClock(bar.durationSeconds)}`}
                        >
                          <div
                            className="w-full max-w-[1.5rem] rounded-t-md bg-brass-500/75 dark:bg-[#E2B869]/80 group-hover:bg-brass-600 dark:group-hover:bg-[#E5C17B] transition-colors"
                            style={{ height: `${pct}%` }}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Scrollable history list */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-ink-700 dark:text-white/70">
                      History (showing {Math.min(amidahEntries.length, 50)} of {amidahEntries.length}; up to 500 saved)
                    </span>
                    {confirmClearAmidah ? (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            onResetAmidahStats();
                            setConfirmClearAmidah(false);
                          }}
                          className="font-semibold text-brass-600 dark:text-[#E2B869] underline underline-offset-2"
                        >
                          Confirm clear
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmClearAmidah(false)}
                          className="text-ink-500 dark:text-white/55"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmClearAmidah(true)}
                        className="text-ink-500 dark:text-white/50 hover:text-ink-900 dark:hover:text-white"
                      >
                        Clear all
                      </button>
                    )}
                  </div>

                  <ul className="max-h-60 overflow-y-auto divide-y divide-parchment-200/80 dark:divide-white/10 rounded-xl border border-parchment-200 dark:border-white/10 bg-parchment-50/60 dark:bg-[#141311]/50">
                    {amidahEntries.slice(0, 50).map((entry) => {
                      const rawDayLabel = getSpecialDayShortLabel(entry.specialDay);
                      const dayLabel = rawDayLabel
                        ? formatLabelTranslit(rawDayLabel, betRafePronunciation)
                        : null;
                      return (
                        <li
                          key={entry.id}
                          className="flex items-center justify-between gap-2 px-3 py-2 text-xs"
                        >
                          <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                            <span className="font-medium text-ink-900 dark:text-[#F1ECE2]">
                              {formatEntryDate(entry.completedAt)}
                            </span>
                            <span className="rounded bg-parchment-200/80 dark:bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold text-ink-700 dark:text-white/75">
                              {MODE_LABEL[entry.mode]}
                            </span>
                            {dayLabel && (
                              <span className="text-[10px] text-brass-600 dark:text-[#E2B869] truncate">
                                {dayLabel}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="font-semibold tabular-nums text-ink-900 dark:text-[#F6F2EA]">
                              {formatTimerClock(entry.durationSeconds)}
                            </span>
                            <button
                              type="button"
                              onClick={() => onDeleteAmidahEntry(entry.id)}
                              aria-label="Delete this timed run"
                              className="rounded p-1 text-ink-500/70 hover:text-ink-900 dark:text-white/40 dark:hover:text-white"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </>
            )}
          </div>
        )}
      </section>

      {/* SECTION 2: Hitbodedut */}
      <section
        id="stats-hitbo"
        className="scroll-mt-24 rounded-2xl border border-parchment-200 dark:border-white/10 bg-white dark:bg-[#1C1A17] p-5 shadow-sm space-y-4"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-sm font-bold text-ink-900 dark:text-[#F6F2EA] flex items-center gap-2">
              <MessageCircleHeart className="h-4 w-4 text-brass-600 dark:text-[#E2B869]" />
              Hitbodedut (Personal Prayer)
            </h2>
            <p className="mt-0.5 text-xs text-ink-500 dark:text-white/55">
              All-time totals and every recorded day &amp; week — nothing drops off.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenHitbodedut}
            className="inline-flex items-center gap-1 text-xs font-semibold text-brass-600 dark:text-[#E2B869] hover:opacity-80"
          >
            <span>Open Hitbodedut</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {[
            { label: 'Total Time', value: hitboTotalSeconds > 0 ? formatDuration(hitboTotalSeconds) : '0m' },
            { label: 'Sessions', value: String(hitboSessions) },
            { label: 'Today', value: formatDuration(todayHitboSeconds) },
            { label: 'This Week', value: formatDuration(thisWeekHitboSeconds) },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-parchment-200/80 dark:border-white/10 bg-parchment-50/80 dark:bg-[#141311]/55 px-3 py-2.5 text-center"
            >
              <div className="text-[10px] font-semibold uppercase tracking-wider text-ink-500 dark:text-white/50">
                {stat.label}
              </div>
              <div className="mt-0.5 text-sm font-bold tabular-nums text-ink-900 dark:text-[#F6F2EA]">
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          aria-expanded={hitboExpanded}
          onClick={() => setHitboExpanded((v) => !v)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brass-600 dark:text-[#E2B869] hover:opacity-80"
        >
          {hitboExpanded ? (
            <>
              <ChevronUp className="h-4 w-4" />
              <span>Hide day &amp; week history</span>
            </>
          ) : (
            <>
              <ChevronDown className="h-4 w-4" />
              <span>Expand day &amp; week history</span>
            </>
          )}
        </button>

        {hitboExpanded && (
          <div className="space-y-4 border-t border-parchment-200/80 dark:border-white/10 pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-500 dark:text-white/55">
              <span>
                {activeHitboDays} active {activeHitboDays === 1 ? 'day' : 'days'}
                {hitboAvgSeconds > 0 ? ` · Avg ${formatDuration(hitboAvgSeconds)} / session` : ''}
              </span>

              <div className="inline-flex items-center gap-1 rounded-lg border border-parchment-200 dark:border-white/10 p-0.5">
                {(['day', 'week'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setHitboView(mode)}
                    className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                      hitboView === mode
                        ? 'bg-brass-500/20 text-brass-600 dark:text-[#E2B869]'
                        : 'text-ink-500 dark:text-white/55 hover:text-ink-900 dark:hover:text-white'
                    }`}
                  >
                    {mode === 'day' ? 'Days' : 'Weeks'}
                  </button>
                ))}
              </div>
            </div>

            <div className="max-h-60 overflow-y-auto space-y-2 pr-1">
              {activeHitboRows.map((row) => {
                const pct = row.seconds > 0 ? Math.max(4, (row.seconds / maxHitboSeconds) * 100) : 0;
                return (
                  <div key={row.key} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-ink-700 dark:text-[#F1ECE2]/85">{row.label}</span>
                      <span className="tabular-nums font-medium text-ink-900 dark:text-[#F6F2EA]">
                        {row.seconds > 0 ? formatDuration(row.seconds) : '—'}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-parchment-200/80 dark:bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-brass-500 dark:bg-[#E2B869] transition-[width] duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {hitboTotalSeconds > 0 && (
              <div className="flex justify-end pt-1">
                {confirmClearHitbo ? (
                  <div className="flex items-center gap-3 text-[11px]">
                    <button
                      type="button"
                      onClick={() => {
                        onResetHitbodedutStats();
                        setConfirmClearHitbo(false);
                      }}
                      className="font-semibold text-brass-600 dark:text-[#E2B869] underline underline-offset-2"
                    >
                      Confirm reset Hitbodedut stats
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmClearHitbo(false)}
                      className="text-ink-500 dark:text-white/55"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmClearHitbo(true)}
                    className="text-[11px] text-ink-500 dark:text-white/50 hover:text-ink-900 dark:hover:text-white"
                  >
                    Reset Hitbodedut stats
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </section>

      {/* SECTION 3: Study Streaks & Mastery */}
      <section
        id="stats-study"
        className="scroll-mt-24 rounded-2xl border border-parchment-200 dark:border-white/10 bg-white dark:bg-[#1C1A17] p-5 shadow-sm space-y-4"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-sm font-bold text-ink-900 dark:text-[#F6F2EA] flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-brass-600 dark:text-[#E2B869]" />
              Study Streaks &amp; Mastery
            </h2>
            <p className="mt-0.5 text-xs text-ink-500 dark:text-white/55">
              Daily flashcard reviews and Amidah learning consistency.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenStudy}
            className="inline-flex items-center gap-1 text-xs font-semibold text-brass-600 dark:text-[#E2B869] hover:opacity-80"
          >
            <span>Open Study</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {[
            {
              label: 'Current Streak',
              value: `${streakSummary.currentStreak} ${streakSummary.currentStreak === 1 ? 'day' : 'days'}`,
            },
            {
              label: 'Best Streak',
              value: `${streakSummary.bestStreak} ${streakSummary.bestStreak === 1 ? 'day' : 'days'}`,
            },
            { label: 'Study Days', value: String(streakSummary.totalStudyDays) },
            { label: 'Mastered', value: String(studyDetails.masteredCount) },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-parchment-200/80 dark:border-white/10 bg-parchment-50/80 dark:bg-[#141311]/55 px-3 py-2.5 text-center"
            >
              <div className="text-[10px] font-semibold uppercase tracking-wider text-ink-500 dark:text-white/50">
                {stat.label}
              </div>
              <div className="mt-0.5 text-sm font-bold tabular-nums text-ink-900 dark:text-[#F6F2EA]">
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          aria-expanded={studyExpanded}
          onClick={() => setStudyExpanded((v) => !v)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brass-600 dark:text-[#E2B869] hover:opacity-80"
        >
          {studyExpanded ? (
            <>
              <ChevronUp className="h-4 w-4" />
              <span>Hide 14-day activity &amp; card breakdown</span>
            </>
          ) : (
            <>
              <ChevronDown className="h-4 w-4" />
              <span>Expand 14-day activity &amp; card breakdown</span>
            </>
          )}
        </button>

        {studyExpanded && (
          <div className="space-y-4 border-t border-parchment-200/80 dark:border-white/10 pt-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[11px] text-ink-700 dark:text-white/70">
                <span className="font-semibold">Last 14 days</span>
                <span>{streakSummary.studiedToday ? 'Studied today' : 'Not yet today'}</span>
              </div>
              <div className="grid grid-cols-7 gap-1.5">
                {studyDetails.last14.map((day) => (
                  <div
                    key={day.key}
                    title={`${day.key}${day.active ? ' · Studied' : ''}`}
                    className={`flex flex-col items-center justify-center rounded-lg border py-1.5 text-[10px] font-semibold ${
                      day.active
                        ? 'border-brass-500/50 bg-brass-500/20 text-brass-600 dark:text-[#E2B869]'
                        : day.isToday
                          ? 'border-parchment-300 dark:border-white/25 bg-transparent text-ink-700 dark:text-white/70'
                          : 'border-parchment-200/70 dark:border-white/10 bg-parchment-50/70 dark:bg-[#141311]/45 text-ink-500/60 dark:text-white/35'
                    }`}
                  >
                    <span>{day.short}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { label: 'Reviewed Cards', value: String(studyDetails.reviewedCount) },
                { label: 'Mastered (7d+)', value: String(studyDetails.masteredCount) },
                { label: 'Still Learning', value: String(studyDetails.learningCount) },
                { label: 'Due Today', value: String(studyDetails.dueCount) },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-parchment-200/80 dark:border-white/10 px-3 py-2 text-center"
                >
                  <div className="text-[10px] uppercase tracking-wider text-ink-500 dark:text-white/50">
                    {item.label}
                  </div>
                  <div className="mt-0.5 text-sm font-bold tabular-nums text-ink-900 dark:text-[#F6F2EA]">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>

            <div className="text-xs text-ink-500 dark:text-white/55">
              Amidah Game stations studied:{' '}
              <span className="font-semibold text-ink-900 dark:text-[#F6F2EA] tabular-nums">
                {studyDetails.studiedStations}
              </span>
            </div>
          </div>
        )}
      </section>

      <p className="text-center text-[11px] text-ink-500 dark:text-white/45">
        All statistics are stored privately on this device and included in{' '}
        <button
          type="button"
          onClick={onOpenExportData}
          className="text-brass-600 dark:text-[#E2B869] underline underline-offset-2"
        >
          Export / Import Data
        </button>
        .
      </p>
    </main>
  );
}
