import { useEffect, useState } from 'react';
import { BarChart3, Check, Pause, Play, RotateCcw, Timer, Trash2, Undo2, X } from 'lucide-react';
import type { BetRafePronunciation, SeasonOption, SpecialDay } from '../types/prayer';
import { SPECIAL_DAY_OPTIONS } from '../utils/conditions';
import { formatLabelTranslit } from '../utils/hebrew';
import type { AmidahTimerEntry, AmidahTimerMode, AmidahTimerStats } from '../utils/backupData';

export const MIN_AUTO_SAVE_SECONDS = 30;
export const MIN_MANUAL_SAVE_SECONDS = 5;

export interface AmidahTimerSession {
  startedAtMs: number;
  accumulatedPausedMs: number;
  pausedAtMs: number | null;
  mode: AmidahTimerMode;
}

export interface AmidahLastResult {
  status: 'saved' | 'skipped-short';
  durationSeconds: number;
  entryId?: string;
}

export function getTimerElapsedSeconds(
  session: AmidahTimerSession | null,
  nowMs = Date.now(),
): number {
  if (!session) return 0;
  const endMs = session.pausedAtMs ?? nowMs;
  const elapsedMs = Math.max(0, endMs - session.startedAtMs - session.accumulatedPausedMs);
  return Math.floor(elapsedMs / 1000);
}

export function formatTimerClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  if (hours > 0) {
    return `${hours}:${pad(minutes)}:${pad(seconds)}`;
  }
  return `${minutes}:${pad(seconds)}`;
}

const MODE_LABEL: Record<AmidahTimerMode, string> = {
  read: 'Read',
  kavana: 'Kavana',
  focus: 'Focus',
};

