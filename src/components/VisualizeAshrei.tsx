import { ArrowDown, ExternalLink, X } from 'lucide-react';
import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  ASHREI_SIMPLE_VERSES,
  ASHREI_SOURCES,
  type AshreiSimpleVerse,
  type AshreiSourceKey,
} from '../data/ashreiVisualization';
import type { BetRafePronunciation, NusachId } from '../types/prayer';
import { formatLabelTranslit } from '../utils/hebrew';

export const ASHREI_VERSE_MAP: ReadonlyMap<string, AshreiSimpleVerse> = new Map(
  ASHREI_SIMPLE_VERSES.map((v) => [v.segmentId, v]),
);

function SmoothCollapse({
  open,
  children,
  className = '',
}: {
  open: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      aria-hidden={!open}
      className={`grid transition-[grid-template-rows,opacity] duration-500 ease-in-out ${
        open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 pointer-events-none'
      } ${className}`}
    >
      <div className="overflow-hidden min-h-0">{children}</div>
    </div>
  );
}

export function AshreiVisualizeIntro({
  open,
  nusach = 'edot-hamizrach',
  betRafePronunciation = 'v',
  onOpenSources,
  onJumpToFocus,
}: {
  open: boolean;
  nusach?: NusachId;
  showNikud: boolean;
  betRafePronunciation?: BetRafePronunciation;
  hebrewFontClass: string;
  onOpenSources: (key: AshreiSourceKey) => void;
  onJumpToFocus: () => void;
}) {
  const isAshkenaz = nusach === 'ashkenaz';
  return (
    <SmoothCollapse open={open}>
      <div className="no-print pb-7 space-y-4">
        {/* 1. What Is Ashrei + Letter-by-Letter */}
        <div className="rounded-2xl border border-parchment-200 dark:border-white/10 bg-white/90 dark:bg-[#1C1A17] p-4 sm:p-5 shadow-sm">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-brass-600 dark:text-[#E2B869]">
              What Is Ashrei?
            </h2>
            <button
              type="button"
              onClick={() => onOpenSources('overview')}
              className="text-[11px] text-ink-500 dark:text-white/55 hover:text-brass-600 dark:hover:text-[#E2B869] underline underline-offset-2"
            >
              Sources
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-[1fr_1.2fr_0.85fr] gap-2 mb-3.5">
            <div className="rounded-xl bg-parchment-50 dark:bg-[#141311] border border-parchment-200/80 dark:border-white/10 px-3 py-2 text-center sm:text-left">
              <div className="text-[10px] font-bold uppercase tracking-wider text-ink-500 dark:text-white/45">
                {isAshkenaz ? 'Opening (2 verses)' : 'Opening (3 verses)'}
              </div>
              <div className="text-xs font-semibold text-ink-900 dark:text-[#F1ECE2] mt-0.5">
                {isAshkenaz ? 'Ps. 84:5 · 144:15' : 'Ps. 33:22 · 84:5 · 144:15'}
              </div>
            </div>
            <div className="rounded-xl bg-brass-500/[0.08] dark:bg-brass-500/15 border border-brass-500/35 px-3 py-2 text-center sm:text-left">
              <div className="text-[10px] font-bold uppercase tracking-wider text-brass-600 dark:text-[#E2B869]">
                Core (21 verses)
              </div>
              <div className="text-xs font-bold text-ink-900 dark:text-[#F6F2EA] mt-0.5">
                Psalm 145 · <span className="hebrew-text" lang="he">א–ת</span> Order
              </div>
            </div>
            <div className="rounded-xl bg-parchment-50 dark:bg-[#141311] border border-parchment-200/80 dark:border-white/10 px-3 py-2 text-center sm:text-left">
              <div className="text-[10px] font-bold uppercase tracking-wider text-ink-500 dark:text-white/45">
                Closing (1 verse)
              </div>
              <div className="text-xs font-semibold text-ink-900 dark:text-[#F1ECE2] mt-0.5">
                Ps. 115:18
              </div>
            </div>
          </div>

          <div className="space-y-1.5 text-xs sm:text-sm text-ink-700 dark:text-white/75 leading-relaxed">
            <p>
              Ashrei is <strong>Psalm 145</strong> — pure praise with no personal requests. It gets
              its name from{' '}
              <em>
                “{formatLabelTranslit('Ashrei yoshvei veitecha', betRafePronunciation)}”
              </em>{' '}
              (Ps. 84:5) and is recited{' '}
              <strong>3 times daily</strong> at a pleasant, unhurried pace.
            </p>
            <p>
              <strong>Letter by letter:</strong> Each verse starts with the next Hebrew letter (
              <span className="hebrew-text" lang="he">א–ת</span>), praising God with every sound of
              speech. Only <span className="hebrew-text font-semibold" lang="he">נ</span> (Nun) is
              skipped, and <span className="hebrew-text font-semibold" lang="he">ס</span> (Samekh)
              catches it with hope.
            </p>
          </div>
        </div>

        {/* 2. When to Focus */}
        <div className="rounded-2xl border border-brass-500/40 bg-brass-500/[0.06] dark:bg-brass-500/10 px-4 py-3.5 sm:px-5 shadow-sm">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-brass-600 dark:text-[#E2B869]">
              When to Focus
            </span>
            <button
              type="button"
              onClick={() => onOpenSources('focus')}
              className="text-[11px] text-ink-600 dark:text-white/60 hover:text-brass-600 dark:hover:text-[#E2B869] underline underline-offset-2"
            >
              Sources
            </button>
          </div>
          <p className="text-xs sm:text-sm text-ink-800 dark:text-[#F1ECE2] leading-relaxed">
            <em>
              “One should focus one&apos;s heart during the verse &quot;You open Your hand...&quot;
              and if he does not focus then he must return and say the verse again.”
            </em>{' '}
            <span className="text-[11px] text-ink-500 dark:text-white/55">
              (Shulchan Aruch, OC 51:7 · CC0)
            </span>{' '}
            Radak on Ps. 145:16:{' '}
            <em>
              “This means that You give them their food abundantly, so that they are satisfied, each
              according to its desire.”
            </em>
          </p>
          <button
            type="button"
            onClick={onJumpToFocus}
            className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brass-600 dark:text-[#E2B869] hover:underline"
          >
            <span>Jump to verse 16</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </SmoothCollapse>
  );
}

export function AshreiNunBridge({
  open,
}: {
  open: boolean;
  showNikud: boolean;
  hebrewFontClass: string;
}) {
  return (
    <SmoothCollapse open={open}>
      <div
        id="ashrei-nun-note"
        className="no-print scroll-mt-40 my-3 rounded-xl border border-amber-500/30 bg-amber-500/[0.06] dark:bg-amber-500/10 px-4 py-3 flex items-start gap-3"
      >
        <span className="shrink-0 mt-0.5 h-8 w-8 rounded-lg border-2 border-dashed border-amber-500/70 bg-amber-500/10 flex items-center justify-center text-base font-bold text-amber-800 dark:text-amber-300 hebrew-text">
          נ
        </span>
        <p className="min-w-0 text-xs sm:text-[13px] text-ink-700 dark:text-white/80 leading-relaxed">
          <span className="font-bold text-amber-900 dark:text-amber-200">
            Berakhot 4b (A. Cohen, 1921 · Public Domain):{' '}
          </span>
          “R. Johanan said: Why is there no verse beginning with the letter N in that Psalm? Because
          it would refer to the downfall of Israel&apos;s enemies; as it is written, &quot;Fallen
          (Naphelah) is the virgin of Israel, she shall no more rise&quot; (Amos v. 2). … Rab Nahman
          b. Isaac said: Even so, David refers to it and finds support for Israel in the Holy
          Spirit; as it is said, &quot;The Lord upholdeth all that fall&quot; (Ps. cxlv. 14).”
        </p>
      </div>
    </SmoothCollapse>
  );
}

export function AshreiSourcesModal({
  sourceKey,
  onClose,
}: {
  sourceKey: AshreiSourceKey | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!sourceKey) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [sourceKey, onClose]);

  if (!sourceKey) return null;

  return createPortal(
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={ASHREI_SOURCES[sourceKey].title}
        className="w-full max-w-md rounded-2xl border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] p-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="text-sm font-bold text-ink-900 dark:text-[#F6F2EA]">
            {ASHREI_SOURCES[sourceKey].title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sources"
            className="rounded-lg p-1 text-ink-500 hover:bg-parchment-100 dark:text-white/60 dark:hover:bg-white/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <ul className="space-y-2.5 text-xs text-ink-700 dark:text-white/80 leading-relaxed">
          {ASHREI_SOURCES[sourceKey].refs.map((ref, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="text-brass-600 dark:text-[#E2B869] mt-0.5">•</span>
              <div className="space-y-0.5">
                <a
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-brass-600 dark:hover:text-[#E2B869] underline decoration-parchment-300 dark:decoration-white/25 underline-offset-2"
                >
                  <span>{ref.label}</span>
                  <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                </a>
                <div>
                  <span className="inline-block rounded-full bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 px-1.5 py-0.5 text-[10px] font-semibold">
                    {ref.license}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>,
    document.body,
  );
}
