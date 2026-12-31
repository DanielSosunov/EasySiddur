import { Check, CheckCircle2, RotateCcw } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import type { HebrewFont, Prayer, ReaderSettings, SpecialDay, TextScale } from '../types/prayer';
import {
  AMIDAH_ORDER_GROUPS,
  buildAmidahOrderCards,
  createShuffledOrderIds,
  getGroupForSlot,
  type AmidahGroupId,
  type AmidahGroupMeta,
  type AmidahOrderCard,
} from '../utils/amidahOrderGame';
import { formatHebrew, formatLabelTranslit } from '../utils/hebrew';

interface AmidahOrderGameProps {
  prayer: Prayer;
  settings: ReaderSettings;
  onReadSection?: (sectionId: string, specialDay?: SpecialDay) => void;
  embedded?: boolean;
}

const FONT_CLASS: Record<HebrewFont, string> = {
  frank: 'font-he-frank',
  noto: 'font-he-noto',
  heebo: 'font-he-heebo',
};

const HEBREW_ROW_SIZE: Record<TextScale, string> = {
  sm: 'text-base',
  md: 'text-lg',
  lg: 'text-xl',
  xl: 'text-2xl',
};

const TEXT_ROW_SIZE: Record<TextScale, string> = {
  sm: 'text-xs',
  md: 'text-[13px]',
  lg: 'text-sm',
  xl: 'text-base',
};

const GROUP_THEME: Record<
  AmidahGroupId,
  { border: string; headerBg: string; titleCls: string }
> = {
  'first-three': {
    border: 'border-brass-500/35 dark:border-[#E2B869]/30',
    headerBg: 'bg-brass-500/10 dark:bg-brass-500/15',
    titleCls: 'text-brass-600 dark:text-[#E2B869]',
  },
  'middle-thirteen': {
    border: 'border-sky-500/30 dark:border-sky-400/25',
    headerBg: 'bg-sky-500/10 dark:bg-sky-500/15',
    titleCls: 'text-sky-700 dark:text-sky-300',
  },
  'last-three': {
    border: 'border-emerald-500/35 dark:border-emerald-400/25',
    headerBg: 'bg-emerald-500/10 dark:bg-emerald-500/15',
    titleCls: 'text-emerald-700 dark:text-emerald-300',
  },
};

type SlotMark = 'exact' | 'group' | 'wrong';

