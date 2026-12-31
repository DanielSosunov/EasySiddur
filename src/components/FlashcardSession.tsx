import {
  BarChart3,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  Gamepad2,
  RotateCcw,
  Share2,
  Shuffle,
  Sparkles,
  Undo2,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { PRAYER_OPTIONS } from '../data/metadata';
import { isPrayerAvailable } from '../data/prayers';
import type {
  Flashcard,
  FlashcardProgress,
  FlashcardProgressMap,
  ReviewRating,
} from '../types/flashcard';
import type { Prayer, PrayerId, ReaderSettings } from '../types/prayer';
import {
  buildFlashcardDeck,
  buildStudyQueue,
  formatIntervalPreview,
  getAvailableInsertionOptions,
  getDeckStats,
  getDefaultStudyFilter,
  getSectionStudyStats,
  getStudyFilterLabel,
  getWeekdaySections,
  INSERTION_FILTER_PREFIX,
  prayerHasSpecialInsertions,
  scheduleCard,
  shuffleFlashcards,
} from '../utils/flashcards';
import {
  formatHebrew,
  formatLabelTranslit,
  formatWordTranslit,
  stripNikud,
} from '../utils/hebrew';
import type { ShareMilestone } from './ShareStoryModal';

interface FlashcardSessionProps {
  prayer: Prayer;
  settings: ReaderSettings;
  progressMap: FlashcardProgressMap;
  initialSectionId?: string;
  streakDays?: number;
  onChangePrayer?: (prayer: PrayerId) => void;
  onChangeSection?: (sectionId: string) => void;
  onCardRated?: (card: Flashcard, scopeId: string, isExtraPractice: boolean) => void;
  onOpenAmidahGame?: () => void;
  onShareMilestone?: (milestone: ShareMilestone) => void;
  onUpdateProgress: (cardId: string, next: FlashcardProgress | undefined) => void;
  onResetDeck: (cardIds: string[], scopeId: string) => void;
  onBackToReader: () => void;
}

type StudyMode = 'he-en' | 'en-he';
type PracticeScope = 'all' | 'studied';
type PracticeRating = 'again' | 'got-it';

const FONT_CLASS: Record<ReaderSettings['hebrewFont'], string> = {
  frank: 'font-he-frank',
  noto: 'font-he-noto',
  heebo: 'font-he-heebo',
};

const RATINGS: {
  id: ReviewRating;
  label: string;
  keyHint: string;
  className: string;
}[] = [
  {
    id: 'again',
    label: 'Again',
    keyHint: '1',
    className:
      'border-rose-300/80 dark:border-rose-500/30 bg-rose-50/80 dark:bg-rose-500/10 text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-500/20',
  },
  {
    id: 'hard',
    label: 'Hard',
    keyHint: '2',
    className:
      'border-amber-300/80 dark:border-amber-500/30 bg-amber-50/80 dark:bg-amber-500/10 text-amber-800 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-500/20',
  },
  {
    id: 'good',
    label: 'Good',
    keyHint: '3',
    className:
      'border-emerald-300/80 dark:border-emerald-500/30 bg-emerald-50/80 dark:bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-500/20',
  },
  {
    id: 'easy',
    label: 'Easy',
    keyHint: '4',
    className:
      'border-sky-300/80 dark:border-sky-500/30 bg-sky-50/80 dark:bg-sky-500/10 text-sky-800 dark:text-sky-300 hover:bg-sky-100 dark:hover:bg-sky-500/20',
  },
];

export function FlashcardSession({
  prayer,
  settings,
  progressMap,
  initialSectionId,
  streakDays = 0,
  onChangePrayer,
  onChangeSection,
  onCardRated,
  onOpenAmidahGame,
  onShareMilestone,
  onUpdateProgress,
  onResetDeck,
  onBackToReader,
}: FlashcardSessionProps) {
  const hasSpecialInsertions = useMemo(() => prayerHasSpecialInsertions(prayer), [prayer]);
  const weekdaySections = useMemo(() => getWeekdaySections(prayer), [prayer]);
  const insertionOptions = useMemo(() => getAvailableInsertionOptions(prayer), [prayer]);
  const defaultFilter = getDefaultStudyFilter(prayer);

  const resolveSectionId = useCallback(
    (candidate?: string) => {
      if (!candidate) return defaultFilter;
      if (candidate === 'all') return 'all';
      if (candidate === 'weekday' && hasSpecialInsertions) return 'weekday';
      if (insertionOptions.some((opt) => opt.id === candidate)) return candidate;
      if (weekdaySections.some((sec) => sec.id === candidate)) return candidate;
      return defaultFilter;
    },
    [defaultFilter, hasSpecialInsertions, insertionOptions, weekdaySections],
  );

  const [selectedSectionId, setSelectedSectionId] = useState<string>(() =>
    resolveSectionId(initialSectionId),
  );
  const [studyMode, setStudyMode] = useState<StudyMode>('he-en');
  const [practiceScope, setPracticeScope] = useState<PracticeScope>('all');
  const [queue, setQueue] = useState<Flashcard[]>([]);
  const [practiceQueue, setPracticeQueue] = useState<Flashcard[]>([]);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [reviewedCount, setReviewedCount] = useState(0);
  const [practiceGotItCount, setPracticeGotItCount] = useState(0);
  const [practiceAttempts, setPracticeAttempts] = useState(0);
  const [confirmReset, setConfirmReset] = useState(false);
  const [showProgressModal, setShowProgressModal] = useState(false);
  const [progressFilter, setProgressFilter] = useState<
    'all' | 'due' | 'learning' | 'mastered' | 'new'
  >('all');
  const [history, setHistory] = useState<
    {
      queue: Flashcard[];
      cardId: string;
      prevProgress: FlashcardProgress | undefined;
      reviewedCount: number;
    }[]
  >([]);
  const [practiceHistory, setPracticeHistory] = useState<
    {
      queue: Flashcard[];
      gotItCount: number;
      attempts: number;
    }[]
  >([]);

  useEffect(() => {
    setSelectedSectionId(resolveSectionId(initialSectionId));
  }, [initialSectionId, resolveSectionId]);

  const fullDeck = useMemo(
    () => buildFlashcardDeck(prayer, selectedSectionId),
    [prayer, selectedSectionId],
  );

  const studiedDeck = useMemo(
    () => fullDeck.filter((card) => (progressMap[card.id]?.repetitions ?? 0) >= 1),
    [fullDeck, progressMap],
  );

  const effectivePracticeScope: PracticeScope =
    practiceScope === 'studied' && studiedDeck.length > 0 ? 'studied' : 'all';

  const practiceDeck = effectivePracticeScope === 'studied' ? studiedDeck : fullDeck;
  const isPracticeMode = studyMode === 'en-he';

  const stats = useMemo(
    () => getDeckStats(fullDeck, progressMap),
    [fullDeck, progressMap],
  );

  const sectionStats = useMemo(
    () => getSectionStudyStats(fullDeck, progressMap),
    [fullDeck, progressMap],
  );

  const activeSection = useMemo(
    () => weekdaySections.find((sec) => sec.id === selectedSectionId),
    [weekdaySections, selectedSectionId],
  );

  // Initialize or rebuild main SRS queue when prayer or section/insertion filter changes
  useEffect(() => {
    const initialQueue = buildStudyQueue(fullDeck, progressMap);
    setQueue(initialQueue);
    setIsFlipped(false);
    setReviewedCount(0);
    setConfirmReset(false);
    setHistory([]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prayer.id, prayer.nusach, selectedSectionId]);

  // Initialize or rebuild extra practice queue without touching SRS progress
  useEffect(() => {
    const nextDeck = effectivePracticeScope === 'studied' ? studiedDeck : fullDeck;
    setPracticeQueue(shuffleFlashcards(nextDeck));
    setPracticeGotItCount(0);
    setPracticeAttempts(0);
    setPracticeHistory([]);
    setIsFlipped(false);
    setShowHint(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prayer.id, prayer.nusach, selectedSectionId, effectivePracticeScope]);

  const currentCard = queue[0] ?? null;
  const currentPracticeCard = practiceQueue[0] ?? null;
  const activeCard = isPracticeMode ? currentPracticeCard : currentCard;
  const currentProgress = currentCard ? progressMap[currentCard.id] : undefined;

  const handleRate = useCallback(
    (rating: ReviewRating) => {
      if (!currentCard) return;
      setHistory((h) => [
        ...h,
        {
          queue,
          cardId: currentCard.id,
          prevProgress: currentProgress,
          reviewedCount,
        },
      ]);

      const nextProgress = scheduleCard(currentCard.id, currentProgress, rating);
      onUpdateProgress(currentCard.id, nextProgress);
      onCardRated?.(currentCard, selectedSectionId, false);

      setQueue((prev) => {
        const [, ...rest] = prev;
        if (rating === 'again') {
          // Re-insert a few cards later (or at the end) so the user sees it again this session
          const insertAt = Math.min(3, rest.length);
          const updated = [...rest];
          updated.splice(insertAt, 0, currentCard);
          return updated;
        }
        return rest;
      });

      setReviewedCount((c) => c + 1);
      setIsFlipped(false);
    },
    [
      currentCard,
      currentProgress,
      onCardRated,
      onUpdateProgress,
      queue,
      reviewedCount,
      selectedSectionId,
    ],
  );

  const handlePracticeRate = useCallback(
    (rating: PracticeRating) => {
      if (!currentPracticeCard) return;
      setPracticeHistory((h) => [
        ...h,
        {
          queue: practiceQueue,
          gotItCount: practiceGotItCount,
          attempts: practiceAttempts,
        },
      ]);

      onCardRated?.(currentPracticeCard, selectedSectionId, true);

      setPracticeQueue((prev) => {
        const [, ...rest] = prev;
        if (rating === 'again') {
          const insertAt = Math.min(3, rest.length);
          const updated = [...rest];
          updated.splice(insertAt, 0, currentPracticeCard);
          return updated;
        }
        return rest;
      });

      if (rating === 'got-it') {
        setPracticeGotItCount((c) => c + 1);
      }
      setPracticeAttempts((a) => a + 1);
      setIsFlipped(false);
      setShowHint(false);
    },
    [
      currentPracticeCard,
      onCardRated,
      practiceAttempts,
      practiceGotItCount,
      practiceQueue,
    ],
  );

  const handleUndo = useCallback(() => {
    if (isPracticeMode) {
      if (practiceHistory.length === 0) return;
      const last = practiceHistory[practiceHistory.length - 1];
      setPracticeHistory((prev) => prev.slice(0, -1));
      setPracticeQueue(last.queue);
      setPracticeGotItCount(last.gotItCount);
      setPracticeAttempts(last.attempts);
      setIsFlipped(true);
      setShowHint(false);
      return;
    }

    if (history.length === 0) return;
    const last = history[history.length - 1];
    setHistory((prev) => prev.slice(0, -1));
    onUpdateProgress(last.cardId, last.prevProgress);
    setQueue(last.queue);
    setReviewedCount(last.reviewedCount);
    setIsFlipped(true);
  }, [history, isPracticeMode, onUpdateProgress, practiceHistory]);

  const handleChangeStudyMode = (nextMode: StudyMode) => {
    if (nextMode === studyMode) return;
    setStudyMode(nextMode);
    setIsFlipped(false);
    setShowHint(false);
    setConfirmReset(false);
  };

  const handleRestartPractice = () => {
    setPracticeQueue(shuffleFlashcards(practiceDeck));
    setPracticeGotItCount(0);
    setPracticeAttempts(0);
    setPracticeHistory([]);
    setIsFlipped(false);
    setShowHint(false);
  };

  const handleShufflePractice = () => {
    if (practiceQueue.length === 0) {
      handleRestartPractice();
      return;
    }
    setPracticeQueue((prev) => shuffleFlashcards(prev));
    setIsFlipped(false);
    setShowHint(false);
  };

  const handleStudyAll = () => {
    setQueue([...fullDeck]);
    setIsFlipped(false);
    setReviewedCount(0);
    setHistory([]);
  };

  const handleResetCurrentDeck = () => {
    const ids = fullDeck.map((c) => c.id);
    onResetDeck(ids, selectedSectionId);
    setQueue([...fullDeck]);
    setIsFlipped(false);
    setReviewedCount(0);
    setConfirmReset(false);
    setHistory([]);
  };

  // Keyboard shortcuts: Space/Enter to flip, 1-4 (or 1-2 in practice) to rate, Z to undo
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }

      if (showProgressModal) {
        if (e.key === 'Escape') {
          e.preventDefault();
          setShowProgressModal(false);
        }
        return;
      }

      if ((e.key === 'z' || e.key === 'Z') && !e.shiftKey) {
        e.preventDefault();
        handleUndo();
        return;
      }

      if (!activeCard) return;

      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        if (!isFlipped) {
          setIsFlipped(true);
        }
        return;
      }

      if (isFlipped) {
        if (isPracticeMode) {
          if (e.key === '1') handlePracticeRate('again');
          else if (e.key === '2') handlePracticeRate('got-it');
        } else {
          if (e.key === '1') handleRate('again');
          else if (e.key === '2') handleRate('hard');
          else if (e.key === '3') handleRate('good');
          else if (e.key === '4') handleRate('easy');
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    activeCard,
    handlePracticeRate,
    handleRate,
    handleUndo,
    isFlipped,
    isPracticeMode,
    showProgressModal,
  ]);

  const totalInSession = reviewedCount + queue.length;
  const progressPct = isPracticeMode
    ? practiceDeck.length > 0
      ? Math.round((practiceGotItCount / practiceDeck.length) * 100)
      : 100
    : totalInSession > 0
      ? Math.round((reviewedCount / totalInSession) * 100)
      : 100;
  const masteryPct =
    stats.total > 0 ? Math.round((stats.masteredCount / stats.total) * 100) : 0;
  const canUndo = isPracticeMode ? practiceHistory.length > 0 : history.length > 0;

  const now = Date.now();
  const formatNextReview = (dueDate: number) => {
    const diffMs = dueDate - now;
    if (diffMs <= 0) return 'Due now';
    const diffHours = Math.round(diffMs / (60 * 60 * 1000));
    if (diffHours < 24) return `In ${Math.max(1, diffHours)}h`;
    const diffDays = Math.round(diffMs / (24 * 60 * 60 * 1000));
    if (diffDays < 30) return `In ${diffDays}d`;
    const diffMonths = Math.round(diffDays / 30);
    return `In ${diffMonths}mo`;
  };

  const getCardStatus = (p: FlashcardProgress | undefined) => {
    if (!p) return 'new' as const;
    if (p.dueDate <= now) return 'due' as const;
    if (p.interval >= 7) return 'mastered' as const;
    return 'learning' as const;
  };

  const filteredDeck = useMemo(() => {
    if (progressFilter === 'all') return fullDeck;
    return fullDeck.filter((card) => getCardStatus(progressMap[card.id]) === progressFilter);
  }, [fullDeck, progressMap, progressFilter]);

  const hebrewText = activeCard
    ? settings.showNikud
      ? activeCard.he
      : stripNikud(activeCard.he)
    : '';

  const betMode = settings.betRafePronunciation ?? 'v';
  const translitText = activeCard
    ? formatWordTranslit(activeCard.he, activeCard.tr, betMode, activeCard.trAshk)
    : '';

  const triggerShare = () => {
    if (!onShareMilestone) return;
    const isInsertion = selectedSectionId.startsWith(INSERTION_FILTER_PREFIX);
    const insertionLabel = isInsertion
      ? formatLabelTranslit(getStudyFilterLabel(prayer, selectedSectionId) ?? '', betMode) || null
      : null;
    const cleanSectionTitle = activeSection
      ? formatLabelTranslit(
          activeSection.titleEn.replace(/^\d+\.\s*/, '').replace(/\s*\([^)]*\)$/, '').trim(),
          betMode,
        )
      : insertionLabel;
    const englishHeadline = cleanSectionTitle
      ? `Studied ${cleanSectionTitle} (${prayer.id === 'amidah' ? 'Amidah' : prayer.titleEn})`
      : `Studied ${prayer.titleEn}`;
    const hebrewTitle = formatHebrew(
      activeSection ? activeSection.titleHe : prayer.titleHe,
      settings.showNikud,
    );
    const hebrewSubtitle =
      activeSection || insertionLabel
        ? formatHebrew(prayer.id === 'amidah' ? 'עֲמִידָה' : prayer.titleHe, settings.showNikud)
        : undefined;
    const studiedCount = sectionStats.studiedCount;
    const pct =
      sectionStats.total > 0 ? Math.round((studiedCount / sectionStats.total) * 100) : 0;

    onShareMilestone({
      badgeLabel:
        sectionStats.status === 'mastered' ? 'SECTION MASTERED' : 'DAILY STUDY MILESTONE',
      englishHeadline,
      hebrewTitle,
      hebrewSubtitle,
      progressText: `${studiedCount} / ${sectionStats.total} words studied${
        sectionStats.masteredCount > 0 ? ` · ${sectionStats.masteredCount} mastered` : ''
      }`,
      progressPercent: pct,
      streakDays,
    });
  };

  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-3 sm:py-5 pb-8 flex-1 min-h-0 overflow-y-auto flex flex-col">
      {/* Header & Section Filter */}
      <div className="shrink-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 mb-3">
        <div className="min-w-0">
          <h1 className="text-lg font-semibold text-ink-900 dark:text-[#F1ECE2] truncate">
            Study: {prayer.titleEn}
          </h1>
          <p className="text-xs text-ink-500 dark:text-white/60">
            {isPracticeMode ? (
              <>
                Extra practice · {practiceDeck.length}{' '}
                {practiceDeck.length === 1 ? 'word' : 'words'} · doesn&apos;t change main
                progress
              </>
            ) : (
              <>
                {stats.total} unique words · {stats.newCount} new · {stats.dueCount} due ·{' '}
                {stats.masteredCount} mastered
              </>
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {onChangePrayer && (
            <select
              value={prayer.id}
              onChange={(e) => onChangePrayer(e.target.value as PrayerId)}
              aria-label="Select prayer to study"
              className="max-w-full rounded-lg border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] px-2.5 py-1.5 text-xs font-medium text-ink-800 dark:text-[#F1ECE2] focus:outline-none focus:ring-2 focus:ring-brass-500/40"
            >
              {PRAYER_OPTIONS.filter(
                (p) => p.available && isPrayerAvailable(settings.nusach, p.id),
              ).map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          )}

          {(prayer.sections.length > 1 || insertionOptions.length > 0) && (
            <select
              value={selectedSectionId}
              onChange={(e) => {
                const nextId = e.target.value;
                setSelectedSectionId(nextId);
                onChangeSection?.(nextId);
              }}
              aria-label="Filter by section or insertion"
              className="max-w-full rounded-lg border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] px-2.5 py-1.5 text-xs font-medium text-ink-800 dark:text-[#F1ECE2] focus:outline-none focus:ring-2 focus:ring-brass-500/40"
            >
              {hasSpecialInsertions ? (
                <>
                  <option value="weekday">
                    Regular Weekday ({weekdaySections.length} sections)
                  </option>
                  <option value="all">All (Weekday + Insertions)</option>
                  <optgroup label="Weekday Sections">
                    {weekdaySections.map((sec) => (
                      <option key={sec.id} value={sec.id}>
                        {formatLabelTranslit(sec.shortLabel ?? sec.titleEn, betMode)}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Insertions">
                    {insertionOptions.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {formatLabelTranslit(opt.label, betMode)}
                      </option>
                    ))}
                  </optgroup>
                </>
              ) : (
                <>
                  <option value="all">All Sections ({prayer.sections.length})</option>
                  {prayer.sections.map((sec) => (
                    <option key={sec.id} value={sec.id}>
                      {formatLabelTranslit(sec.shortLabel ?? sec.titleEn, betMode)}
                    </option>
                  ))}
                </>
              )}
            </select>
          )}

          {prayer.id === 'amidah' && onOpenAmidahGame && (
            <button
              type="button"
              onClick={onOpenAmidahGame}
              title="View Amidah Memorize Map"
              className="inline-flex items-center gap-1 rounded-lg border border-parchment-200 dark:border-white/15 px-2.5 py-1.5 text-xs font-medium text-ink-600 dark:text-white/70 hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
            >
              <Gamepad2 className="h-3.5 w-3.5" />
              <span>Map</span>
            </button>
          )}

          {onShareMilestone && (
            <button
              type="button"
              onClick={triggerShare}
              title="Share study milestone to Instagram Stories"
              className="inline-flex items-center gap-1 rounded-lg border border-parchment-200 dark:border-white/15 px-2.5 py-1.5 text-xs font-medium text-ink-600 dark:text-white/70 hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
            >
              <Share2 className="h-3.5 w-3.5" />
              <span>Share</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowProgressModal(true)}
            title="View per-word study progress"
            className="inline-flex items-center gap-1 rounded-lg border border-parchment-200 dark:border-white/15 px-2.5 py-1.5 text-xs font-medium text-ink-600 dark:text-white/70 hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
          >
            <BarChart3 className="h-3.5 w-3.5" />
            Progress
          </button>

          <button
            type="button"
            onClick={handleUndo}
            disabled={!canUndo}
            title="Undo last rating (Z)"
            className="inline-flex items-center gap-1 rounded-lg border border-parchment-200 dark:border-white/15 px-2.5 py-1.5 text-xs font-medium text-ink-600 dark:text-white/70 hover:bg-parchment-100 dark:hover:bg-white/10 disabled:opacity-40 disabled:pointer-events-none transition-colors"
          >
            <Undo2 className="h-3.5 w-3.5" />
            Undo
          </button>

          {isPracticeMode ? (
            <button
              type="button"
              onClick={handleRestartPractice}
              title="Restart this practice round"
              className="inline-flex items-center gap-1 rounded-lg border border-parchment-200 dark:border-white/15 px-2.5 py-1.5 text-xs font-medium text-ink-600 dark:text-white/70 hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Restart
            </button>
          ) : !confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              title="Reset progress for this deck"
              className="inline-flex items-center gap-1 rounded-lg border border-parchment-200 dark:border-white/15 px-2.5 py-1.5 text-xs font-medium text-ink-600 dark:text-white/70 hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          ) : (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleResetCurrentDeck}
                className="rounded-lg bg-rose-600 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-rose-700 transition-colors"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg px-2 py-1.5 text-xs text-ink-500 dark:text-white/60 hover:bg-parchment-100 dark:hover:bg-white/10"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Study Direction Switcher & Practice Controls */}
      <div className="shrink-0 flex flex-wrap items-center justify-between gap-2 mb-3">
        <div
          role="group"
          aria-label="Study direction"
          className="inline-flex items-center gap-0.5 rounded-xl border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] p-0.5 shadow-sm"
        >
          <button
            type="button"
            onClick={() => handleChangeStudyMode('he-en')}
            className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
              !isPracticeMode
                ? 'bg-ink-900 text-parchment-50 dark:bg-brass-500 dark:text-[#1C1A17]'
                : 'text-ink-600 dark:text-white/70 hover:bg-parchment-100 dark:hover:bg-white/10'
            }`}
          >
            Hebrew → English
          </button>
          <button
            type="button"
            onClick={() => handleChangeStudyMode('en-he')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
              isPracticeMode
                ? 'bg-ink-900 text-parchment-50 dark:bg-brass-500 dark:text-[#1C1A17]'
                : 'text-ink-600 dark:text-white/70 hover:bg-parchment-100 dark:hover:bg-white/10'
            }`}
          >
            <span>English → Hebrew</span>
            <span
              className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold leading-none ${
                isPracticeMode
                  ? 'bg-white/20 text-parchment-50 dark:bg-[#1C1A17]/15 dark:text-[#1C1A17]'
                  : 'bg-brass-500/15 text-brass-600 dark:text-[#E2B869]'
              }`}
            >
              Extra
            </span>
          </button>
        </div>

        {isPracticeMode && (
          <div className="flex flex-wrap items-center gap-1.5">
            {studiedDeck.length > 0 && studiedDeck.length < fullDeck.length && (
              <div
                role="group"
                aria-label="Practice word filter"
                className="inline-flex items-center gap-0.5 rounded-lg border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] p-0.5"
              >
                <button
                  type="button"
                  onClick={() => setPracticeScope('all')}
                  className={`rounded-md px-2 py-1 text-[11px] font-medium transition-colors ${
                    effectivePracticeScope === 'all'
                      ? 'bg-parchment-200/80 dark:bg-white/15 text-ink-900 dark:text-[#F1ECE2]'
                      : 'text-ink-600 dark:text-white/65 hover:bg-parchment-100 dark:hover:bg-white/10'
                  }`}
                >
                  All ({fullDeck.length})
                </button>
                <button
                  type="button"
                  onClick={() => setPracticeScope('studied')}
                  className={`rounded-md px-2 py-1 text-[11px] font-medium transition-colors ${
                    effectivePracticeScope === 'studied'
                      ? 'bg-parchment-200/80 dark:bg-white/15 text-ink-900 dark:text-[#F1ECE2]'
                      : 'text-ink-600 dark:text-white/65 hover:bg-parchment-100 dark:hover:bg-white/10'
                  }`}
                >
                  Studied ({studiedDeck.length})
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={handleShufflePractice}
              title="Shuffle remaining practice cards"
              className="inline-flex items-center gap-1 rounded-lg border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] px-2.5 py-1.5 text-xs font-medium text-ink-600 dark:text-white/70 hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
            >
              <Shuffle className="h-3.5 w-3.5" />
              <span>Shuffle</span>
            </button>
          </div>
        )}
      </div>

      {/* Session Progress Bar */}
      <div className="shrink-0 mb-3">
        <div className="flex items-center justify-between text-[11px] text-ink-500 dark:text-white/55 mb-1.5">
          <span>{isPracticeMode ? 'Practice Round' : 'Session Progress'}</span>
          <span>
            {isPracticeMode
              ? `${practiceGotItCount} / ${practiceDeck.length} (${practiceQueue.length} left)`
              : `${reviewedCount} / ${totalInSession} (${queue.length} left)`}
          </span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-parchment-200 dark:bg-white/10 overflow-hidden">
          <div
            className="h-full rounded-full bg-brass-500 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Active Flashcard or Completion State */}
      {activeCard ? (
        <div className="flex-1 flex flex-col justify-between gap-3">
          {/* Card Surface */}
          <div
            onClick={() => !isFlipped && setIsFlipped(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if ((e.key === 'Enter' || e.key === ' ') && !isFlipped) {
                e.preventDefault();
                setIsFlipped(true);
              }
            }}
            aria-label={isFlipped ? 'Flashcard answer' : 'Tap to reveal answer'}
            className={`relative flex-1 min-h-[14rem] sm:min-h-[18rem] rounded-2xl border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] shadow-sm px-5 py-8 sm:px-8 sm:py-10 flex flex-col items-center justify-center text-center overflow-hidden transition-all ${
              !isFlipped
                ? 'cursor-pointer hover:border-brass-500/50 hover:shadow-md'
                : ''
            }`}
          >
            {/* Top-left section badge */}
            <span className="absolute top-4 left-4 rounded-full bg-parchment-100 dark:bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-ink-600 dark:text-white/70">
              {formatLabelTranslit(activeCard.sectionTitleEn, betMode)}
            </span>

            {/* Top-right hint toggle */}
            {!isFlipped && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowHint((h) => !h);
                }}
                className="absolute top-4 right-4 inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] text-ink-500 dark:text-white/60 hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
              >
                {showHint ? (
                  <>
                    <EyeOff className="h-3.5 w-3.5" />
                    Hide hint
                  </>
                ) : (
                  <>
                    <Eye className="h-3.5 w-3.5" />
                    Translit hint
                  </>
                )}
              </button>
            )}

            {/* Prompt Side */}
            {isPracticeMode ? (
              <div className="max-w-md space-y-2 select-none">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brass-600 dark:text-[#E2B869]">
                  Translate to Hebrew
                </p>
                <div className="text-2xl sm:text-3xl font-semibold leading-snug text-ink-900 dark:text-[#F1ECE2] break-words">
                  {activeCard.en}
                </div>
              </div>
            ) : (
              <div
                dir="rtl"
                style={{ fontSize: 'clamp(1.75rem, 6vw, 3.25rem)' }}
                className={`${FONT_CLASS[settings.hebrewFont]} max-w-full break-words leading-snug text-ink-900 dark:text-[#F1ECE2] select-none`}
              >
                {hebrewText}
              </div>
            )}

            {/* Optional Hint on Front */}
            {!isFlipped && showHint && (
              <p className="mt-3 text-sm italic text-ink-500 dark:text-white/60">
                {isPracticeMode ? `Hint: ${translitText}` : translitText}
              </p>
            )}

            {/* Back Content */}
            {isFlipped ? (
              <div className="mt-4 pt-4 border-t border-parchment-200 dark:border-white/10 w-full max-w-md space-y-1.5 animate-fadeIn">
                {isPracticeMode ? (
                  <>
                    <div
                      dir="rtl"
                      style={{ fontSize: 'clamp(1.75rem, 6vw, 3.25rem)' }}
                      className={`${FONT_CLASS[settings.hebrewFont]} max-w-full break-words leading-snug text-ink-900 dark:text-[#F1ECE2]`}
                    >
                      {hebrewText}
                    </div>
                    <p className="text-sm sm:text-base font-medium text-brass-600 dark:text-brass-400">
                      {translitText}
                    </p>
                    <p className="text-[11px] text-ink-400 dark:text-white/40 pt-1">
                      Extra practice · main progress unchanged
                    </p>
                  </>
                ) : (
                  <>
                    <p className="text-sm sm:text-base font-medium text-brass-600 dark:text-brass-400">
                      {translitText}
                    </p>
                    <p className="text-lg sm:text-xl font-semibold text-ink-900 dark:text-[#F1ECE2]">
                      {activeCard.en}
                    </p>
                    {currentProgress && (
                      <p className="text-[11px] text-ink-400 dark:text-white/40 pt-1">
                        {currentProgress.repetitions} reps · {currentProgress.interval}d interval ·{' '}
                        {currentProgress.easeFactor.toFixed(2)}× ease
                      </p>
                    )}
                  </>
                )}
              </div>
            ) : (
              <p className="mt-5 text-xs text-ink-400 dark:text-white/40">
                Tap card or press <kbd className="px-1.5 py-0.5 rounded bg-parchment-100 dark:bg-white/10 font-mono text-[10px]">Space</kbd> to reveal
              </p>
            )}
          </div>

          {/* Bottom Controls */}
          <div className="shrink-0">
          {!isFlipped ? (
            <button
              type="button"
              onClick={() => setIsFlipped(true)}
              className="w-full rounded-xl bg-ink-900 dark:bg-brass-500 py-3.5 text-sm font-semibold text-parchment-50 hover:opacity-95 transition-opacity shadow-sm"
            >
              Show Answer
            </button>
          ) : isPracticeMode ? (
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => handlePracticeRate('again')}
                className="flex flex-col items-center justify-center rounded-xl border border-rose-300/80 dark:border-rose-500/30 bg-rose-50/80 dark:bg-rose-500/10 text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-500/20 py-2.5 px-3 transition-colors"
              >
                <span className="text-[11px] opacity-75 mb-0.5">See again soon</span>
                <span className="text-xs sm:text-sm font-semibold">Try Again</span>
                <span className="hidden sm:inline-block mt-0.5 text-[10px] opacity-50 font-mono">
                  [1]
                </span>
              </button>
              <button
                type="button"
                onClick={() => handlePracticeRate('got-it')}
                className="flex flex-col items-center justify-center rounded-xl border border-emerald-300/80 dark:border-emerald-500/30 bg-emerald-50/80 dark:bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-500/20 py-2.5 px-3 transition-colors"
              >
                <span className="text-[11px] opacity-75 mb-0.5">Done this round</span>
                <span className="text-xs sm:text-sm font-semibold">Got It</span>
                <span className="hidden sm:inline-block mt-0.5 text-[10px] opacity-50 font-mono">
                  [2]
                </span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-4 gap-2 sm:gap-3">
              {RATINGS.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => handleRate(r.id)}
                  className={`flex flex-col items-center justify-center rounded-xl border py-2.5 px-2 transition-colors ${r.className}`}
                >
                  <span className="text-[11px] opacity-75 mb-0.5">
                    {formatIntervalPreview(currentProgress, r.id)}
                  </span>
                  <span className="text-xs sm:text-sm font-semibold">{r.label}</span>
                  <span className="hidden sm:inline-block mt-0.5 text-[10px] opacity-50 font-mono">
                    [{r.keyHint}]
                  </span>
                </button>
              ))}
            </div>
          )}
          </div>
        </div>
      ) : isPracticeMode ? (
        /* Practice Round Complete */
        <div className="flex-1 flex flex-col items-center justify-center text-center rounded-2xl border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] p-8">
          <div className="h-12 w-12 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 flex items-center justify-center mb-4">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h2 className="text-lg font-semibold text-ink-900 dark:text-[#F1ECE2]">
            {practiceDeck.length === 0 ? 'No words available' : 'Practice round complete!'}
          </h2>
          <p className="mt-1.5 text-sm text-ink-500 dark:text-white/60 max-w-sm">
            {practiceDeck.length === 0 ? (
              'Try selecting a different section or filter above.'
            ) : (
              <>
                You recalled all {practiceDeck.length}{' '}
                {practiceDeck.length === 1 ? 'word' : 'words'} from English to Hebrew
                {practiceAttempts > practiceDeck.length
                  ? ` in ${practiceAttempts} attempts`
                  : ''}{' '}
                for{' '}
                <span className="font-medium text-ink-800 dark:text-white/85">
                  {formatLabelTranslit(getStudyFilterLabel(prayer, selectedSectionId) ?? prayer.titleEn, betMode)}
                </span>
                . Your main spaced-repetition progress wasn&apos;t changed.
              </>
            )}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {practiceDeck.length > 0 && (
              <button
                type="button"
                onClick={handleRestartPractice}
                className="inline-flex items-center gap-1.5 rounded-xl bg-ink-900 dark:bg-brass-500 px-4 py-2.5 text-sm font-semibold text-parchment-50 hover:opacity-95 transition-opacity"
              >
                <Shuffle className="h-4 w-4" />
                <span>Practice Again</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => handleChangeStudyMode('he-en')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-parchment-200 dark:border-white/15 px-4 py-2.5 text-sm font-medium text-ink-800 dark:text-[#F1ECE2] hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
            >
              <Sparkles className="h-4 w-4 text-brass-500" />
              <span>Switch to Hebrew → English</span>
            </button>
            {prayer.id === 'amidah' && onOpenAmidahGame && (
              <button
                type="button"
                onClick={onOpenAmidahGame}
                className="inline-flex items-center gap-1.5 rounded-xl border border-parchment-200 dark:border-white/15 px-4 py-2.5 text-sm font-medium text-ink-800 dark:text-[#F1ECE2] hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
              >
                <Gamepad2 className="h-4 w-4 text-brass-500" />
                <span>Amidah Map</span>
              </button>
            )}
            <button
              type="button"
              onClick={onBackToReader}
              className="inline-flex items-center gap-1.5 rounded-xl border border-parchment-200 dark:border-white/15 px-4 py-2.5 text-sm font-medium text-ink-800 dark:text-[#F1ECE2] hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
            >
              <BookOpen className="h-4 w-4" />
              Back to Prayer
            </button>
          </div>
        </div>
      ) : (
        /* Session Complete */
        <div className="flex-1 flex flex-col items-center justify-center text-center rounded-2xl border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] p-8">
          <div className="h-12 w-12 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 flex items-center justify-center mb-4">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h2 className="text-lg font-semibold text-ink-900 dark:text-[#F1ECE2]">
            All caught up!
          </h2>
          <p className="mt-1.5 text-sm text-ink-500 dark:text-white/60 max-w-sm">
            You&apos;ve reviewed all due words for{' '}
            <span className="font-medium text-ink-800 dark:text-white/85">
              {formatLabelTranslit(getStudyFilterLabel(prayer, selectedSectionId) ?? prayer.titleEn, betMode)}
            </span>
            . Come back later for spaced repetition, or review the full deck now.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {onShareMilestone && (
              <button
                type="button"
                onClick={triggerShare}
                className="inline-flex items-center gap-1.5 rounded-xl bg-ink-900 dark:bg-brass-500 px-4 py-2.5 text-sm font-semibold text-parchment-50 hover:opacity-95 transition-opacity"
              >
                <Share2 className="h-4 w-4" />
                <span>Share Story Card</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleStudyAll}
              className="inline-flex items-center gap-1.5 rounded-xl border border-parchment-200 dark:border-white/15 px-4 py-2.5 text-sm font-medium text-ink-800 dark:text-[#F1ECE2] hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
            >
              <Sparkles className="h-4 w-4 text-brass-500" />
              Study Ahead (All {fullDeck.length})
            </button>
            {fullDeck.length > 0 && (
              <button
                type="button"
                onClick={() => handleChangeStudyMode('en-he')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-parchment-200 dark:border-white/15 px-4 py-2.5 text-sm font-medium text-ink-800 dark:text-[#F1ECE2] hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
              >
                <Shuffle className="h-4 w-4 text-brass-500" />
                <span>Practice English → Hebrew</span>
              </button>
            )}
            {prayer.id === 'amidah' && onOpenAmidahGame && (
              <button
                type="button"
                onClick={onOpenAmidahGame}
                className="inline-flex items-center gap-1.5 rounded-xl border border-parchment-200 dark:border-white/15 px-4 py-2.5 text-sm font-medium text-ink-800 dark:text-[#F1ECE2] hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
              >
                <Gamepad2 className="h-4 w-4 text-brass-500" />
                <span>Amidah Map</span>
              </button>
            )}
            <button
              type="button"
              onClick={onBackToReader}
              className="inline-flex items-center gap-1.5 rounded-xl border border-parchment-200 dark:border-white/15 px-4 py-2.5 text-sm font-medium text-ink-800 dark:text-[#F1ECE2] hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
            >
              <BookOpen className="h-4 w-4" />
              Back to Prayer
            </button>
          </div>
        </div>
      )}

      {/* Per-Word Progress Modal */}
      {showProgressModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[1px] p-4"
          onClick={() => setShowProgressModal(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Deck word progress"
            className="w-full max-w-2xl max-h-[75dvh] flex flex-col rounded-2xl border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="shrink-0 flex items-center justify-between px-5 py-4 border-b border-parchment-200 dark:border-white/10">
              <div>
                <h2 className="text-base font-semibold text-ink-900 dark:text-[#F1ECE2]">
                  Word Progress — {prayer.titleEn}
                </h2>
                <p className="text-xs text-ink-500 dark:text-white/55 mt-0.5">
                  {masteryPct}% mastered ({stats.masteredCount}/{stats.total} words)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowProgressModal(false)}
                aria-label="Close progress"
                className="rounded-lg p-1.5 text-ink-400 hover:text-ink-700 dark:text-white/50 dark:hover:text-white hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body: Mastery Bar + Filter Pills + Word List */}
            <div className="flex-1 min-h-0 overflow-y-auto">
              <div className="px-5 py-3 border-b border-parchment-200/70 dark:border-white/10 space-y-3 bg-parchment-50/50 dark:bg-white/[0.02]">
              <div className="h-1.5 w-full rounded-full bg-parchment-200 dark:bg-white/10 overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                  style={{ width: `${masteryPct}%` }}
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: 'all', label: `All (${fullDeck.length})` },
                    { id: 'due', label: `Due (${stats.dueCount})` },
                    {
                      id: 'learning',
                      label: `Learning (${Math.max(
                        0,
                        stats.total - stats.newCount - stats.dueCount - stats.masteredCount,
                      )})`,
                    },
                    { id: 'mastered', label: `Mastered (${stats.masteredCount})` },
                    { id: 'new', label: `New (${stats.newCount})` },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setProgressFilter(tab.id)}
                    className={`rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${
                      progressFilter === tab.id
                        ? 'bg-ink-900 text-parchment-50 dark:bg-brass-500 dark:text-[#1C1A17]'
                        : 'bg-parchment-100 text-ink-600 hover:bg-parchment-200 dark:bg-white/10 dark:text-white/70 dark:hover:bg-white/15'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Word List */}
            <div className="divide-y divide-parchment-200/70 dark:divide-white/10 px-5">
              {filteredDeck.length === 0 ? (
                <p className="py-10 text-center text-sm text-ink-400 dark:text-white/45">
                  No words match this filter.
                </p>
              ) : (
                filteredDeck.map((card) => {
                  const p = progressMap[card.id];
                  const status = getCardStatus(p);
                  const badgeClass =
                    status === 'mastered'
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300'
                      : status === 'due'
                        ? 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300'
                        : status === 'learning'
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
                          : 'bg-parchment-100 text-ink-600 dark:bg-white/10 dark:text-white/60';

                  return (
                    <div
                      key={card.id}
                      className="py-3 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="flex items-baseline gap-2 flex-wrap">
                          <span
                            dir="rtl"
                            className={`${FONT_CLASS[settings.hebrewFont]} text-lg text-ink-900 dark:text-[#F1ECE2]`}
                          >
                            {settings.showNikud ? card.he : stripNikud(card.he)}
                          </span>
                          <span className="text-xs font-medium text-brass-600 dark:text-[#E2B869]">
                            {formatWordTranslit(card.he, card.tr, betMode, card.trAshk)}
                          </span>
                        </div>
                        <p className="text-xs text-ink-600 dark:text-white/70 truncate">
                          {card.en}
                        </p>
                      </div>

                      <div className="shrink-0 text-right">
                        <span
                          className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-medium capitalize ${badgeClass}`}
                        >
                          {status}
                        </span>
                        <p
                          className="text-[11px] text-ink-400 dark:text-white/45 mt-1"
                          title={
                            p
                              ? `Next review: ${new Date(p.dueDate).toLocaleString()}`
                              : 'Not studied yet'
                          }
                        >
                          {p
                            ? `${formatNextReview(p.dueDate)} · ${p.interval}d · ${p.repetitions} reps`
                            : 'Not studied'}
                        </p>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
