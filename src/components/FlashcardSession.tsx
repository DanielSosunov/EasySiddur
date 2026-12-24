import {
  CheckCircle2,
  Eye,
  EyeOff,
  RotateCcw,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import type {
  Flashcard,
  FlashcardProgressMap,
  ReviewRating,
} from '../types/flashcard';
import type { Prayer, ReaderSettings } from '../types/prayer';
import {
  buildFlashcardDeck,
  buildStudyQueue,
  formatIntervalPreview,
  getDeckStats,
  scheduleCard,
} from '../utils/flashcards';
import { stripNikud } from '../utils/hebrew';
import { formatTranslit } from '../utils/translit';

interface FlashcardSessionProps {
  prayer: Prayer;
  settings: ReaderSettings;
  progressMap: FlashcardProgressMap;
  onUpdateProgress: (cardId: string, next: FlashcardProgressMap[string]) => void;
  onResetDeck: (cardIds: string[]) => void;
  onBackToReader: () => void;
}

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
  onUpdateProgress,
  onResetDeck,
  onBackToReader,
}: FlashcardSessionProps) {
  const [selectedSectionId, setSelectedSectionId] = useState<string>('all');
  const [queue, setQueue] = useState<Flashcard[]>([]);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [reviewedCount, setReviewedCount] = useState(0);
  const [confirmReset, setConfirmReset] = useState(false);

  const fullDeck = useMemo(
    () =>
      buildFlashcardDeck(
        prayer,
        selectedSectionId === 'all' ? undefined : selectedSectionId,
      ),
    [prayer, selectedSectionId],
  );

  const stats = useMemo(
    () => getDeckStats(fullDeck, progressMap),
    [fullDeck, progressMap],
  );

  // Initialize or rebuild queue when prayer or section filter changes
  useEffect(() => {
    const initialQueue = buildStudyQueue(fullDeck, progressMap);
    setQueue(initialQueue);
    setIsFlipped(false);
    setReviewedCount(0);
    setConfirmReset(false);
  }, [prayer.id, prayer.nusach, selectedSectionId]);

  const currentCard = queue[0] ?? null;
  const currentProgress = currentCard ? progressMap[currentCard.id] : undefined;

  const handleRate = useCallback(
    (rating: ReviewRating) => {
      if (!currentCard) return;
      const nextProgress = scheduleCard(currentCard.id, currentProgress, rating);
      onUpdateProgress(currentCard.id, nextProgress);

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
    [currentCard, currentProgress, onUpdateProgress],
  );

  const handleStudyAll = () => {
    setQueue([...fullDeck]);
    setIsFlipped(false);
    setReviewedCount(0);
  };

  const handleResetCurrentDeck = () => {
    const ids = fullDeck.map((c) => c.id);
    onResetDeck(ids);
    setQueue([...fullDeck]);
    setIsFlipped(false);
    setReviewedCount(0);
    setConfirmReset(false);
  };

  // Keyboard shortcuts: Space/Enter to flip, 1-4 to rate
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }

      if (!currentCard) return;

      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        if (!isFlipped) {
          setIsFlipped(true);
        }
        return;
      }

      if (isFlipped) {
        if (e.key === '1') handleRate('again');
        else if (e.key === '2') handleRate('hard');
        else if (e.key === '3') handleRate('good');
        else if (e.key === '4') handleRate('easy');
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentCard, isFlipped, handleRate]);

  const totalInSession = reviewedCount + queue.length;
  const progressPct =
    totalInSession > 0 ? Math.round((reviewedCount / totalInSession) * 100) : 100;

  const hebrewText = currentCard
    ? settings.showNikud
      ? currentCard.he
      : stripNikud(currentCard.he)
    : '';

  const translitText = currentCard
    ? formatTranslit(currentCard.tr, settings.translitStyle)
    : '';

  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-3 sm:py-5 flex-1 min-h-0 flex flex-col">
      {/* Header & Section Filter */}
      <div className="shrink-0 flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h1 className="text-lg font-semibold text-ink-900 dark:text-[#F1ECE2]">
            Study: {prayer.titleEn}
          </h1>
          <p className="text-xs text-ink-500 dark:text-white/60">
            {stats.total} unique words · {stats.newCount} new · {stats.dueCount} due ·{' '}
            {stats.masteredCount} mastered
          </p>
        </div>

        <div className="flex items-center gap-2">
          {prayer.sections.length > 1 && (
            <select
              value={selectedSectionId}
              onChange={(e) => setSelectedSectionId(e.target.value)}
              aria-label="Filter by section"
              className="rounded-lg border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] px-2.5 py-1.5 text-xs font-medium text-ink-800 dark:text-[#F1ECE2] focus:outline-none focus:ring-2 focus:ring-brass-500/40"
            >
              <option value="all">All Sections ({prayer.sections.length})</option>
              {prayer.sections.map((sec) => (
                <option key={sec.id} value={sec.id}>
                  {sec.shortLabel ?? sec.titleEn}
                </option>
              ))}
            </select>
          )}

          {!confirmReset ? (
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

      {/* Session Progress Bar */}
      <div className="shrink-0 mb-3">
        <div className="flex items-center justify-between text-[11px] text-ink-500 dark:text-white/55 mb-1.5">
          <span>Session Progress</span>
          <span>
            {reviewedCount} / {totalInSession} ({queue.length} left)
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
      {currentCard ? (
        <div className="flex-1 min-h-0 flex flex-col justify-between gap-3">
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
            className={`relative flex-1 min-h-0 rounded-2xl border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] shadow-sm px-5 py-10 sm:px-8 flex flex-col items-center justify-center text-center overflow-hidden transition-all ${
              !isFlipped
                ? 'cursor-pointer hover:border-brass-500/50 hover:shadow-md'
                : ''
            }`}
          >
            {/* Top-left section badge */}
            <span className="absolute top-4 left-4 rounded-full bg-parchment-100 dark:bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-ink-600 dark:text-white/70">
              {currentCard.sectionTitleEn}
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

            {/* Hebrew Word */}
            <div
              dir="rtl"
              style={{ fontSize: 'clamp(1.75rem, 6vw, 3.25rem)' }}
              className={`${FONT_CLASS[settings.hebrewFont]} max-w-full break-words leading-snug text-ink-900 dark:text-[#F1ECE2] select-none`}
            >
              {hebrewText}
            </div>

            {/* Optional Hint on Front */}
            {!isFlipped && showHint && (
              <p className="mt-3 text-sm italic text-ink-500 dark:text-white/60">
                {translitText}
              </p>
            )}

            {/* Back Content */}
            {isFlipped ? (
              <div className="mt-4 pt-4 border-t border-parchment-200 dark:border-white/10 w-full max-w-md space-y-1.5 animate-fadeIn">
                <p className="text-sm sm:text-base font-medium text-brass-600 dark:text-brass-400">
                  {translitText}
                </p>
                <p className="text-lg sm:text-xl font-semibold text-ink-900 dark:text-[#F1ECE2]">
                  {currentCard.en}
                </p>
                {currentCard.note && (
                  <p className="text-xs text-ink-500 dark:text-white/60 pt-0.5 line-clamp-2">
                    {currentCard.note}
                  </p>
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
              {prayer.titleEn}
            </span>
            . Come back later for spaced repetition, or review the full deck now.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleStudyAll}
              className="inline-flex items-center gap-1.5 rounded-xl border border-parchment-200 dark:border-white/15 px-4 py-2.5 text-sm font-medium text-ink-800 dark:text-[#F1ECE2] hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
            >
              <Sparkles className="h-4 w-4 text-brass-500" />
              Study Ahead (All {fullDeck.length})
            </button>
            <button
              type="button"
              onClick={onBackToReader}
              className="inline-flex items-center gap-1.5 rounded-xl bg-ink-900 dark:bg-brass-500 px-4 py-2.5 text-sm font-semibold text-parchment-50 hover:opacity-95 transition-opacity"
            >
              <BookOpen className="h-4 w-4" />
              Back to Prayer
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