export function AmidahOrderGame({
  prayer,
  settings,
  embedded = false,
}: AmidahOrderGameProps) {
  const cards = useMemo(
    () => buildAmidahOrderCards(prayer, settings.season),
    [prayer, settings.season],
  );
  const cardById = useMemo(() => {
    const map = new Map<string, AmidahOrderCard>();
    for (const c of cards) map.set(c.id, c);
    return map;
  }, [cards]);

  const [orderIds, setOrderIds] = useState<string[]>(() => createShuffledOrderIds(cards));
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [lockedIndices, setLockedIndices] = useState<Record<number, boolean>>({});
  const [lastMarks, setLastMarks] = useState<Record<number, SlotMark>>({});
  const [checksCount, setChecksCount] = useState(0);

  const fontClass = FONT_CLASS[settings.hebrewFont];
  const heSize = HEBREW_ROW_SIZE[settings.textScale];
  const textSize = TEXT_ROW_SIZE[settings.englishTextScale ?? settings.textScale];

  const handleRestart = useCallback(() => {
    setOrderIds(createShuffledOrderIds(cards));
    setSelectedIdx(null);
    setDragIdx(null);
    setLockedIndices({});
    setLastMarks({});
    setChecksCount(0);
  }, [cards]);

  useEffect(() => {
    setOrderIds((prev) => {
      if (prev.length === cards.length && prev.every((id) => cardById.has(id))) {
        return prev;
      }
      return createShuffledOrderIds(cards);
    });
  }, [cards, cardById]);

  const lockedCount = useMemo(
    () => Object.values(lockedIndices).filter(Boolean).length,
    [lockedIndices],
  );

  const isExactNow = useMemo(
    () =>
      orderIds.length === cards.length &&
      orderIds.every((id, idx) => cardById.get(id)?.order === idx + 1),
    [orderIds, cards.length, cardById],
  );

  const isWon = lockedCount === cards.length;

  const swapPositions = useCallback(
    (a: number, b: number) => {
      if (a === b || lockedIndices[a] || lockedIndices[b]) return;
      setOrderIds((prev) => {
        const next = [...prev];
        [next[a], next[b]] = [next[b], next[a]];
        return next;
      });
      setLastMarks((prev) => {
        const next = { ...prev };
        delete next[a];
        delete next[b];
        return next;
      });
      setSelectedIdx(null);
    },
    [lockedIndices],
  );

  const handleCardTap = (idx: number) => {
    if (isWon || lockedIndices[idx]) return;
    if (selectedIdx === null) {
      setSelectedIdx(idx);
    } else if (selectedIdx === idx) {
      setSelectedIdx(null);
    } else {
      swapPositions(selectedIdx, idx);
    }
  };

  const handleCheckOrder = () => {
    if (isWon) return;
    const nextLocked: Record<number, boolean> = { ...lockedIndices };
    const nextMarks: Record<number, SlotMark> = {};

    orderIds.forEach((id, idx) => {
      const card = cardById.get(id);
      if (!card) return;
      const slotNumber = idx + 1;
      if (card.order === slotNumber) {
        nextLocked[idx] = true;
        nextMarks[idx] = 'exact';
      } else if (card.groupId === getGroupForSlot(slotNumber)) {
        nextMarks[idx] = 'group';
      } else {
        nextMarks[idx] = 'wrong';
      }
    });

    setLockedIndices(nextLocked);
    setLastMarks(nextMarks);
    setSelectedIdx(null);
    setChecksCount((c) => c + 1);
  };

  const selectedCard = selectedIdx !== null ? cardById.get(orderIds[selectedIdx]) : undefined;
  const firstGroup = AMIDAH_ORDER_GROUPS[0];
  const middleGroup = AMIDAH_ORDER_GROUPS[1];
  const lastGroup = AMIDAH_ORDER_GROUPS[2];

  const renderGroupSection = (group: AmidahGroupMeta, gridPlacementClass: string) => {
    const theme = GROUP_THEME[group.id];
    const groupLocked = group.slots.filter((slot) => lockedIndices[slot - 1]).length;

    return (
      <section
        key={group.id}
        className={`rounded-2xl border ${theme.border} bg-white dark:bg-[#1C1A17] overflow-hidden shadow-sm ${gridPlacementClass}`}
      >
        <div
          className={`px-3.5 py-2 ${theme.headerBg} border-b border-parchment-200/70 dark:border-white/10 flex items-center justify-between gap-2`}
        >
          <div className="flex items-center gap-2">
            <span
              className={`text-xs font-bold uppercase tracking-[0.12em] ${theme.titleCls}`}
            >
              {group.title}
            </span>
            {settings.showHebrew && (
              <span
                className={`hebrew-text ${fontClass} text-sm text-ink-700 dark:text-white/75`}
                lang="he"
              >
                {formatHebrew(group.titleHe, settings.showNikud)}
              </span>
            )}
          </div>
          <span className="text-[11px] font-bold text-ink-500 dark:text-white/55">
            {groupLocked}/{group.slots.length}
          </span>
        </div>

        <div className="p-2 space-y-1.5">
          {group.slots.map((slotNumber) => {
            const idx = slotNumber - 1;
            const cardId = orderIds[idx];
            const card = cardById.get(cardId);
            if (!card) return null;

            const isLocked = Boolean(lockedIndices[idx]);
            const isSelected = selectedIdx === idx;
            const mark = lastMarks[idx];

            let rowCls =
              'border-parchment-200 dark:border-white/12 bg-parchment-50/50 dark:bg-white/[0.02] hover:border-brass-500/55';
            let badgeCls =
              'bg-parchment-200/80 dark:bg-white/10 text-ink-700 dark:text-white/75';

            if (isLocked) {
              rowCls =
                'border-emerald-500/45 bg-emerald-50/75 dark:bg-emerald-500/12 cursor-default';
              badgeCls = 'bg-emerald-600 text-white';
            } else if (isSelected) {
              rowCls =
                'border-brass-500 bg-brass-500/12 dark:bg-brass-500/20 ring-2 ring-brass-500/40 shadow-sm';
              badgeCls = 'bg-brass-500 text-[#1C1A17]';
            } else if (mark === 'group') {
              rowCls =
                'border-amber-400/70 bg-amber-50/70 dark:bg-amber-500/10 hover:border-amber-500';
              badgeCls = 'bg-amber-400/30 text-amber-900 dark:text-amber-200';
            } else if (mark === 'wrong') {
              rowCls =
                'border-rose-300/80 dark:border-rose-500/30 bg-rose-50/45 dark:bg-rose-500/[0.06] hover:border-rose-400';
            }

            return (
              <button
                key={`slot-${slotNumber}`}
                type="button"
                disabled={isLocked}
                draggable={!isLocked && !isWon}
                onDragStart={() => {
                  if (!isLocked) setDragIdx(idx);
                }}
                onDragOver={(e) => {
                  if (!isLocked && dragIdx !== null) e.preventDefault();
                }}
                onDrop={() => {
                  if (dragIdx !== null && !isLocked) {
                    swapPositions(dragIdx, idx);
                  }
                  setDragIdx(null);
                }}
                onDragEnd={() => setDragIdx(null)}
                onClick={() => handleCardTap(idx)}
                className={`w-full rounded-xl border px-2.5 py-2 lg:py-1.5 transition-all flex items-center justify-between gap-2.5 text-left ${rowCls}`}
              >
                <div className="flex items-center gap-2.5 min-w-0 flex-1">
                  <span
                    className={`h-6 min-w-[1.5rem] px-1 rounded-md text-[11px] font-bold flex items-center justify-center shrink-0 ${badgeCls}`}
                  >
                    {isLocked ? <Check className="h-3.5 w-3.5" /> : slotNumber}
                  </span>

                  {(settings.showTranslit || settings.showEnglish) && (
                    <div className="min-w-0 flex-1 truncate">
                      {settings.showTranslit && (
                        <span
                          className={`font-translit ${textSize} font-semibold text-ink-900 dark:text-[#F6F2EA]`}
                        >
                          {formatLabelTranslit(card.tr, settings.betRafePronunciation ?? 'v')}
                        </span>
                      )}
                      {settings.showTranslit && settings.showEnglish && (
                        <span className="mx-1.5 text-ink-400 dark:text-white/35">·</span>
                      )}
                      {settings.showEnglish && (
                        <span className={`${textSize} text-ink-600 dark:text-white/70`}>
                          {card.en}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {mark === 'group' && !isLocked && (
                    <span className="hidden sm:inline-block rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-300 px-1.5 py-0.5 text-[10px] font-semibold">
                      Right group
                    </span>
                  )}
                  {settings.showHebrew && (
                    <span
                      className={`hebrew-text ${fontClass} ${heSize} text-ink-900 dark:text-[#F6F2EA]`}
                      lang="he"
                    >
                      {formatHebrew(card.he, settings.showNikud)}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>
    );
  };

  const Wrapper = embedded ? 'div' : 'main';

  return (
    <Wrapper
      className={
        embedded
          ? 'w-full min-w-0 mx-auto max-w-4xl py-2 sm:py-3 space-y-3'
          : 'w-full min-w-0 mx-auto max-w-4xl px-3 sm:px-4 py-3 sm:py-4 pb-14 space-y-3'
      }
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2 px-0.5">
        <div className="min-w-0">
          <h1 className="text-lg sm:text-xl font-bold text-ink-900 dark:text-[#F6F2EA]">
            Amidah Order
          </h1>
          <p className="text-xs text-ink-500 dark:text-white/60">
            Put all 19 weekday blessings in order.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="rounded-full border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] px-2.5 py-1 text-xs font-bold text-ink-800 dark:text-[#F1ECE2]">
            {lockedCount}/19
          </span>
          <button
            type="button"
            onClick={handleRestart}
            aria-label="Shuffle and restart"
            className="inline-flex items-center gap-1 rounded-full border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] px-2.5 py-1 text-xs font-semibold text-ink-700 dark:text-white/80 hover:bg-parchment-100 dark:hover:bg-white/10"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Shuffle</span>
          </button>
        </div>
      </div>

      {/* Sticky Top Action Bar (never covers any card below) */}
      {!isWon && (
        <div
          className={`sticky ${
            embedded ? 'top-[58px]' : 'top-[62px]'
          } z-20 rounded-xl border border-parchment-200 dark:border-white/15 bg-white/95 dark:bg-[#1C1A17]/95 backdrop-blur-md px-3.5 py-2 shadow-sm flex items-center justify-between gap-3`}
        >
          <div className="min-w-0 text-xs text-ink-600 dark:text-white/75 truncate">
            {selectedCard ? (
              <span>
                Swap{' '}
                <strong className="text-ink-900 dark:text-white">
                  {settings.showTranslit
                    ? formatLabelTranslit(selectedCard.tr, settings.betRafePronunciation ?? 'v')
                    : settings.showEnglish
                      ? selectedCard.en
                      : formatHebrew(selectedCard.he, settings.showNikud)}
                </strong>{' '}
                with…
              </span>
            ) : checksCount > 0 ? (
              <span className="flex items-center gap-2.5">
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Exact
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-amber-400" />
                  Right group
                </span>
              </span>
            ) : (
              <span>Tap any two blessings to swap</span>
            )}
          </div>

          <button
            type="button"
            onClick={handleCheckOrder}
            className={`shrink-0 rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-semibold shadow-sm transition-opacity hover:opacity-95 ${
              isExactNow
                ? 'bg-emerald-600 text-white'
                : 'bg-ink-900 dark:bg-brass-500 text-parchment-50 dark:text-[#1C1A17]'
            }`}
          >
            Check Order
          </button>
        </div>
      )}

      {/* Win Banner */}
      {isWon && (
        <div className="rounded-2xl border border-emerald-500/40 bg-emerald-50/90 dark:bg-emerald-500/15 p-4 flex flex-wrap items-center justify-between gap-3 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-ink-900 dark:text-[#F6F2EA]">
                All 19 in Order!
              </h2>
              <p className="text-xs text-ink-600 dark:text-white/75">
                Solved in {checksCount} {checksCount === 1 ? 'check' : 'checks'}.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-1.5 rounded-xl bg-ink-900 dark:bg-brass-500 px-4 py-2 text-xs font-semibold text-parchment-50 dark:text-[#1C1A17] hover:opacity-95"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Play Again</span>
          </button>
        </div>
      )}

      {/* 3 Separated Amidah Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 lg:grid-rows-[auto_1fr] gap-3 items-start">
        {renderGroupSection(firstGroup, 'lg:col-start-1 lg:row-start-1')}
        {renderGroupSection(middleGroup, 'lg:col-start-2 lg:row-start-1 lg:row-span-2')}
        {renderGroupSection(lastGroup, 'lg:col-start-1 lg:row-start-2')}
      </div>
    </Wrapper>
  );
}