function getSpecialDayShortLabel(day: SpecialDay): string | null {
  if (day === 'none') return null;
  return SPECIAL_DAY_OPTIONS.find((o) => o.id === day)?.label ?? null;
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

export interface AmidahTimerSummary {
  count: number;
  avgSeconds: number;
  medianSeconds: number;
  fastestSeconds: number;
  slowestSeconds: number;
  byMode: Record<AmidahTimerMode, { count: number; avgSeconds: number }>;
}

export function computeAmidahTimerSummary(entries: AmidahTimerEntry[]): AmidahTimerSummary {
  if (entries.length === 0) {
    return {
      count: 0,
      avgSeconds: 0,
      medianSeconds: 0,
      fastestSeconds: 0,
      slowestSeconds: 0,
      byMode: {
        read: { count: 0, avgSeconds: 0 },
        kavana: { count: 0, avgSeconds: 0 },
        focus: { count: 0, avgSeconds: 0 },
      },
    };
  }

  const durations = entries.map((e) => e.durationSeconds).sort((a, b) => a - b);
  const sum = durations.reduce((acc, v) => acc + v, 0);
  const mid = Math.floor(durations.length / 2);
  const medianSeconds =
    durations.length % 2 === 1
      ? durations[mid]
      : Math.round((durations[mid - 1] + durations[mid]) / 2);

  const calcMode = (mode: AmidahTimerMode) => {
    const list = entries.filter((e) => e.mode === mode);
    if (list.length === 0) return { count: 0, avgSeconds: 0 };
    const total = list.reduce((acc, e) => acc + e.durationSeconds, 0);
    return { count: list.length, avgSeconds: Math.round(total / list.length) };
  };

  return {
    count: entries.length,
    avgSeconds: Math.round(sum / entries.length),
    medianSeconds,
    fastestSeconds: durations[0],
    slowestSeconds: durations[durations.length - 1],
    byMode: {
      read: calcMode('read'),
      kavana: calcMode('kavana'),
      focus: calcMode('focus'),
    },
  };
}

/** Calm 1-line summary shown quietly on the Closing page of Focus Mode after completing the 19 blessings */
export function AmidahFocusCompletionLine({
  result,
  avgSeconds,
  onUndo,
  onOpenStats,
}: {
  result: AmidahLastResult;
  avgSeconds: number | null;
  onUndo: () => void;
  onOpenStats: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs text-ink-500 dark:text-white/55">
      <Timer className="h-3.5 w-3.5 text-brass-600 dark:text-[#E2B869] shrink-0" />
      {result.status === 'saved' ? (
        <>
          <span className="tabular-nums text-ink-700 dark:text-[#F1ECE2]/85">
            19 blessings: <strong className="font-semibold">{formatTimerClock(result.durationSeconds)}</strong>
          </span>
          {avgSeconds !== null && (
            <>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">Avg {formatTimerClock(avgSeconds)}</span>
            </>
          )}
          {result.entryId && (
            <>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={onUndo}
                className="inline-flex items-center gap-1 underline decoration-brass-500/40 underline-offset-2 text-ink-700 dark:text-white/65 hover:text-brass-600 dark:hover:text-[#E2B869]"
              >
                <Undo2 className="h-3 w-3" />
                Undo
              </button>
            </>
          )}
        </>
      ) : (
        <span>Timer skipped ({formatTimerClock(result.durationSeconds)} &lt; {MIN_AUTO_SAVE_SECONDS}s)</span>
      )}
      <span aria-hidden="true">·</span>
      <button
        type="button"
        onClick={onOpenStats}
        className="text-brass-600 dark:text-[#E2B869] underline decoration-brass-500/40 underline-offset-2 hover:opacity-80"
      >
        Stats
      </button>
    </div>
  );
}

/** Quiet inline Start / Finish trigger placed right before Avot and before Closing in Read & Kavana modes */
export function AmidahTimerInlineTrigger({
  position,
  session,
  lastResult,
  avgSeconds,
  onStart,
  onFinish,
  onDiscard,
  onUndo,
  onOpenStats,
}: {
  position: 'avot' | 'closing';
  session: AmidahTimerSession | null;
  lastResult: AmidahLastResult | null;
  avgSeconds: number | null;
  onStart: () => void;
  onFinish: () => void;
  onDiscard: () => void;
  onUndo: () => void;
  onOpenStats: () => void;
}) {
  if (position === 'avot') {
    if (session) {
      return (
        <div className="no-print mb-4 flex flex-wrap items-center gap-2 text-xs text-ink-500 dark:text-white/60">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-brass-500/35 bg-brass-500/10 px-3 py-1 font-medium text-brass-600 dark:text-[#E2B869]">
            <span
              className={`h-1.5 w-1.5 rounded-full bg-brass-500 ${
                session.pausedAtMs ? 'opacity-40' : 'animate-pulse'
              }`}
              aria-hidden="true"
            />
            {session.pausedAtMs ? 'Timer paused' : 'Timing 19 blessings'}
          </span>
          <button
            type="button"
            onClick={onOpenStats}
            className="underline decoration-brass-500/40 underline-offset-2 hover:text-brass-600 dark:hover:text-[#E2B869]"
          >
            Controls
          </button>
          <button
            type="button"
            onClick={onDiscard}
            className="hover:text-ink-900 dark:hover:text-white transition-colors"
          >
            Discard
          </button>
        </div>
      );
    }

    return (
      <div className="no-print mb-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onStart}
          className="inline-flex items-center gap-1.5 rounded-full border border-parchment-300 dark:border-white/15 bg-white/80 dark:bg-[#1C1A17]/80 px-3 py-1.5 text-xs font-medium text-ink-700 dark:text-[#F1ECE2] hover:border-brass-500/50 hover:text-brass-600 dark:hover:text-[#E2B869] transition-colors"
        >
          <Timer className="h-3.5 w-3.5 text-brass-600 dark:text-[#E2B869]" />
          <span>Start Amidah timer</span>
        </button>
        <button
          type="button"
          onClick={onOpenStats}
          className="inline-flex items-center gap-1 text-[11px] font-medium text-ink-500 dark:text-white/55 hover:text-brass-600 dark:hover:text-[#E2B869] transition-colors"
        >
          <BarChart3 className="h-3 w-3" />
          <span>Stats</span>
        </button>
      </div>
    );
  }

  // Closing boundary (after Sim Shalom, right before Elohai Netzor / Closing)
  if (session) {
    return (
      <div className="no-print mb-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onFinish}
          className="inline-flex items-center gap-1.5 rounded-full border border-brass-500/50 bg-brass-500/15 px-3.5 py-1.5 text-xs font-semibold text-ink-900 dark:text-[#F6F2EA] hover:bg-brass-500/25 transition-colors"
        >
          <Check className="h-3.5 w-3.5 text-brass-600 dark:text-[#E2B869]" />
          <span>Finish &amp; save 19-blessing time</span>
        </button>
        <button
          type="button"
          onClick={onDiscard}
          className="text-xs text-ink-500 dark:text-white/55 hover:text-ink-900 dark:hover:text-white transition-colors"
        >
          Discard
        </button>
      </div>
    );
  }

  if (lastResult) {
    return (
      <div className="no-print mb-4 inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-parchment-200 dark:border-white/10 bg-parchment-100/70 dark:bg-white/[0.04] px-3 py-1.5 text-xs text-ink-500 dark:text-white/60">
        <Timer className="h-3.5 w-3.5 text-brass-600 dark:text-[#E2B869] shrink-0" />
        {lastResult.status === 'saved' ? (
          <>
            <span className="tabular-nums text-ink-700 dark:text-[#F1ECE2]">
              Saved: <strong className="font-semibold">{formatTimerClock(lastResult.durationSeconds)}</strong>
            </span>
            {avgSeconds !== null && (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Avg {formatTimerClock(avgSeconds)}</span>
              </>
            )}
            {lastResult.entryId && (
              <>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={onUndo}
                  className="underline decoration-brass-500/40 underline-offset-2 hover:text-brass-600 dark:hover:text-[#E2B869]"
                >
                  Undo
                </button>
              </>
            )}
          </>
        ) : (
          <span>Skipped ({formatTimerClock(lastResult.durationSeconds)} too short)</span>
        )}
        <span aria-hidden="true">·</span>
        <button
          type="button"
          onClick={onOpenStats}
          className="text-brass-600 dark:text-[#E2B869] underline decoration-brass-500/40 underline-offset-2"
        >
          Stats
        </button>
      </div>
    );
  }

  return null;
}

/** Modal showing timer controls, Focus auto-timer toggle, statistics, and history */
export function AmidahTimerModal({
  open,
  onClose,
  stats,
  session,
  autoEnabled,
  onToggleAutoEnabled,
  season,
  specialDay,
  betRafePronunciation = 'v',
  activeMode,
  onStart,
  onPauseToggle,
  onFinish,
  onDiscard,
  onDeleteEntry,
  onResetAll,
}: {
  open: boolean;
  onClose: () => void;
  stats?: AmidahTimerStats;
  session: AmidahTimerSession | null;
  autoEnabled: boolean;
  onToggleAutoEnabled: () => void;
  season: SeasonOption;
  specialDay: SpecialDay;
  betRafePronunciation?: BetRafePronunciation;
  activeMode: AmidahTimerMode;
  onStart: () => void;
  onPauseToggle: () => void;
  onFinish: () => void;
  onDiscard: () => void;
  onDeleteEntry: (id: string) => void;
  onResetAll: () => void;
}) {
  const [tickNow, setTickNow] = useState(() => Date.now());
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    if (!open) {
      setConfirmReset(false);
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open || !session || session.pausedAtMs !== null) return;
    setTickNow(Date.now());
    const id = window.setInterval(() => setTickNow(Date.now()), 500);
    return () => window.clearInterval(id);
  }, [open, session]);

  if (!open) return null;

  const entries = stats?.entries ?? [];
  const summary = computeAmidahTimerSummary(entries);
  const elapsedSeconds = getTimerElapsedSeconds(session, tickNow);
  const canManualSave = elapsedSeconds >= MIN_MANUAL_SAVE_SECONDS;
  const activeDayLabel = getSpecialDayShortLabel(specialDay)
    ? formatLabelTranslit(getSpecialDayShortLabel(specialDay)!, betRafePronunciation)
    : null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/45 backdrop-blur-[2px] p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Amidah timer and statistics"
        className="w-full max-w-md max-h-[85vh] overflow-y-auto rounded-2xl border border-parchment-200 dark:border-white/15 bg-parchment-50 dark:bg-[#1C1A17] p-5 shadow-2xl space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-ink-900 dark:text-[#F6F2EA] flex items-center gap-2">
              <Timer className="h-4 w-4 text-brass-600 dark:text-[#E2B869]" />
              Amidah Timer &amp; Stats
            </h2>
            <p className="mt-0.5 text-xs text-ink-500 dark:text-white/55">
              Measures all 19 blessings from{' '}
              <span className="font-medium">
                {formatLabelTranslit('Avot', betRafePronunciation)}
              </span>{' '}
              through <span className="font-medium">Sim Shalom</span> (excludes Opening &amp; Closing).
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close timer and stats"
            className="rounded-lg p-1.5 text-ink-500 hover:text-ink-900 dark:text-white/55 dark:hover:text-white hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Live Session Controls (only visible when modal is open — keeps praying screen distraction-free) */}
        <div className="rounded-xl border border-parchment-200 dark:border-white/10 bg-white/80 dark:bg-[#141311]/70 p-4 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-500 dark:text-white/50">
                {session
                  ? session.pausedAtMs
                    ? `Paused · ${MODE_LABEL[session.mode]}`
                    : `Running · ${MODE_LABEL[session.mode]}`
                  : `Ready · ${MODE_LABEL[activeMode]}`}
              </div>
              <div className="mt-0.5 text-2xl font-bold tabular-nums text-ink-900 dark:text-[#F6F2EA]">
                {formatTimerClock(elapsedSeconds)}
              </div>
            </div>
            <div className="text-right text-[11px] text-ink-500 dark:text-white/50">
              <div>{season === 'winter' ? 'Winter' : 'Summer'}</div>
              {activeDayLabel && <div className="text-brass-600 dark:text-[#E2B869]">{activeDayLabel}</div>}
            </div>
          </div>

          {session ? (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onPauseToggle}
                className="inline-flex items-center gap-1.5 rounded-lg border border-parchment-300 dark:border-white/15 bg-white dark:bg-[#2A2621] px-3 py-1.5 text-xs font-semibold text-ink-900 dark:text-[#F6F2EA] hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
              >
                {session.pausedAtMs ? (
                  <>
                    <Play className="h-3.5 w-3.5 text-brass-600 dark:text-[#E2B869]" />
                    Resume
                  </>
                ) : (
                  <>
                    <Pause className="h-3.5 w-3.5 text-brass-600 dark:text-[#E2B869]" />
                    Pause
                  </>
                )}
              </button>
              <button
                type="button"
                disabled={!canManualSave}
                onClick={onFinish}
                className="inline-flex items-center gap-1.5 rounded-lg bg-brass-500/20 dark:bg-brass-500/25 px-3 py-1.5 text-xs font-semibold text-ink-900 dark:text-[#F6F2EA] hover:bg-brass-500/30 disabled:opacity-40 disabled:pointer-events-none transition-colors"
              >
                <Check className="h-3.5 w-3.5 text-brass-600 dark:text-[#E2B869]" />
                Finish &amp; Save
              </button>
              <button
                type="button"
                onClick={onDiscard}
                className="ml-auto inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-ink-500 dark:text-white/55 hover:text-ink-900 dark:hover:text-white transition-colors"
              >
                <RotateCcw className="h-3 w-3" />
                Discard
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onStart}
              className="inline-flex items-center gap-1.5 rounded-lg bg-brass-500/20 dark:bg-brass-500/25 px-3.5 py-2 text-xs font-semibold text-ink-900 dark:text-[#F6F2EA] hover:bg-brass-500/30 transition-colors"
            >
              <Play className="h-3.5 w-3.5 text-brass-600 dark:text-[#E2B869]" />
              Start timer now
            </button>
          )}
        </div>

        {/* Focus Mode auto-timer preference */}
        <div className="flex items-center justify-between gap-3 rounded-xl border border-parchment-200 dark:border-white/10 px-3.5 py-2.5">
          <div className="min-w-0">
            <div className="text-xs font-semibold text-ink-900 dark:text-[#F6F2EA]">
              Silent auto-timer in Focus Mode
            </div>
            <div className="text-[11px] text-ink-500 dark:text-white/55">
              Starts at {formatLabelTranslit('Avot', betRafePronunciation)}, stops at Closing (skips under {MIN_AUTO_SAVE_SECONDS}s).
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={autoEnabled}
            onClick={onToggleAutoEnabled}
            className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
              autoEnabled
                ? 'bg-brass-500/20 text-brass-600 dark:text-[#E2B869] ring-1 ring-brass-500/40'
                : 'bg-parchment-200/70 dark:bg-white/10 text-ink-500 dark:text-white/55'
            }`}
          >
            {autoEnabled ? 'On' : 'Off'}
          </button>
        </div>

        {/* Stats Summary */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-ink-500 dark:text-white/55">
              Your Statistics
            </h3>
            {entries.length > 0 && (
              <span className="text-[11px] text-ink-500 dark:text-white/50">
                Saved with Export/Import
              </span>
            )}
          </div>

          {summary.count === 0 ? (
            <p className="rounded-xl border border-dashed border-parchment-300 dark:border-white/15 px-4 py-5 text-center text-xs text-ink-500 dark:text-white/55">
              No completed Amidah times yet. Finish a run from{' '}
              {formatLabelTranslit('Avot', betRafePronunciation)} through Sim Shalom to see your stats.
            </p>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { label: 'Completed', value: String(summary.count) },
                  { label: 'Average', value: formatTimerClock(summary.avgSeconds) },
                  { label: 'Fastest', value: formatTimerClock(summary.fastestSeconds) },
                  { label: 'Slowest', value: formatTimerClock(summary.slowestSeconds) },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-parchment-200 dark:border-white/10 bg-white/75 dark:bg-[#141311]/55 px-3 py-2.5 text-center"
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

              {/* Per-mode breakdown */}
              <div className="grid grid-cols-3 gap-2">
                {(['read', 'kavana', 'focus'] as const).map((m) => {
                  const info = summary.byMode[m];
                  return (
                    <div
                      key={m}
                      className="rounded-lg border border-parchment-200/80 dark:border-white/10 px-2.5 py-2 text-center"
                    >
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-brass-600 dark:text-[#E2B869]">
                        {MODE_LABEL[m]}
                      </div>
                      <div className="mt-0.5 text-xs font-semibold tabular-nums text-ink-900 dark:text-[#F6F2EA]">
                        {info.count > 0 ? formatTimerClock(info.avgSeconds) : '—'}
                      </div>
                      <div className="text-[10px] text-ink-500 dark:text-white/45 tabular-nums">
                        {info.count} {info.count === 1 ? 'run' : 'runs'}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Recent history */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] font-semibold text-ink-700 dark:text-white/70">
                    Recent ({Math.min(entries.length, 30)}{entries.length > 30 ? ` of ${entries.length}` : ''})
                  </span>
                  {confirmReset ? (
                    <div className="flex items-center gap-2 text-[11px]">
                      <button
                        type="button"
                        onClick={() => {
                          onResetAll();
                          setConfirmReset(false);
                        }}
                        className="font-semibold text-brass-600 dark:text-[#E2B869] underline underline-offset-2"
                      >
                        Confirm clear
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmReset(false)}
                        className="text-ink-500 dark:text-white/55"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmReset(true)}
                      className="text-[11px] text-ink-500 dark:text-white/50 hover:text-ink-900 dark:hover:text-white transition-colors"
                    >
                      Clear all
                    </button>
                  )}
                </div>

                <ul className="max-h-48 overflow-y-auto divide-y divide-parchment-200/80 dark:divide-white/10 rounded-xl border border-parchment-200 dark:border-white/10 bg-white/70 dark:bg-[#141311]/50">
                  {entries.slice(0, 30).map((entry) => {
                    const rawDayLabel = getSpecialDayShortLabel(entry.specialDay);
                  const dayLabel = rawDayLabel
                    ? formatLabelTranslit(rawDayLabel, betRafePronunciation)
                    : null;
                    return (
                      <li
                        key={entry.id}
                        className="flex items-center justify-between gap-2 px-3 py-2 text-xs"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-medium text-ink-900 dark:text-[#F1ECE2]">
                              {formatEntryDate(entry.completedAt)}
                            </span>
                            <span className="rounded bg-parchment-200/70 dark:bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold text-ink-700 dark:text-white/70">
                              {MODE_LABEL[entry.mode]}
                            </span>
                            {dayLabel && (
                              <span className="text-[10px] text-brass-600 dark:text-[#E2B869] truncate">
                                {dayLabel}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="font-semibold tabular-nums text-ink-900 dark:text-[#F6F2EA]">
                            {formatTimerClock(entry.durationSeconds)}
                          </span>
                          <button
                            type="button"
                            onClick={() => onDeleteEntry(entry.id)}
                            aria-label="Delete this timed entry"
                            className="rounded p-1 text-ink-500/70 hover:text-ink-900 dark:text-white/40 dark:hover:text-white transition-colors"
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
      </div>
    </div>
  );
}
