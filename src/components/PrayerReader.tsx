import { Info, Network, Sparkles, Timer, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { AmidahTimerEntry, AmidahTimerStats } from '../utils/backupData';
import {
  AmidahFocusCompletionLine,
  AmidahTimerInlineTrigger,
  AmidahTimerModal,
  computeAmidahTimerSummary,
  getTimerElapsedSeconds,
  MIN_AUTO_SAVE_SECONDS,
  MIN_MANUAL_SAVE_SECONDS,
  type AmidahLastResult,
  type AmidahTimerSession,
} from './AmidahTimer';
import {
  AMIDAH_BARUCH_CUES,
  AMIDAH_KAVANA_FOOTER_SOURCES,
  AMIDAH_SECTION_KAVANA,
  type AmidahActId,
  type AmidahReaderMode,
  type AmidahSourceKey,
} from '../data/amidahKavana';
import type { AshreiSourceKey } from '../data/ashreiVisualization';
import { getNusachMeta } from '../data/metadata';
import type {
  AmidahServiceOption,
  HebrewFont,
  Prayer,
  PrayerSegment,
  ReaderSettings,
  SeasonOption,
  SpecialDay,
  TextScale,
  WordToken,
} from '../types/prayer';
import { isConditionActive, SPECIAL_DAY_OPTIONS } from '../utils/conditions';
import {
  formatHebrew,
  formatLabelTranslit,
  formatSegmentTranslit,
  formatWordTranslit,
} from '../utils/hebrew';
import {
  AleinuOneGraphic,
  AleinuPauseDivider,
  AleinuPostureCue,
  AleinuSourceModal,
  AleinuWitnessGraphic,
  getAleinuWordHighlight,
  renderAleinuHebrewWord,
  type AleinuSourceKey,
} from './AleinuKavana';
import {
  AmidahActBanner,
  AmidahActsMiniMap,
  AmidahBaruchAtahRibbon,
  AmidahBlessingCard,
  AmidahFocusCueLine,
  AmidahFocusView,
  AmidahPostureBanner,
  AmidahSourceModal,
  splitSegmentBeforeBaruch,
} from './AmidahKavana';
import { AmidahOptionsBar } from './AmidahOptionsBar';
import ShemaKavana from './ShemaKavana';
import { SourcesFooter } from './SourcesFooter';
import {
  ASHREI_VERSE_MAP,
  AshreiNunBridge,
  AshreiSourcesModal,
  AshreiVisualizeIntro,
} from './VisualizeAshrei';

interface PrayerReaderProps {
  prayer: Prayer;
  settings: ReaderSettings;
  scrollTargetSection?: string | null;
  onClearScrollTarget?: () => void;
  onChangeSeason: (season: SeasonOption) => void;
  onChangeAmidahService?: (service: AmidahServiceOption) => void;
  onChangeSpecialDay: (day: SpecialDay) => void;
  shemaKavana?: boolean;
  onToggleShemaKavana?: () => void;
  isShemaCosmic?: boolean;
  shemaAnimationsOn?: boolean;
  onToggleShemaAnimations?: () => void;
  onShemaScrollPastChange?: (scrolledPast: boolean) => void;
  ashreiVisualize?: boolean;
  onToggleAshreiVisualize?: () => void;
  aleinuKavana?: boolean;
  onToggleAleinuKavana?: () => void;
  amidahKavana?: boolean;
  onToggleAmidahKavana?: () => void;
  amidahMode?: AmidahReaderMode;
  onChangeAmidahMode?: (mode: AmidahReaderMode) => void;
  amidahTimerStats?: AmidahTimerStats;
  onRecordAmidahTime?: (entry: AmidahTimerEntry) => void;
  onDeleteAmidahTimeEntry?: (id: string) => void;
  onResetAmidahTimerStats?: () => void;
}

const FONT_CLASS: Record<HebrewFont, string> = {
  frank: 'font-he-frank',
  noto: 'font-he-noto',
  heebo: 'font-he-heebo',
};

const HEBREW_SIZE: Record<TextScale, string> = {
  sm: 'text-[1.45rem] leading-[2.1]',
  md: 'text-[1.75rem] sm:text-[1.95rem] leading-[2.15]',
  lg: 'text-[2.1rem] sm:text-[2.35rem] leading-[2.2]',
  xl: 'text-[2.45rem] sm:text-[2.75rem] leading-[2.25]',
};

const VOCAB_HEBREW_SIZE: Record<TextScale, string> = {
  sm: 'text-[1.35rem] leading-[1.9]',
  md: 'text-[1.6rem] leading-[1.95]',
  lg: 'text-[1.9rem] leading-[2.0]',
  xl: 'text-[2.2rem] leading-[2.05]',
};

const VOCAB_TRANSLIT_SIZE: Record<TextScale, string> = {
  sm: 'text-[11px] leading-snug',
  md: 'text-[12px] leading-snug',
  lg: 'text-[14px] leading-snug',
  xl: 'text-[16px] leading-snug',
};

const VOCAB_ENGLISH_SIZE: Record<TextScale, string> = {
  sm: 'text-[10px] leading-tight',
  md: 'text-[11px] leading-tight',
  lg: 'text-[13px] leading-tight',
  xl: 'text-[15px] leading-tight',
};

const TRANSLIT_SIZE: Record<TextScale, string> = {
  sm: 'text-sm leading-relaxed',
  md: 'text-[15px] leading-relaxed',
  lg: 'text-base leading-relaxed',
  xl: 'text-lg leading-relaxed',
};

const ENGLISH_SIZE: Record<TextScale, string> = {
  sm: 'text-sm leading-relaxed',
  md: 'text-[15px] leading-relaxed',
  lg: 'text-base leading-relaxed',
  xl: 'text-lg leading-relaxed',
};

export function PrayerReader({
  prayer,
  settings,
  scrollTargetSection,
  onClearScrollTarget,
  onChangeSeason,
  onChangeAmidahService,
  onChangeSpecialDay,
  shemaKavana = false,
  onToggleShemaKavana,
  isShemaCosmic = false,
  shemaAnimationsOn = true,
  onToggleShemaAnimations,
  onShemaScrollPastChange,
  ashreiVisualize = false,
  onToggleAshreiVisualize,
  aleinuKavana = false,
  onToggleAleinuKavana,
  amidahKavana = false,
  onToggleAmidahKavana,
  amidahMode,
  onChangeAmidahMode,
  amidahTimerStats,
  onRecordAmidahTime,
  onDeleteAmidahTimeEntry,
  onResetAmidahTimerStats,
}: PrayerReaderProps) {
  const nusachMeta = getNusachMeta(prayer.nusach);
  const betMode = settings.betRafePronunciation ?? 'v';
  const fontClass = FONT_CLASS[settings.hebrewFont];
  const heSize = HEBREW_SIZE[settings.textScale];
  const vocabHeSize = VOCAB_HEBREW_SIZE[settings.textScale];
  const englishScale = settings.englishTextScale ?? settings.textScale;
  const trSize = TRANSLIT_SIZE[englishScale];
  const enSize = ENGLISH_SIZE[englishScale];
  const vocabTrSize = VOCAB_TRANSLIT_SIZE[englishScale];
  const vocabEnSize = VOCAB_ENGLISH_SIZE[englishScale];

  const [selectedWord, setSelectedWord] = useState<WordToken | null>(null);
  const [ashreiKavanaHints, setAshreiKavanaHints] = useState(true);
  const [ashreiSourceModal, setAshreiSourceModal] = useState<AshreiSourceKey | null>(null);
  const [aleinuSourceModal, setAleinuSourceModal] = useState<AleinuSourceKey | null>(null);
  const [amidahBaruchCues, setAmidahBaruchCues] = useState(true);
  const [amidahSourceModal, setAmidahSourceModal] = useState<AmidahSourceKey | null>(null);
  const [amidahFocusIndex, setAmidahFocusIndex] = useState(0);
  const [amidahFocusOptionsOpen, setAmidahFocusOptionsOpen] = useState(false);
  const [amidahTimerAuto, setAmidahTimerAuto] = useLocalStorage<boolean>(
    'siddur-learner-amidah-timer-auto-v1',
    true,
  );
  const [amidahTimerSession, setAmidahTimerSession] = useState<AmidahTimerSession | null>(null);
  const [amidahTimerLastResult, setAmidahTimerLastResult] = useState<AmidahLastResult | null>(null);
  const [amidahTimerModalOpen, setAmidahTimerModalOpen] = useState(false);
  const amidahTimerSessionRef = useRef<AmidahTimerSession | null>(null);
  const prevFocusSectionIdRef = useRef<string | null>(null);

  useEffect(() => {
    amidahTimerSessionRef.current = amidahTimerSession;
  }, [amidahTimerSession]);

  const effectiveAmidahMode: AmidahReaderMode =
    amidahMode ?? (amidahKavana ? 'kavana' : 'read');
  const setAmidahReaderMode = (next: AmidahReaderMode) => {
    if (onChangeAmidahMode) {
      onChangeAmidahMode(next);
    } else if (onToggleAmidahKavana && (next === 'kavana') !== amidahKavana) {
      onToggleAmidahKavana();
    }
  };

  const isAshreiVisual = prayer.id === 'ashrei' && ashreiVisualize;
  const isAleinuVisual = prayer.id === 'aleinu' && aleinuKavana;
  const isAmidahKavana = prayer.id === 'amidah' && effectiveAmidahMode === 'kavana';
  const isAmidahFocus = prayer.id === 'amidah' && effectiveAmidahMode === 'focus';
  const amidahTimerEntries = amidahTimerStats?.entries ?? [];
  const amidahTimerAvg =
    amidahTimerEntries.length > 0
      ? computeAmidahTimerSummary(amidahTimerEntries).avgSeconds
      : null;

  const startAmidahTimer = (modeOverride?: AmidahReaderMode) => {
    setAmidahTimerLastResult(null);
    setAmidahTimerSession({
      startedAtMs: Date.now(),
      accumulatedPausedMs: 0,
      pausedAtMs: null,
      mode: modeOverride ?? effectiveAmidahMode,
    });
  };

  const togglePauseAmidahTimer = () => {
    setAmidahTimerSession((prev) => {
      if (!prev) return null;
      const now = Date.now();
      if (prev.pausedAtMs !== null) {
        return {
          ...prev,
          accumulatedPausedMs: prev.accumulatedPausedMs + Math.max(0, now - prev.pausedAtMs),
          pausedAtMs: null,
        };
      }
      return { ...prev, pausedAtMs: now };
    });
  };

  const finishAmidahTimer = (minSeconds: number) => {
    const active = amidahTimerSessionRef.current;
    if (!active) return;
    const elapsed = getTimerElapsedSeconds(active);
    setAmidahTimerSession(null);
    if (elapsed < minSeconds) {
      setAmidahTimerLastResult({ status: 'skipped-short', durationSeconds: elapsed });
      return;
    }
    const completedAt = new Date().toISOString();
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    onRecordAmidahTime?.({
      id,
      completedAt,
      durationSeconds: elapsed,
      mode: active.mode,
      season: settings.season,
      specialDay: settings.specialDay,
    });
    setAmidahTimerLastResult({ status: 'saved', durationSeconds: elapsed, entryId: id });
  };

  const discardAmidahTimer = () => {
    setAmidahTimerSession(null);
  };

  const undoLastAmidahTimer = () => {
    if (amidahTimerLastResult?.entryId) {
      onDeleteAmidahTimeEntry?.(amidahTimerLastResult.entryId);
    }
    setAmidahTimerLastResult(null);
  };
  const jumpToElement = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  useEffect(() => {
    if (!selectedWord) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedWord(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedWord]);

  useEffect(() => {
    if (!scrollTargetSection) return;
    const targetId = `sec-${scrollTargetSection}`;

    let frame2 = 0;
    const frame1 = requestAnimationFrame(() => {
      frame2 = requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        onClearScrollTarget?.();
      });
    });
    return () => {
      cancelAnimationFrame(frame1);
      if (frame2) cancelAnimationFrame(frame2);
    };
  }, [prayer.id, scrollTargetSection, onClearScrollTarget]);

  useEffect(() => {
    if (prayer.id !== 'shema' || !shemaKavana || !onShemaScrollPastChange) {
      onShemaScrollPastChange?.(false);
      return;
    }

    let rafId = 0;
    let lastPast: boolean | null = null;

    const evaluate = () => {
      rafId = 0;
      const veahavtaEl = document.getElementById('sec-veahavta');
      if (!veahavtaEl) return;

      const vh = window.innerHeight || 800;
      const top = veahavtaEl.getBoundingClientRect().top;

      // Hysteresis thresholds prevent flicker if a user pauses near the boundary:
      // fade out once Ve'ahavta reaches 25% up from the bottom (top <= 75% vh),
      // and restore cosmic mode when scrolling back up so Ve'ahavta drops below 12% from the bottom (top >= 88% vh).
      let nextPast = lastPast ?? false;
      if (!nextPast && top <= vh * 0.75) {
        nextPast = true;
      } else if (nextPast && top >= vh * 0.88) {
        nextPast = false;
      }

      if (nextPast !== lastPast) {
        lastPast = nextPast;
        onShemaScrollPastChange(nextPast);
      }
    };

    const schedule = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(evaluate);
      }
    };

    evaluate();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [prayer.id, shemaKavana, onShemaScrollPastChange]);

  const isCosmic = prayer.id === 'shema' && isShemaCosmic;
  const isPeekHelpful = !settings.showTranslit || !settings.showEnglish;
  const amidahService: AmidahServiceOption =
    prayer.nusach === 'ashkenaz' ? (settings.amidahService ?? 'shacharit') : 'shacharit';
  const visibleSections = prayer.sections
    .filter((section) =>
      isConditionActive(section.when, settings.season, settings.specialDay, amidahService),
    )
    .map((section) =>
      prayer.nusach === 'ashkenaz' &&
      section.id === 'sim-shalom' &&
      amidahService === 'minchah-maariv'
        ? {
            ...section,
            titleHe: 'שָׁלוֹם רַב',
            titleEn: '19. Shalom Rav (Peace)',
          }
        : section,
    );

  useEffect(() => {
    if (!isAmidahFocus || !scrollTargetSection) return;
    const idx = visibleSections.findIndex((sec) => sec.id === scrollTargetSection);
    if (idx >= 0) {
      setAmidahFocusIndex(idx);
      onClearScrollTarget?.();
    }
  }, [isAmidahFocus, scrollTargetSection, visibleSections, onClearScrollTarget]);

  const activeFocusSectionId = isAmidahFocus
    ? visibleSections[Math.max(0, Math.min(amidahFocusIndex, visibleSections.length - 1))]?.id ??
      null
    : null;

  useEffect(() => {
    if (!isAmidahFocus) {
      prevFocusSectionIdRef.current = null;
      return;
    }
    const prevId = prevFocusSectionIdRef.current;
    if (prevId === activeFocusSectionId) return;
    prevFocusSectionIdRef.current = activeFocusSectionId;

    if (!amidahTimerAuto) return;

    if (activeFocusSectionId === 'avot' && !amidahTimerSessionRef.current) {
      setAmidahTimerLastResult(null);
      setAmidahTimerSession({
        startedAtMs: Date.now(),
        accumulatedPausedMs: 0,
        pausedAtMs: null,
        mode: 'focus',
      });
    } else if (activeFocusSectionId === 'amidah-closing' && amidahTimerSessionRef.current) {
      const active = amidahTimerSessionRef.current;
      const elapsed = getTimerElapsedSeconds(active);
      setAmidahTimerSession(null);
      if (elapsed < MIN_AUTO_SAVE_SECONDS) {
        setAmidahTimerLastResult({ status: 'skipped-short', durationSeconds: elapsed });
        return;
      }
      const completedAt = new Date().toISOString();
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      onRecordAmidahTime?.({
        id,
        completedAt,
        durationSeconds: elapsed,
        mode: active.mode,
        season: settings.season,
        specialDay: settings.specialDay,
      });
      setAmidahTimerLastResult({ status: 'saved', durationSeconds: elapsed, entryId: id });
    }
  }, [
    isAmidahFocus,
    activeFocusSectionId,
    amidahTimerAuto,
    onRecordAmidahTime,
    settings.season,
    settings.specialDay,
  ]);

  const activeSpecialDayLabel = formatLabelTranslit(
    SPECIAL_DAY_OPTIONS.find((opt) => opt.id === settings.specialDay)?.label ??
      'Regular Weekday',
    betMode,
  );
  const shortSpecialDay = activeSpecialDayLabel.replace(/\s*\(.*\)$/, '');
  const amidahSeasonLabel = `${settings.season === 'winter' ? 'Winter' : 'Summer'}${
    settings.specialDay === 'none' ? '' : ` · ${shortSpecialDay}`
  }${
    prayer.nusach === 'ashkenaz' && amidahService === 'minchah-maariv' ? ' · Shalom Rav' : ''
  }`;

  const renderSegmentPart = (
    segment: PrayerSegment,
    partWords: WordToken[],
    partTr: string,
    partEn: string,
    keySuffix: string,
    showSourceRef: boolean,
  ) =>
    settings.displayMode === 'sentence' ? (
      <div className="space-y-2.5">
        {settings.showHebrew && (
          <p
            className={`hebrew-text ${fontClass} ${heSize} text-right text-ink-900 dark:text-[#F6F2EA]`}
            lang="he"
          >
            {partWords.map((word, idx) => (
              <span key={`${segment.id}-${keySuffix}-w-${idx}`}>
                <button
                  type="button"
                  onClick={() => setSelectedWord(word)}
                  className="inline cursor-pointer appearance-none bg-transparent p-0 m-0 border-0 font-inherit focus:outline-none text-inherit"
                >
                  {formatHebrew(word.he, settings.showNikud)}
                </button>
                {idx < partWords.length - 1 ? ' ' : ''}
              </span>
            ))}
          </p>
        )}

        {settings.showTranslit && partTr && (
          <p
            className={`ltr-text font-translit ${trSize} font-normal tracking-[0.01em] text-brass-600 dark:text-[#E2B869]`}
          >
            {formatSegmentTranslit(partWords, partTr, betMode)}
          </p>
        )}

        {settings.showEnglish && partEn && (
          <p className={`ltr-text ${enSize} text-ink-700 dark:text-white/80`}>
            {partEn}
            {showSourceRef && segment.sourceRef && (
              <span className="ml-2 text-xs whitespace-nowrap text-ink-500 dark:text-white/45">
                ({segment.sourceRef})
              </span>
            )}
          </p>
        )}
      </div>
    ) : (
      <div className="space-y-3">
        <div className="flex flex-wrap gap-x-2.5 gap-y-3.5" dir="rtl">
          {partWords.map((word, idx) => (
            <button
              type="button"
              key={`${segment.id}-${keySuffix}-vw-${idx}`}
              onClick={() => setSelectedWord(word)}
              className="cursor-pointer flex flex-col items-center text-center rounded-xl border px-3 py-2 min-w-[4.25rem] shadow-[0_1px_2px_rgba(0,0,0,0.03)] border-parchment-200/90 dark:border-white/10 bg-white/80 dark:bg-white/[0.04]"
            >
              {settings.showHebrew && (
                <span
                  className={`hebrew-text ${fontClass} ${vocabHeSize} text-ink-900 dark:text-[#F6F2EA]`}
                  lang="he"
                >
                  {formatHebrew(word.he, settings.showNikud)}
                </span>
              )}
              {settings.showTranslit && (
                <span
                  className={`ltr-text font-translit ${vocabTrSize} font-normal tracking-[0.01em] mt-0.5 text-brass-600 dark:text-[#E2B869]`}
                  dir="ltr"
                >
                  {formatWordTranslit(word.he, word.tr, betMode, word.trAshk)}
                </span>
              )}
              {settings.showEnglish && (
                <span
                  className={`ltr-text ${vocabEnSize} mt-0.5 max-w-[10rem] text-ink-500 dark:text-white/65`}
                  dir="ltr"
                >
                  {word.en}
                </span>
              )}
            </button>
          ))}
        </div>

        {settings.showEnglish && partEn && (
          <p className={`ltr-text ${enSize} italic text-ink-700 dark:text-white/65`}>
            {partEn}
            {showSourceRef && segment.sourceRef ? ` (${segment.sourceRef})` : ''}
          </p>
        )}
      </div>
    );

  const renderAmidahFocusSegment = (segment: PrayerSegment) => {
    const cue = AMIDAH_BARUCH_CUES[segment.id];
    const splitBaruch = cue?.kind === 'baruch-atah' ? splitSegmentBeforeBaruch(segment) : null;
    const fullTr = segment.tr ?? segment.words.map((w) => w.tr).join(' ');

    if (cue && splitBaruch) {
      return (
        <div className="space-y-3">
          {renderSegmentPart(
            segment,
            splitBaruch.beforeWords,
            splitBaruch.beforeTr,
            splitBaruch.beforeEn,
            'focus-pre',
            false,
          )}
          <AmidahFocusCueLine
            cue={cue}
            showNikud={settings.showNikud}
            hebrewFontClass={fontClass}
            onOpenNameSource={() => setAmidahSourceModal('baruchAtah')}
            onOpenBowSource={() => setAmidahSourceModal('bowing')}
            onOpenSource={setAmidahSourceModal}
          />
          {renderSegmentPart(
            segment,
            splitBaruch.afterWords,
            splitBaruch.afterTr,
            splitBaruch.afterEn,
            'focus-post',
            true,
          )}
        </div>
      );
    }

    return (
      <div className="space-y-3">
        {cue && (
          <AmidahFocusCueLine
            cue={cue}
            showNikud={settings.showNikud}
            hebrewFontClass={fontClass}
            onOpenNameSource={() => setAmidahSourceModal('baruchAtah')}
            onOpenBowSource={() => setAmidahSourceModal('bowing')}
            onOpenSource={setAmidahSourceModal}
          />
        )}
        {renderSegmentPart(segment, segment.words, fullTr, segment.en, 'focus', true)}
      </div>
    );
  };

  return (
    <main
      className={`print-container relative z-10 w-full min-w-0 mx-auto max-w-4xl px-4 ${
        isAmidahFocus ? 'py-5 sm:py-6 pb-6 sm:pb-8' : 'py-8 sm:py-10 pb-28'
      }`}
    >
      {/* Prayer Header (slim single-row bar in Focus mode so emblem sits right at the top) */}
      <div
        className={`${isAmidahFocus ? 'mb-5 pb-4' : 'mb-8 sm:mb-10 pb-6'} border-b transition-colors duration-700 ease-in-out ${
          isCosmic
            ? 'border-[#232742]/80'
            : 'border-parchment-200 dark:border-white/10'
        }`}
      >
        {isAmidahFocus ? (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-sm font-bold tracking-tight text-ink-900 dark:text-[#F6F2EA]">
              {prayer.titleEn}
            </h1>
            <div
              role="group"
              aria-label="Amidah view mode"
              className="no-print inline-flex items-center gap-1 rounded-xl border border-parchment-300 dark:border-white/15 bg-parchment-100/90 dark:bg-white/[0.06] p-1"
            >
              {(
                [
                  { id: 'read', label: 'Read' },
                  { id: 'kavana', label: 'Kavana' },
                  { id: 'focus', label: 'Focus' },
                ] as const
              ).map((opt) => {
                const active = effectiveAmidahMode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setAmidahReaderMode(opt.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold transition-all duration-200 ${
                      active
                        ? 'bg-white dark:bg-[#2A2621] text-ink-900 dark:text-[#F6F2EA] shadow-sm ring-1 ring-brass-500/35'
                        : 'text-ink-700 dark:text-white/65 hover:text-ink-900 dark:hover:text-white'
                    }`}
                  >
                    {opt.id !== 'read' && (
                      <Sparkles
                        className={`h-3 w-3 shrink-0 ${
                          active ? 'text-brass-600 dark:text-[#E2B869]' : 'text-ink-500 dark:text-white/40'
                        }`}
                      />
                    )}
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="ltr-text min-w-0">
            <div
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold tracking-wide mb-2 transition-colors duration-700 ease-in-out ${
                isCosmic
                  ? 'bg-[#15182B]/80 border border-[#D4AF37]/25 text-[#E5C158]'
                  : 'bg-brass-500/10 text-brass-600 dark:text-[#E2B869]'
              }`}
            >
              {nusachMeta.label} · {nusachMeta.hebrewLabel}
            </div>
            <h1
              className={`text-2xl sm:text-3xl font-bold tracking-tight transition-colors duration-700 ease-in-out ${
                isCosmic ? 'text-[#FAF6EE]' : 'text-ink-900 dark:text-[#F6F2EA]'
              }`}
            >
              {prayer.titleEn}
            </h1>
            <p
              className={`text-sm mt-1 max-w-xl leading-relaxed transition-colors duration-700 ease-in-out ${
                isCosmic ? 'text-[#B8B3CC]' : 'text-ink-500 dark:text-white/60'
              }`}
            >
              {prayer.subtitle}
            </p>
          </div>
          <div
            className={`hebrew-text ${fontClass} text-3xl sm:text-4xl font-medium leading-relaxed transition-colors duration-700 ease-in-out ${
              isCosmic ? 'text-[#FAF6EE]' : 'text-ink-900 dark:text-[#F6F2EA]'
            }`}
            lang="he"
          >
            {formatHebrew(prayer.titleHe, settings.showNikud)}
          </div>
        </div>
        )}

        {/* Shema Kabbalah Mode toggle */}
        {prayer.id === 'shema' && onToggleShemaKavana && (
          <div className="no-print mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              aria-pressed={shemaKavana}
              onClick={onToggleShemaKavana}
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold shadow-sm transition-all ${
                shemaKavana
                  ? 'border-[#D4AF37]/60 bg-[#111424] text-[#F3D574] hover:bg-[#191D36]'
                  : 'border-parchment-300 dark:border-white/15 bg-white dark:bg-[#1C1A17] text-ink-800 dark:text-[#F1ECE2] hover:bg-parchment-100 dark:hover:bg-white/10'
              }`}
            >
              <Sparkles
                className={`h-3.5 w-3.5 shrink-0 ${
                  shemaKavana ? 'text-[#E5C158]' : 'text-brass-600 dark:text-[#E2B869]'
                }`}
              />
              <span>Kabbalah Mode: {shemaKavana ? 'On' : 'Off'}</span>
            </button>
          </div>
        )}

        {/* Ashrei Visualize Mode toggle (mirrors Shema Kabbalah Mode) */}
        {prayer.id === 'ashrei' && onToggleAshreiVisualize && (
          <div className="no-print mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              aria-pressed={ashreiVisualize}
              onClick={onToggleAshreiVisualize}
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold shadow-sm transition-all duration-300 ${
                ashreiVisualize
                  ? 'border-brass-500/60 bg-brass-500/15 text-ink-900 dark:text-[#F6F2EA] hover:bg-brass-500/20'
                  : 'border-parchment-300 dark:border-white/15 bg-white dark:bg-[#1C1A17] text-ink-800 dark:text-[#F1ECE2] hover:bg-parchment-100 dark:hover:bg-white/10'
              }`}
            >
              <Network className="h-3.5 w-3.5 text-brass-600 dark:text-[#E2B869] shrink-0" />
              <span>Visualize Mode: {ashreiVisualize ? 'On' : 'Off'}</span>
            </button>

            <button
              type="button"
              aria-pressed={ashreiKavanaHints}
              onClick={() => setAshreiKavanaHints((v) => !v)}
              className={`rounded-xl border px-3 py-2 text-xs font-medium transition-all duration-300 ${
                ashreiVisualize
                  ? 'opacity-100 scale-100'
                  : 'opacity-0 scale-95 pointer-events-none'
              } ${
                ashreiKavanaHints
                  ? 'border-brass-500/40 bg-brass-500/10 text-brass-600 dark:text-[#E2B869]'
                  : 'border-parchment-300 dark:border-white/15 bg-white dark:bg-[#1C1A17] text-ink-500 dark:text-white/55'
              }`}
              tabIndex={ashreiVisualize ? 0 : -1}
            >
              Kavana Hints: {ashreiKavanaHints ? 'On' : 'Off'}
            </button>
          </div>
        )}

        {/* Aleinu Visualize Mode toggle (mirrors Ashrei inline cues) */}
        {prayer.id === 'aleinu' && onToggleAleinuKavana && (
          <div className="no-print mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              aria-pressed={aleinuKavana}
              onClick={onToggleAleinuKavana}
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold shadow-sm transition-all duration-300 ${
                aleinuKavana
                  ? 'border-brass-500/60 bg-brass-500/15 text-ink-900 dark:text-[#F6F2EA] hover:bg-brass-500/20'
                  : 'border-parchment-300 dark:border-white/15 bg-white dark:bg-[#1C1A17] text-ink-800 dark:text-[#F1ECE2] hover:bg-parchment-100 dark:hover:bg-white/10'
              }`}
            >
              <Network className="h-3.5 w-3.5 text-brass-600 dark:text-[#E2B869] shrink-0" />
              <span>Visualize Mode: {aleinuKavana ? 'On' : 'Off'}</span>
            </button>
          </div>
        )}

        {/* Amidah 3-way Read / Kavana / Focus mode switch (inside /pray/amidah) */}
        {!isAmidahFocus && prayer.id === 'amidah' && (onChangeAmidahMode || onToggleAmidahKavana) && (
          <div className="no-print mt-4 flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="Amidah view mode"
              className="inline-flex items-center gap-1 rounded-xl border border-parchment-300 dark:border-white/15 bg-parchment-100/90 dark:bg-white/[0.06] p-1 shadow-sm"
            >
              {(
                [
                  { id: 'read', label: 'Read' },
                  { id: 'kavana', label: 'Kavana' },
                  { id: 'focus', label: 'Focus' },
                ] as const
              ).map((opt) => {
                const active = effectiveAmidahMode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setAmidahReaderMode(opt.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-200 ${
                      active
                        ? 'bg-white dark:bg-[#2A2621] text-ink-900 dark:text-[#F6F2EA] shadow-sm ring-1 ring-brass-500/35'
                        : 'text-ink-700 dark:text-white/65 hover:text-ink-900 dark:hover:text-white'
                    }`}
                  >
                    {opt.id !== 'read' && (
                      <Sparkles
                        className={`h-3 w-3 shrink-0 ${
                          active ? 'text-brass-600 dark:text-[#E2B869]' : 'text-ink-500 dark:text-white/40'
                        }`}
                      />
                    )}
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>

            {isAmidahKavana && (
              <button
                type="button"
                aria-pressed={amidahBaruchCues}
                onClick={() => setAmidahBaruchCues((v) => !v)}
                className={`rounded-xl border px-3 py-2 text-xs font-medium transition-all duration-200 ${
                  amidahBaruchCues
                    ? 'border-brass-500/40 bg-brass-500/10 text-brass-600 dark:text-[#E2B869]'
                    : 'border-parchment-300 dark:border-white/15 bg-white dark:bg-[#1C1A17] text-ink-500 dark:text-white/55'
                }`}
              >
                Bow &amp; Closing Cues: {amidahBaruchCues ? 'On' : 'Off'}
              </button>
            )}

            <button
              type="button"
              onClick={() => setAmidahTimerModalOpen(true)}
              aria-label="Open Amidah timer and statistics"
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-all duration-200 ${
                amidahTimerSession
                  ? 'border-brass-500/60 bg-brass-500/15 text-ink-900 dark:text-[#F6F2EA] shadow-sm'
                  : 'border-brass-500/35 bg-white dark:bg-[#1C1A17] text-brass-600 dark:text-[#E2B869] hover:bg-brass-500/10'
              }`}
            >
              <Timer className="h-3.5 w-3.5 shrink-0" />
              <span>
                {amidahTimerSession
                  ? amidahTimerSession.pausedAtMs
                    ? 'Timer paused'
                    : 'Timing…'
                  : amidahTimerAvg !== null
                    ? `Timer · ${Math.floor(amidahTimerAvg / 60)}:${String(amidahTimerAvg % 60).padStart(2, '0')} avg`
                    : 'Timer & Stats'}
              </span>
              {amidahTimerSession && !amidahTimerSession.pausedAtMs && (
                <span className="h-1.5 w-1.5 rounded-full bg-brass-500 animate-pulse" aria-hidden="true" />
              )}
            </button>
          </div>
        )}

        {/* Helpful tap-to-peek hint when user hides translit or English */}
        {!isAmidahFocus && isPeekHelpful && settings.showHebrew && (
          <div
            className={`no-print mt-4 inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-colors duration-700 ease-in-out ${
              isCosmic
                ? 'text-[#B8B3CC] bg-[#15182B]/75'
                : 'text-ink-500 dark:text-white/55 bg-parchment-100 dark:bg-white/5'
            }`}
          >
            <Info
              className={`h-3.5 w-3.5 shrink-0 transition-colors duration-700 ease-in-out ${
                isCosmic ? 'text-[#E5C158]' : 'text-brass-600 dark:text-[#E2B869]'
              }`}
            />
            <span>Tip: Tap any Hebrew word to peek at its pronunciation and meaning.</span>
          </div>
        )}
      </div>

      {/* Smooth Inline Ashrei Visualize Intro */}
      {prayer.id === 'ashrei' && (
        <AshreiVisualizeIntro
          open={isAshreiVisual}
          nusach={prayer.nusach}
          showNikud={settings.showNikud}
          betRafePronunciation={betMode}
          hebrewFontClass={fontClass}
          onOpenSources={setAshreiSourceModal}
          onJumpToFocus={() => jumpToElement('ashrei-v16')}
        />
      )}

      {/* Smooth Inline Amidah 3-Act Journey Mini-Map */}
      {prayer.id === 'amidah' && (
        <AmidahActsMiniMap
          open={isAmidahKavana}
          onJumpToSection={(sectionId) => jumpToElement(`sec-${sectionId}`)}
          onOpenSources={setAmidahSourceModal}
        />
      )}

      {/* Seasonal / Holiday & Quick-Jump Bar (collapsed behind pill in Focus mode) */}
      {(!isAmidahFocus || amidahFocusOptionsOpen) && (
        <AmidahOptionsBar
          prayer={prayer}
          season={settings.season}
          amidahService={amidahService}
          specialDay={settings.specialDay}
          betRafePronunciation={betMode}
          onChangeSeason={onChangeSeason}
          onChangeAmidahService={onChangeAmidahService}
          onChangeSpecialDay={onChangeSpecialDay}
        />
      )}

      {isAmidahFocus && (
        <AmidahFocusView
          sections={visibleSections}
          activeIndex={amidahFocusIndex}
          onChangeIndex={setAmidahFocusIndex}
          season={settings.season}
          amidahService={amidahService}
          specialDay={settings.specialDay}
          hebrewFontClass={fontClass}
          showNikud={settings.showNikud}
          betRafePronunciation={betMode}
          isControlsDisabled={Boolean(selectedWord || amidahSourceModal || amidahTimerModalOpen)}
          seasonBarOpen={amidahFocusOptionsOpen}
          seasonLabel={amidahSeasonLabel}
          onToggleSeasonBar={() => setAmidahFocusOptionsOpen((v) => !v)}
          onOpenSource={setAmidahSourceModal}
          renderSegmentBlock={renderAmidahFocusSegment}
          timerTopButton={
            <button
              type="button"
              onClick={() => setAmidahTimerModalOpen(true)}
              aria-label="Amidah timer and statistics"
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold touch-manipulation transition-colors ${
                amidahTimerSession
                  ? 'border-brass-500/55 bg-brass-500/15 text-brass-600 dark:text-[#E2B869]'
                  : 'border-parchment-300 dark:border-white/15 bg-parchment-100/70 dark:bg-white/[0.06] text-ink-700 dark:text-[#F1ECE2] hover:border-brass-500/45 hover:text-brass-600 dark:hover:text-[#E2B869]'
              }`}
            >
              <Timer className="h-3.5 w-3.5 shrink-0 text-brass-600 dark:text-[#E2B869]" />
              <span>
                {amidahTimerSession
                  ? amidahTimerSession.pausedAtMs
                    ? 'Paused'
                    : 'Timing'
                  : 'Timer'}
              </span>
              {amidahTimerSession && !amidahTimerSession.pausedAtMs && (
                <span
                  className="h-1.5 w-1.5 rounded-full bg-brass-500 animate-pulse"
                  aria-hidden="true"
                />
              )}
            </button>
          }
          timerOpeningLine={
            <button
              type="button"
              onClick={() => setAmidahTimerModalOpen(true)}
              className="inline-flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 rounded-full border border-parchment-200 dark:border-white/12 bg-parchment-100/70 dark:bg-white/[0.04] px-3 py-1 text-[11px] text-ink-500 dark:text-white/60 hover:border-brass-500/45 hover:text-ink-900 dark:hover:text-white transition-colors"
            >
              <Timer className="h-3 w-3 text-brass-600 dark:text-[#E2B869] shrink-0" />
              <span>
                {amidahTimerAuto
                  ? `Auto-timer starts at ${formatLabelTranslit('Avot', betMode)}`
                  : 'Timer off · tap to enable'}
              </span>
              {amidahTimerAvg !== null && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums text-brass-600 dark:text-[#E2B869] font-semibold">
                    Avg {Math.floor(amidahTimerAvg / 60)}:{String(amidahTimerAvg % 60).padStart(2, '0')}
                  </span>
                </>
              )}
            </button>
          }
          timerClosingLine={
            amidahTimerLastResult ? (
              <AmidahFocusCompletionLine
                result={amidahTimerLastResult}
                avgSeconds={amidahTimerAvg}
                onUndo={undoLastAmidahTimer}
                onOpenStats={() => setAmidahTimerModalOpen(true)}
              />
            ) : undefined
          }
        />
      )}

      {!isAmidahFocus && prayer.showJumpNav && visibleSections.length > 2 && (
        <nav
          aria-label="Prayer sections"
          className="no-print mb-7 w-full max-w-full flex items-center gap-1.5 overflow-x-auto pb-1"
        >
          {visibleSections.map((sec) => (
            <a
              key={sec.id}
              href={`#sec-${sec.id}`}
              className={`shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors duration-700 ease-in-out ${
                isCosmic
                  ? 'border-[#D4AF37]/25 bg-[#15182B]/75 text-[#E6E1D6] hover:border-[#E5C158]/60 hover:text-[#F3D574]'
                  : 'border-parchment-200 dark:border-white/10 bg-white/80 dark:bg-white/[0.04] text-ink-700 dark:text-white/75 hover:border-brass-500/50 hover:text-brass-600 dark:hover:text-[#E2B869]'
              }`}
            >
              {formatLabelTranslit(sec.shortLabel ?? sec.titleEn, betMode)}
            </a>
          ))}
        </nav>
      )}

      {/* Sections (kept printable when Focus mode is active) */}
      <div className={`space-y-12 ${isAmidahFocus ? 'hidden print:block' : ''}`}>
        {visibleSections.map((section) => {
            const visibleSegments = section.segments.filter((segment) =>
              isConditionActive(
                segment.when,
                settings.season,
                settings.specialDay,
                amidahService,
              ),
            );
            const showShemaKavanaCard =
              prayer.id === 'shema' &&
              section.id === 'shema-declaration' &&
              shemaKavana;
            const amidahSectionKavana =
              prayer.id === 'amidah' ? AMIDAH_SECTION_KAVANA[section.id] : undefined;
            const amidahActStart: AmidahActId | null =
              prayer.id === 'amidah'
                ? section.id === 'avot'
                  ? 'praise'
                  : section.id === 'daat'
                    ? 'requests'
                    : section.id === 'retzei'
                      ? 'thanks'
                      : null
                : null;

            return (
              <section
                key={section.id}
                id={`sec-${section.id}`}
                className="scroll-mt-40"
                aria-labelledby={`heading-${section.id}`}
              >
                {amidahActStart && (
                  <AmidahActBanner
                    act={amidahActStart}
                    open={isAmidahKavana}
                    onOpenSources={() => setAmidahSourceModal('acts')}
                  />
                )}

                {/* Section Header */}
                <div className="mb-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2
                      id={`heading-${section.id}`}
                      className={`text-xs font-bold uppercase tracking-[0.14em] transition-colors duration-700 ease-in-out ${
                        isCosmic ? 'text-[#E5C158]' : 'text-brass-600 dark:text-[#E2B869]'
                      }`}
                    >
                      {formatLabelTranslit(section.titleEn, betMode)}
                    </h2>
                    <span
                      className={`hebrew-text ${fontClass} text-lg leading-relaxed transition-colors duration-700 ease-in-out ${
                        isCosmic ? 'text-[#D6D1E6]' : 'text-ink-700 dark:text-white/75'
                      }`}
                      lang="he"
                    >
                      {formatHebrew(section.titleHe, settings.showNikud)}
                    </span>
                  </div>
                </div>

                {prayer.id === 'amidah' && !isAmidahFocus && (section.id === 'avot' || section.id === 'amidah-closing') && (
                  <AmidahTimerInlineTrigger
                    position={section.id === 'avot' ? 'avot' : 'closing'}
                    session={amidahTimerSession}
                    lastResult={amidahTimerLastResult}
                    avgSeconds={amidahTimerAvg}
                    onStart={() => startAmidahTimer()}
                    onFinish={() => finishAmidahTimer(MIN_MANUAL_SAVE_SECONDS)}
                    onDiscard={discardAmidahTimer}
                    onUndo={undoLastAmidahTimer}
                    onOpenStats={() => setAmidahTimerModalOpen(true)}
                  />
                )}

                {amidahSectionKavana && section.id !== 'amidah-opening' && (
                  <AmidahBlessingCard
                    kavana={amidahSectionKavana}
                    open={isAmidahKavana}
                    season={settings.season}
                    amidahService={amidahService}
                    specialDay={settings.specialDay}
                    betRafePronunciation={betMode}
                    onOpenSource={setAmidahSourceModal}
                  />
                )}

                {isAmidahKavana && section.id === 'amidah-opening' && (
                  <AmidahPostureBanner
                    kind="opening"
                    onOpenSource={() => setAmidahSourceModal('opening')}
                  />
                )}

                {showShemaKavanaCard && (
                  <div className="no-print">
                    <ShemaKavana
                      nusach={prayer.nusach}
                      showNikud={settings.showNikud}
                      betRafePronunciation={betMode}
                      hebrewFontClass={fontClass}
                      fullScreenCosmic={isCosmic}
                      animationsOn={shemaAnimationsOn}
                      onToggleAnimations={onToggleShemaAnimations}
                    />
                  </div>
                )}

                {/* Segments */}
                <div
                  className={`divide-y transition-colors duration-700 ease-in-out ${
                    isCosmic ? 'divide-[#232742]/70' : 'divide-parchment-200/80 dark:divide-white/10'
                  } ${showShemaKavanaCard ? 'hidden print:block' : ''}`}
                >
                  {visibleSegments.map((segment) => {
                    const fullTranslit =
                      segment.tr ?? segment.words.map((w) => w.tr).join(' ');
                    const ashreiVerse =
                      prayer.id === 'ashrei' ? ASHREI_VERSE_MAP.get(segment.id) : undefined;
                    const isAshreiFocusPe = ashreiVerse?.verseNum === 16;
                    const isAshreiNameVerse =
                      prayer.id === 'ashrei' && segment.id === 'ashrei-intro-2';
                    const showHintRow =
                      isAshreiVisual &&
                      Boolean(ashreiVerse) &&
                      (ashreiKavanaHints || isAshreiFocusPe);
                    const amidahBaruchCue =
                      isAmidahKavana && amidahBaruchCues
                        ? AMIDAH_BARUCH_CUES[segment.id]
                        : undefined;
                    const splitBaruch =
                      amidahBaruchCue?.kind === 'baruch-atah'
                        ? splitSegmentBeforeBaruch(segment)
                        : null;
                    const isClosingStepsSegment =
                      isAmidahKavana &&
                      (segment.id === 'oseh-shalom-regular' ||
                        segment.id === 'oseh-shalom-aseret');

                    const renderPartContent = (
                      partWords: WordToken[],
                      partTr: string,
                      partEn: string,
                      keySuffix: string,
                      showSourceRef: boolean,
                    ) =>
                      renderSegmentPart(
                        segment,
                        partWords,
                        partTr,
                        partEn,
                        keySuffix,
                        showSourceRef,
                      );

                    return (
                      <div key={segment.id}>
                        {isAleinuVisual && segment.id === 'aleinu-5' && (
                          <AleinuPauseDivider onClick={() => setAleinuSourceModal('pause')} />
                        )}
                        {prayer.id === 'ashrei' && ashreiVerse?.verseNum === 14 && (
                          <AshreiNunBridge
                            open={isAshreiVisual}
                            showNikud={settings.showNikud}
                            hebrewFontClass={fontClass}
                          />
                        )}
                        {isClosingStepsSegment && (
                          <div className="pt-3">
                            <AmidahPostureBanner
                              kind="closing"
                              isAseretYemei={settings.specialDay === 'aseret-yemei'}
                              onOpenSource={() => setAmidahSourceModal('closingSteps')}
                            />
                          </div>
                        )}

                        <article
                          id={ashreiVerse ? `ashrei-v${ashreiVerse.verseNum}` : undefined}
                          className={`print-segment py-5 first:pt-2 scroll-mt-40 transition-all duration-500 ease-in-out ${
                            segment.badge
                              ? 'my-2 rounded-xl border border-brass-500/30 bg-brass-500/[0.04] px-4 -mx-4'
                              : isAshreiVisual && isAshreiFocusPe
                                ? 'my-2 rounded-xl border border-brass-500/45 bg-brass-500/[0.07] dark:bg-brass-500/15 px-3 -mx-3 sm:px-4 sm:-mx-4'
                                : ''
                          }`}
                        >
                          {/* Seasonal / Holiday Insert Badge */}
                          {segment.badge && (
                            <div className="mb-2.5 inline-flex items-center gap-1.5 rounded-full bg-brass-500/15 border border-brass-500/30 px-2.5 py-0.5 text-[11px] font-semibold text-brass-600 dark:text-[#E5C17B]">
                              {formatLabelTranslit(segment.badge, betMode)}
                            </div>
                          )}

                          {/* Ashrei Visualize contextual badges */}
                          {isAshreiFocusPe && (
                            <div
                              className={`no-print grid transition-[grid-template-rows,opacity] duration-500 ease-in-out ${
                                isAshreiVisual
                                  ? 'grid-rows-[1fr] opacity-100'
                                  : 'grid-rows-[0fr] opacity-0'
                              }`}
                            >
                              <div className="overflow-hidden min-h-0">
                                <div className="mb-2.5 inline-flex items-center gap-1.5 rounded-full bg-brass-500 text-white dark:text-[#141311] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                                  Pause &amp; Focus Here · Repeat if missed
                                </div>
                              </div>
                            </div>
                          )}

                          {isAshreiNameVerse && (
                            <div
                              className={`no-print grid transition-[grid-template-rows,opacity] duration-500 ease-in-out ${
                                isAshreiVisual
                                  ? 'grid-rows-[1fr] opacity-100'
                                  : 'grid-rows-[0fr] opacity-0'
                              }`}
                            >
                              <div className="overflow-hidden min-h-0">
                                <div className="mb-2 inline-flex items-center rounded-full bg-brass-500/15 text-brass-600 dark:text-[#E2B869] px-2.5 py-0.5 text-[10px] font-semibold">
                                  Where the name “Ashrei” comes from
                                </div>
                              </div>
                            </div>
                          )}

                          {isAleinuVisual && segment.id === 'aleinu-1' && (
                            <AleinuPostureCue
                              kind="stand"
                              onOpenSource={() => setAleinuSourceModal('stand')}
                            />
                          )}
                          {isAleinuVisual && segment.id === 'aleinu-5' && (
                            <AleinuPostureCue
                              kind="bow"
                              onOpenSource={() => setAleinuSourceModal('bow')}
                            />
                          )}

                          {amidahBaruchCue && !splitBaruch && (
                            <AmidahBaruchAtahRibbon
                              cue={amidahBaruchCue}
                              showNikud={settings.showNikud}
                              hebrewFontClass={fontClass}
                              onOpenNameSource={() => setAmidahSourceModal('baruchAtah')}
                              onOpenBowSource={() => setAmidahSourceModal('bowing')}
                              onOpenSource={setAmidahSourceModal}
                            />
                          )}

                          <div className="flex items-start gap-3">
                            <div className="min-w-0 flex-1">
                    {amidahBaruchCue && splitBaruch ? (
                      <div className="space-y-3">
                        {renderPartContent(
                          splitBaruch.beforeWords,
                          splitBaruch.beforeTr,
                          splitBaruch.beforeEn,
                          'pre',
                          false,
                        )}
                        <AmidahBaruchAtahRibbon
                          cue={amidahBaruchCue}
                          showNikud={settings.showNikud}
                          hebrewFontClass={fontClass}
                          onOpenNameSource={() => setAmidahSourceModal('baruchAtah')}
                          onOpenBowSource={() => setAmidahSourceModal('bowing')}
                          onOpenSource={setAmidahSourceModal}
                        />
                        {renderPartContent(
                          splitBaruch.afterWords,
                          splitBaruch.afterTr,
                          splitBaruch.afterEn,
                          'post',
                          true,
                        )}
                      </div>
                    ) : settings.displayMode === 'sentence' ? (
                      /* === FULL SENTENCE INTERLINEAR MODE === */
                      <div className="space-y-2.5">
                        {settings.showHebrew && (
                          <p
                            className={`hebrew-text ${fontClass} ${heSize} text-right transition-colors duration-700 ease-in-out ${
                              isCosmic ? 'text-[#FAF6EE]' : 'text-ink-900 dark:text-[#F6F2EA]'
                            }`}
                            lang="he"
                          >
                            {segment.words.map((word, idx) => {
                              const isLeadWord =
                                isAshreiVisual &&
                                ashreiVerse !== undefined &&
                                ((ashreiVerse.verseNum === 1 && idx === 2) ||
                                  (ashreiVerse.verseNum > 1 && idx === 0));
                              const aleinuHighlight = isAleinuVisual
                                ? getAleinuWordHighlight(segment.id, idx, segment.words.length)
                                : null;
                              return (
                                <span key={`${segment.id}-w-${idx}`}>
                                  <button
                                    type="button"
                                    onClick={() => setSelectedWord(word)}
                                    className={`inline cursor-pointer appearance-none bg-transparent p-0 m-0 border-0 font-inherit focus:outline-none transition-colors duration-700 ease-in-out ${
                                      isLeadWord
                                        ? 'text-brass-600 dark:text-[#E2B869] font-semibold'
                                        : 'text-inherit'
                                    }`}
                                  >
                                    {renderAleinuHebrewWord(
                                      formatHebrew(word.he, settings.showNikud),
                                      aleinuHighlight,
                                    )}
                                  </button>
                                  {idx < segment.words.length - 1 ? ' ' : ''}
                                </span>
                              );
                            })}
                          </p>
                        )}

                        {settings.showTranslit && (
                          <p
                            className={`ltr-text font-translit ${trSize} font-normal tracking-[0.01em] transition-colors duration-700 ease-in-out ${
                              isCosmic ? 'text-[#E5C158]' : 'text-brass-600 dark:text-[#E2B869]'
                            }`}
                          >
                            {formatSegmentTranslit(segment.words, fullTranslit, betMode, segment.trAshk)}
                          </p>
                        )}

                        {settings.showEnglish && (
                          <p
                            className={`ltr-text ${enSize} transition-colors duration-700 ease-in-out ${
                              isCosmic ? 'text-[#D6D1E6]' : 'text-ink-700 dark:text-white/80'
                            }`}
                          >
                            {segment.en}
                            {segment.sourceRef && (
                              <span
                                className={`ml-2 text-xs whitespace-nowrap transition-colors duration-700 ease-in-out ${
                                  isCosmic ? 'text-[#8D88A3]' : 'text-ink-500 dark:text-white/45'
                                }`}
                              >
                                ({segment.sourceRef})
                              </span>
                            )}
                          </p>
                        )}
                      </div>
                    ) : (
                      /* === VOCAB (WORD-BY-WORD) INTERLINEAR MODE === */
                      <div className="space-y-3">
                        <div className="flex flex-wrap gap-x-2.5 gap-y-3.5" dir="rtl">
                          {segment.words.map((word, idx) => {
                            const isLeadWord =
                              isAshreiVisual &&
                              ashreiVerse !== undefined &&
                              ((ashreiVerse.verseNum === 1 && idx === 2) ||
                                (ashreiVerse.verseNum > 1 && idx === 0));
                            const aleinuHighlight = isAleinuVisual
                              ? getAleinuWordHighlight(segment.id, idx, segment.words.length)
                              : null;
                            return (
                              <button
                                type="button"
                                key={`${segment.id}-vw-${idx}`}
                                onClick={() => setSelectedWord(word)}
                                className={`cursor-pointer flex flex-col items-center text-center rounded-xl border px-3 py-2 min-w-[4.25rem] shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-colors duration-700 ease-in-out ${
                                  isCosmic
                                    ? 'border-[#2E3459]/70 bg-[#15182B]/75'
                                    : isLeadWord
                                      ? 'border-brass-500/55 bg-brass-500/10'
                                      : 'border-parchment-200/90 dark:border-white/10 bg-white/80 dark:bg-white/[0.04]'
                                }`}
                              >
                                {settings.showHebrew && (
                                  <span
                                    className={`hebrew-text ${fontClass} ${vocabHeSize} transition-colors duration-700 ease-in-out ${
                                      isCosmic
                                        ? 'text-[#FAF6EE]'
                                        : isLeadWord
                                          ? 'text-brass-600 dark:text-[#E2B869]'
                                          : 'text-ink-900 dark:text-[#F6F2EA]'
                                    }`}
                                    lang="he"
                                  >
                                    {renderAleinuHebrewWord(
                                      formatHebrew(word.he, settings.showNikud),
                                      aleinuHighlight,
                                    )}
                                  </span>
                                )}

                                {settings.showTranslit && (
                                  <span
                                    className={`ltr-text font-translit ${vocabTrSize} font-normal tracking-[0.01em] mt-0.5 transition-colors duration-700 ease-in-out ${
                                      isCosmic ? 'text-[#E5C158]' : 'text-brass-600 dark:text-[#E2B869]'
                                    }`}
                                    dir="ltr"
                                  >
                                    {formatWordTranslit(word.he, word.tr, betMode, word.trAshk)}
                                  </span>
                                )}

                                {settings.showEnglish && (
                                  <span
                                    className={`ltr-text ${vocabEnSize} mt-0.5 max-w-[10rem] transition-colors duration-700 ease-in-out ${
                                      isCosmic ? 'text-[#B8B3CC]' : 'text-ink-500 dark:text-white/65'
                                    }`}
                                    dir="ltr"
                                  >
                                    {word.en}
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {settings.showEnglish && (
                          <p
                            className={`ltr-text ${enSize} italic transition-colors duration-700 ease-in-out ${
                              isCosmic ? 'text-[#B8B3CC]' : 'text-ink-600 dark:text-white/65'
                            }`}
                          >
                            {segment.en}
                            {segment.sourceRef ? ` (${segment.sourceRef})` : ''}
                          </p>
                        )}
                      </div>
                    )}

                            {/* Smooth 1-line kavana hint for Ashrei Visualize Mode */}
                            {ashreiVerse && (
                              <div
                                aria-hidden={!showHintRow}
                                className={`no-print grid transition-[grid-template-rows,opacity] duration-500 ease-in-out ${
                                  showHintRow
                                    ? 'grid-rows-[1fr] opacity-100'
                                    : 'grid-rows-[0fr] opacity-0'
                                }`}
                              >
                                <div className="overflow-hidden min-h-0">
                                  <p
                                    className={`pt-2.5 text-xs sm:text-[13px] leading-relaxed ${
                                      isAshreiFocusPe
                                        ? 'font-semibold text-ink-900 dark:text-[#F1ECE2]'
                                        : 'text-ink-500 dark:text-white/55 italic'
                                    }`}
                                  >
                                    {ashreiVerse.kavana}{' '}
                                    <a
                                      href={ashreiVerse.sourceUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="not-italic font-normal text-[10px] sm:text-[11px] text-ink-400 dark:text-white/40 hover:text-brass-600 dark:hover:text-[#E2B869] underline decoration-parchment-300 dark:decoration-white/20 underline-offset-2 whitespace-nowrap"
                                    >
                                      ({ashreiVerse.sourceLabel})
                                    </a>
                                  </p>
                                </div>
                              </div>
                            )}
                            </div>

                            {/* Smooth acrostic letter badge on the right */}
                            {ashreiVerse && (
                              <div
                                aria-hidden={!isAshreiVisual}
                                className={`no-print shrink-0 flex flex-col items-center pt-1 transition-all duration-500 ease-in-out overflow-hidden ${
                                  isAshreiVisual
                                    ? 'w-10 opacity-100'
                                    : 'w-0 -ml-3 opacity-0 pointer-events-none'
                                }`}
                              >
                                <span
                                  aria-label={`Letter ${ashreiVerse.letterName}, verse ${ashreiVerse.verseNum}`}
                                  className={`hebrew-text ${fontClass} h-9 w-9 rounded-xl flex items-center justify-center text-xl font-bold ${
                                    isAshreiFocusPe
                                      ? 'bg-brass-500 text-white dark:text-[#141311] shadow-sm'
                                      : 'bg-parchment-100 dark:bg-white/10 text-brass-600 dark:text-[#E2B869]'
                                  }`}
                                >
                                  {ashreiVerse.letter}
                                </span>
                                <span className="text-[9px] text-ink-400 dark:text-white/40 mt-1">
                                  v.{ashreiVerse.verseNum}
                                </span>
                              </div>
                            )}
                          </div>
                          {isAleinuVisual && segment.id === 'aleinu-8' && (
                            <AleinuWitnessGraphic
                              showNikud={settings.showNikud}
                              hebrewFontClass={fontClass}
                              onOpenSource={() => setAleinuSourceModal('letters')}
                            />
                          )}
                          {isAleinuVisual && segment.id === 'alken-8' && (
                            <AleinuOneGraphic
                              onOpenZechariah={() => setAleinuSourceModal('zechariah')}
                            />
                          )}
                        </article>
                      </div>
                    );
                  })}
            </div>
          </section>
            );
          })}
      </div>

      {/* Footer Attribution (omitted in Focus Mode so scrolling ends cleanly at the Prev / Next pills) */}
      {!isAmidahFocus && (
        <SourcesFooter
          sections={[
            { label: 'Hebrew', entries: prayer.sources?.hebrew },
            { label: 'English (Sentence)', entries: prayer.sources?.englishSentence },
            { label: 'English (Word-by-Word)', entries: prayer.sources?.englishWordByWord },
            {
              label: 'Transliteration (Sentence)',
              entries: prayer.sources?.transliterationSentence,
            },
            {
              label: 'Transliteration (Word-by-Word)',
              entries: prayer.sources?.transliterationWordByWord,
            },
            ...(prayer.id === 'amidah'
              ? [
                  {
                    label: 'Kavana & Halakha (Kavana & Focus Modes)',
                    entries: AMIDAH_KAVANA_FOOTER_SOURCES,
                  },
                ]
              : []),
          ]}
          emptyMessage={prayer.sources ? 'Not yet sourced.' : 'See attribution note below.'}
          fallbackAttribution={!prayer.sources ? prayer.attribution : undefined}
          isCosmic={isCosmic}
        />
      )}

      {/* Word Info Popover */}
      {selectedWord && (
        <div
          className="no-print fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/35 backdrop-blur-[1px] p-4"
          onClick={() => setSelectedWord(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Word details"
            className="w-full max-w-sm rounded-2xl border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] p-5 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div
                className={`hebrew-text ${fontClass} text-3xl text-ink-900 dark:text-[#F6F2EA] leading-snug`}
                lang="he"
                dir="rtl"
              >
                {formatHebrew(selectedWord.he, settings.showNikud)}
              </div>
              <button
                type="button"
                onClick={() => setSelectedWord(null)}
                aria-label="Close word details"
                className="rounded-lg p-1 text-ink-400 hover:text-ink-700 dark:text-white/50 dark:hover:text-white hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-3 space-y-1.5 ltr-text">
              <p className="font-translit text-sm font-medium text-brass-600 dark:text-[#E2B869]">
                {formatWordTranslit(selectedWord.he, selectedWord.tr, betMode, selectedWord.trAshk)}
              </p>
              <p className="text-base font-semibold text-ink-900 dark:text-[#F1ECE2]">
                {selectedWord.en}
              </p>
            </div>
          </div>
        </div>
      )}
      <AshreiSourcesModal
        sourceKey={ashreiSourceModal}
        onClose={() => setAshreiSourceModal(null)}
      />

      <AleinuSourceModal
        sourceKey={aleinuSourceModal}
        onClose={() => setAleinuSourceModal(null)}
      />

      <AmidahSourceModal
        sourceKey={amidahSourceModal}
        onClose={() => setAmidahSourceModal(null)}
      />

      {prayer.id === 'amidah' && (
        <AmidahTimerModal
          open={amidahTimerModalOpen}
          onClose={() => setAmidahTimerModalOpen(false)}
          stats={amidahTimerStats}
          session={amidahTimerSession}
          autoEnabled={amidahTimerAuto}
          onToggleAutoEnabled={() => setAmidahTimerAuto((v) => !v)}
          season={settings.season}
          specialDay={settings.specialDay}
          betRafePronunciation={betMode}
          activeMode={effectiveAmidahMode}
          onStart={() => startAmidahTimer()}
          onPauseToggle={togglePauseAmidahTimer}
          onFinish={() => finishAmidahTimer(MIN_MANUAL_SAVE_SECONDS)}
          onDiscard={discardAmidahTimer}
          onDeleteEntry={(id) => {
            onDeleteAmidahTimeEntry?.(id);
            setAmidahTimerLastResult((prev) =>
              prev?.entryId === id ? null : prev,
            );
          }}
          onResetAll={() => {
            onResetAmidahTimerStats?.();
            setAmidahTimerLastResult(null);
          }}
        />
      )}
    </main>
  );
}
