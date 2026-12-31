import { BookOpen, ChevronLeft, ChevronRight, ExternalLink, LayoutGrid, SlidersHorizontal, X } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode, type TouchEvent } from 'react';
import { createPortal } from 'react-dom';
import {
  AMIDAH_ACT_META,
  AMIDAH_SECTION_KAVANA,
  AMIDAH_SOURCE_MODALS,
  type AmidahActId,
  type AmidahBaruchCue,
  type AmidahMotifId,
  type AmidahSectionKavana,
  type AmidahSourceKey,
  type AmidahSourceModalEntry,
} from '../data/amidahKavana';
import type {
  AmidahServiceOption,
  BetRafePronunciation,
  PrayerSection,
  PrayerSegment,
  SeasonOption,
  SegmentCondition,
  SpecialDay,
  WordToken,
} from '../types/prayer';
import { isConditionActive } from '../utils/conditions';
import { formatHebrew, formatLabelTranslit } from '../utils/hebrew';
import { AmidahAnimatedEmblem } from './AmidahAnimations';

function SmoothCollapse({
  open,
  children,
  className = '',
}: {
  open: boolean;
  children: ReactNode;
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

/** 24x24 monochrome brass line-art SVG motifs matching AleinuKavana stroke weight */
export function AmidahMotifIcon({
  motif,
  className = 'h-4 w-4 text-brass-600 dark:text-[#E2B869]',
}: {
  motif: AmidahMotifId;
  className?: string;
}) {
  const props = {
    className,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
  };

  switch (motif) {
    case 'opening':
      return (
        <svg {...props}>
          <path d="M5 6h14" />
          <path d="M9.5 11.5 12 9l2.5 2.5" />
          <path d="M9.5 15.5 12 13l2.5 2.5" />
          <path d="M9.5 19.5 12 17l2.5 2.5" />
        </svg>
      );
    case 'avot':
      return (
        <svg {...props}>
          <path d="M12 3 5 6v5.5c0 4.5 3 8.2 7 9.5 4-1.3 7-5 7-9.5V6l-7-3Z" />
          <path d="M12 8.2v5.6M9.2 11h5.6" />
        </svg>
      );
    case 'gevurot':
      return (
        <svg {...props}>
          <path d="M12 3.5c-2.5 3.6-5.2 6.8-5.2 9.8a5.2 5.2 0 1 0 10.4 0c0-3-2.7-6.2-5.2-9.8Z" />
          <path d="M10.5 14a2 2 0 0 0 2 1.8" />
        </svg>
      );
    case 'kedusha':
      return (
        <svg {...props}>
          <path d="M4 17 5.8 8.5 9.5 12 12 6l2.5 6 3.7-3.5L20 17H4Z" />
          <path d="M5 20h14" />
        </svg>
      );
    case 'daat':
      return (
        <svg {...props}>
          <path d="M9.5 17h5M10.2 20h3.6" />
          <path d="M12 4a5 5 0 0 0-3 9c.6.5 1 1.2 1.1 2h3.8c.1-.8.5-1.5 1.1-2a5 5 0 0 0-3-9Z" />
        </svg>
      );
    case 'teshuvah':
      return (
        <svg {...props}>
          <path d="M9 7H5v4" />
          <path d="M5.5 10.5A7.5 7.5 0 1 1 8 18" />
        </svg>
      );
    case 'selichah':
      return (
        <svg {...props}>
          <path d="M4.5 13c2.5-5 8-8 14.5-8-1 7-4 12.5-9.5 14A5.5 5.5 0 0 1 4.5 13Z" />
          <path d="M6.5 18.5c2.2-3 5-5.5 8.5-7.5" />
        </svg>
      );
    case 'geulah':
      return (
        <svg {...props}>
          <path d="M9.5 14.5 7.3 16.7a3 3 0 0 1-4.2-4.2L5.3 10.3a3 3 0 0 1 4.2 0" />
          <path d="m14.5 9.5 2.2-2.2a3 3 0 0 1 4.2 4.2l-2.2 2.2a3 3 0 0 1-4.2 0" />
          <path d="M10.8 10.8 13.2 13.2" strokeDasharray="1.5 2.5" />
        </svg>
      );
    case 'refuah':
      return (
        <svg {...props}>
          <path d="M12 20c4.5-2.8 7-6 7-9.6A4 4 0 0 0 12 8a4 4 0 0 0-7 2.4c0 3.6 2.5 6.8 7 9.6Z" />
          <path d="M12 11v4M10 13h4" />
        </svg>
      );
    case 'shanim':
      return (
        <svg {...props}>
          <path d="M12 20V5" />
          <path d="M12 15c-2.5 0-4-1.5-4.5-3.5 2.5 0 4 1.5 4.5 3.5Z" />
          <path d="M12 15c2.5 0 4-1.5 4.5-3.5-2.5 0-4 1.5-4.5 3.5Z" />
          <path d="M12 10.5c-2 0-3.2-1.2-3.6-2.8 2 0 3.2 1.2 3.6 2.8Z" />
          <path d="M12 10.5c2 0 3.2-1.2 3.6-2.8-2 0-3.2 1.2-3.6 2.8Z" />
        </svg>
      );
    case 'galuyot':
      return (
        <svg {...props}>
          <path d="M4 16c5 0 9-1.5 13-5l2.5-2.5L21 10c-3 4.8-7.5 8-14.5 8.5L4 16Z" />
          <path d="M4 14v4" />
        </svg>
      );
    case 'din':
      return (
        <svg {...props}>
          <path d="M12 4v16M7 20h10M5 7h14" />
          <path d="M6.5 7 4 13h5L6.5 7Zm11 0L15 13h5l-2.5-6Z" />
        </svg>
      );
    case 'minim':
      return (
        <svg {...props}>
          <path d="M12 3 5 6v5.5c0 4.5 3 8.2 7 9.5 4-1.3 7-5 7-9.5V6l-7-3Z" />
          <path d="m9 9 6 6" />
        </svg>
      );
    case 'tzaddikim':
      return (
        <svg {...props}>
          <path d="M7 20h10M8.5 7h7M9.5 7v13m5-13v13" />
          <path d="M6.5 4h11v3h-11V4Z" />
        </svg>
      );
    case 'yerushalayim':
      return (
        <svg {...props}>
          <path d="M4 20V10l2-2 2 2V8h8v2l2-2 2 2v10" />
          <path d="M9.5 20v-4a2.5 2.5 0 0 1 5 0v4" />
          <path d="M3 20h18" />
        </svg>
      );
    case 'mashiach':
      return (
        <svg {...props}>
          <path d="M12 20V10" />
          <path d="M12 13c-3 0-5-2-5-4.5 3 0 5 2 5 4.5Z" />
          <path d="M12 11c2.8 0 4.8-1.8 4.8-4.2-2.8 0-4.8 1.8-4.8 4.2Z" />
          <circle cx="12" cy="4.2" r="1.3" />
        </svg>
      );
    case 'shema-koleinu':
      return (
        <svg {...props}>
          <path d="M12 18v-5" />
          <path d="M8 14a4 4 0 0 1 8 0" />
          <path d="M5 12a7 7 0 0 1 14 0" />
          <circle cx="12" cy="18.8" r="1.2" />
        </svg>
      );
    case 'retzei':
      return (
        <svg {...props}>
          <path d="M5 20v-7a7 7 0 0 1 14 0v7" />
          <path d="M12 16c1.8-1 2.5-2.6 1.5-4.2-.6-.9-1.5-1.8-1.5-2.8-.6 1-1.6 2-1.8 3.2-.3 1.5.4 3 1.8 3.8Z" />
          <path d="M3 20h18" />
        </svg>
      );
    case 'modim':
      return (
        <svg {...props}>
          <circle cx="15.8" cy="7.2" r="1.9" />
          <path d="M14 9.5 9 12.2v4.3m0 0-2.8 3.5M9 16.5h3.2L14 20" />
        </svg>
      );
    case 'sim-shalom':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="7.5" />
          <path d="M8.5 12.5c2-3 4.8-3.8 7.5-3.2-.6 2.8-2.5 5-5.5 5.4" />
        </svg>
      );
    case 'closing':
      return (
        <svg {...props}>
          <path d="M6 12h12" />
          <path d="m9 9-3 3 3 3" />
          <path d="m15 9 3 3-3 3" />
          <path d="M12 5.5v1.5M12 17v1.5" />
        </svg>
      );
  }
}

/** Exact word-by-word bowing guide per Shulchan Arukh OC 113:4–7 & OC 121:1 */
export function AmidahBowSteps({
  mode,
  showNikud,
  hebrewFontClass,
  onOpenBowSource,
}: {
  mode: 'baruch' | 'modim';
  showNikud: boolean;
  hebrewFontClass: string;
  onOpenBowSource: () => void;
}) {
  const he = (s: string) => formatHebrew(s, showNikud);
  const steps =
    mode === 'baruch'
      ? [
          { word: he('בָּרוּךְ'), tr: 'Baruch', action: 'Bow forward', detail: 'Knees, spine & head together (not below belt)' },
          { word: he('אַתָּה'), tr: 'Atah', action: 'Stay bowed', detail: 'Hold the bow calmly' },
          { word: he('ה׳'), tr: 'Ado-NAI', action: 'Rise gently', detail: 'Head up first, then body' },
        ]
      : [
          { word: he('מוֹדִים'), tr: 'Modim', action: 'Bow forward', detail: 'Spine & head together (not below belt)' },
          { word: he('שֶׁאַתָּה הוּא'), tr: 'She-atah hu', action: 'Stay bowed', detail: 'Hold the bow through these words' },
          { word: he('ה׳'), tr: 'Ado-NAI', action: 'Rise gently', detail: 'Head up first, then body' },
        ];

  return (
    <div className="space-y-1.5 pt-0.5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
        {steps.map((step, i) => (
          <div
            key={i}
            className="flex items-start gap-2 rounded-lg border border-brass-500/30 bg-white/80 dark:bg-[#1C1A17] px-2.5 py-1.5"
          >
            <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brass-500/20 text-[10px] font-bold text-brass-600 dark:text-[#E2B869]">
              {i + 1}
            </span>
            <div className="min-w-0 leading-tight">
              <div className="flex flex-wrap items-baseline gap-1">
                <span className={`hebrew-text ${hebrewFontClass} text-xs font-bold text-brass-600 dark:text-[#E2B869]`} lang="he">
                  {step.word}
                </span>
                <span className="text-[10px] text-ink-500 dark:text-white/50">({step.tr})</span>
              </div>
              <div className="text-[11px] font-semibold text-ink-900 dark:text-[#F6F2EA] mt-0.5">
                {step.action}
              </div>
              <div className="text-[10px] text-ink-700 dark:text-white/60">
                {step.detail}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-end">
        <button
          type="button"
          onClick={onOpenBowSource}
          className="text-[10px] font-semibold text-brass-600 dark:text-[#E2B869] underline decoration-brass-500/40 underline-offset-2 hover:opacity-80"
        >
          Bowing sources (OC 113 · 121 · MT 5:10)
        </button>
      </div>
    </div>
  );
}

/** Opening or Closing step-by-step posture guide (3 steps back/forward + bows) */
export function AmidahPostureBanner({
  kind,
  onOpenSource,
  isAseretYemei = false,
}: {
  kind: 'opening' | 'closing';
  onOpenSource: () => void;
  isAseretYemei?: boolean;
}) {
  const isOpen = kind === 'opening';
  const steps = isOpen
    ? [
        {
          title: '3 small steps back',
          detail: 'If space allows, step back first to approach with humility (Kaf HaChayim 95:7).',
        },
        {
          title: '3 small steps forward',
          detail: 'Walk 3 steps forward into God’s presence (OC 95:1, citing Rokeach).',
        },
        {
          title: 'Feet together',
          detail: 'Place your feet side by side like one foot (OC 95:1).',
        },
        {
          title: 'Hands, eyes & whisper',
          detail: 'Right hand over left over your heart, eyes down, heart up (OC 95:2–3, 101:2).',
        },
      ]
    : [
        {
          title: 'Bow forward',
          detail: 'Begin in a single bow forward (OC 123:1).',
        },
        {
          title: '3 steps back (left foot first)',
          detail: 'Toe beside the other heel; no large or extra steps (OC 123:3–4).',
        },
        {
          title: 'Left · Right · Center',
          detail: 'Still bowed: turn left (“Oseh Shalom”), right (“Hu Ya’aseh”), then bow forward (OC 123:1).',
        },
        {
          title: 'Wait before returning',
          detail: 'In a minyan: wait until Kedusha or leader starts aloud (OC 123:2).',
        },
      ];

  return (
    <div className="no-print mb-3 rounded-xl border border-brass-500/35 bg-brass-500/[0.06] dark:bg-brass-500/10 p-3.5 space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="h-8 w-11 rounded-lg bg-brass-500/15 dark:bg-brass-500/20 flex items-center justify-center shrink-0">
            {isOpen ? (
              <svg
                viewBox="0 0 40 24"
                className="h-5 w-9 text-brass-600 dark:text-[#E2B869]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 12h14m-4-4 4 4-4 4" />
                <ellipse cx="26.5" cy="12" rx="2.4" ry="5.5" />
                <ellipse cx="32.5" cy="12" rx="2.4" ry="5.5" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 44 24"
                className="h-5 w-10 text-brass-600 dark:text-[#E2B869]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 12H4m4-4-4 4 4 4" />
                <circle cx="24" cy="12" r="2" fill="currentColor" fillOpacity="0.45" />
                <circle cx="31.5" cy="9" r="2" fill="currentColor" fillOpacity="0.7" />
                <circle cx="39" cy="12" r="2" fill="currentColor" fillOpacity="0.45" />
              </svg>
            )}
          </div>
          <div className="text-xs font-bold text-ink-900 dark:text-[#F6F2EA]">
            {isOpen
              ? 'Opening: 3 Steps Back · 3 Steps Forward · Stance'
              : 'Closing: Bow · 3 Steps Back · Left, Right, Center'}
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenSource}
          className="shrink-0 text-[11px] font-semibold text-brass-600 dark:text-[#E2B869] underline decoration-brass-500/40 underline-offset-2 hover:opacity-80"
        >
          {isOpen ? 'Sources (OC 95 · 101:2 · Kaf HaChayim · Ben Ish Hai)' : 'Sources (OC 123:1–4 · MT 5:11)'}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        {steps.map((step, i) => (
          <div
            key={i}
            className="flex items-start gap-2 rounded-lg border border-brass-500/25 bg-white/80 dark:bg-[#1C1A17] px-2.5 py-2"
          >
            <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brass-500/20 text-[10px] font-bold text-brass-600 dark:text-[#E2B869]">
              {i + 1}
            </span>
            <div className="min-w-0 leading-tight">
              <div className="text-[11px] font-bold text-ink-900 dark:text-[#F6F2EA]">
                {step.title}
              </div>
              <div className="text-[10px] text-ink-700 dark:text-white/65 mt-0.5 leading-snug">
                {step.detail}
              </div>
            </div>
          </div>
        ))}
      </div>

      {!isOpen && isAseretYemei && (
        <p className="text-[11px] text-brass-600 dark:text-[#E5C17B] leading-snug border-l-2 border-brass-500/50 pl-2">
          Ten Days of Repentance: Say “Oseh HaShalom” (“the peace”).
        </p>
      )}
    </div>
  );
}

/** 3-Act mini-map header shown at the top of Amidah when Kavana Mode is On */
export function AmidahActsMiniMap({
  open,
  onJumpToSection,
  onOpenSources,
}: {
  open: boolean;
  onJumpToSection: (sectionId: string) => void;
  onOpenSources: (key: AmidahSourceKey) => void;
}) {
  const acts: AmidahActId[] = ['praise', 'requests', 'thanks'];
  return (
    <SmoothCollapse open={open}>
      <div className="no-print pb-6">
        <div className="rounded-2xl border border-parchment-200 dark:border-white/10 bg-white/90 dark:bg-[#1C1A17] p-4 sm:p-5 shadow-sm space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-brass-600 dark:text-[#E2B869]">
              Amidah Journey · 3 Acts &amp; 4 Bows
            </h2>
            <div className="flex items-center gap-3 text-[11px]">
              <button
                type="button"
                onClick={() => onOpenSources('baruchAtah')}
                className="text-ink-700 dark:text-white/65 hover:text-brass-600 dark:hover:text-[#E2B869] underline underline-offset-2"
              >
                Baruch Atah Guide
              </button>
              <button
                type="button"
                onClick={() => onOpenSources('bowing')}
                className="text-ink-700 dark:text-white/65 hover:text-brass-600 dark:hover:text-[#E2B869] underline underline-offset-2"
              >
                Bowing Sources
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {acts.map((actId) => {
              const meta = AMIDAH_ACT_META[actId];
              const isHighlighted = actId === 'requests';
              return (
                <button
                  key={actId}
                  type="button"
                  onClick={() => onJumpToSection(meta.firstSectionId)}
                  className={`text-left rounded-xl border px-3.5 py-2.5 transition-colors ${
                    isHighlighted
                      ? 'border-brass-500/40 bg-brass-500/[0.07] dark:bg-brass-500/15 hover:bg-brass-500/15'
                      : 'border-parchment-200 dark:border-white/10 bg-parchment-50/70 dark:bg-[#141311] hover:border-brass-500/40'
                  }`}
                >
                  <div className="text-[10px] font-bold uppercase tracking-wider text-brass-600 dark:text-[#E2B869]">
                    {meta.range}
                  </div>
                  <div className="text-xs font-bold text-ink-900 dark:text-[#F6F2EA] mt-0.5">
                    {meta.title}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 text-[11px] text-ink-700 dark:text-white/65">
            <span>
              Bow <strong>only</strong> at: Avot start &amp; end · Modim start &amp; end (never on every blessing).
            </span>
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onOpenSources('bowing')}
                className="text-brass-600 dark:text-[#E2B869] underline underline-offset-2"
              >
                OC 113:1 · Bowing Rules
              </button>
              <button
                type="button"
                onClick={() => onOpenSources('generalReading')}
                className="text-ink-700 dark:text-white/65 hover:text-brass-600 dark:hover:text-[#E2B869] underline underline-offset-2"
              >
                Hebrew Reading
              </button>
            </div>
          </div>
        </div>
      </div>
    </SmoothCollapse>
  );
}

/** Graceful antique-brass SVG fallback if any generated banner image fails to load */
function FallbackActSvg({ act }: { act: AmidahActId }) {
  return (
    <svg
      viewBox="0 0 800 180"
      className="h-28 sm:h-36 w-full bg-[#FBF8F2] dark:bg-[#1E1B16] text-brass-600/60 dark:text-[#E2B869]/55"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      aria-hidden="true"
    >
      {act === 'praise' && (
        <>
          <path d="M120 155V85a45 45 0 0 1 90 0v70M230 155V85a45 45 0 0 1 90 0v70M340 155V85a60 60 0 0 1 120 0v70M480 155V85a45 45 0 0 1 90 0v70M590 155V85a45 45 0 0 1 90 0v70" />
          <path d="M400 72V22M370 76l-28-40M430 76l28-40M342 86l-45-26M458 86l45-26" strokeOpacity="0.45" />
          <path d="M90 155h620" />
        </>
      )}
      {act === 'requests' && (
        <>
          <path d="M220 140c60-20 110-70 145-95m-75 50c-18-28-5-50 18-52m-45 68c15 20 40 20 55 4" />
          <path d="M400 50c-18 28-36 52-36 74a36 36 0 0 0 72 0c0-22-18-46-36-74Z" />
          <path d="M580 140c-60-20-110-70-145-95m75 50c18-28 5-50-18-52m45 68c-15 20-40 20-55 4" />
        </>
      )}
      {act === 'thanks' && (
        <>
          <path d="M280 160V90a120 120 0 0 1 240 0v70" />
          <path d="M330 160v-58a70 70 0 0 1 140 0v58" />
          <circle cx="400" cy="108" r="14" strokeOpacity="0.7" />
          <path d="M400 84V44M374 96l-32-24M426 96l32-24M140 160h520" strokeOpacity="0.45" />
        </>
      )}
    </svg>
  );
}

/** Generated vintage brass-and-parchment banner heading each of the 3 Amidah acts */
export function AmidahActBanner({
  act,
  open,
  onOpenSources,
}: {
  act: AmidahActId;
  open: boolean;
  onOpenSources: () => void;
}) {
  const meta = AMIDAH_ACT_META[act];
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <SmoothCollapse open={open}>
      <div className="no-print mb-6 mt-2 overflow-hidden rounded-2xl border border-brass-500/30 bg-[#FBF8F2] dark:bg-[#1C1A17] shadow-sm">
        <div className="relative overflow-hidden border-b border-parchment-200/80 dark:border-white/10">
          {imgFailed ? (
            <FallbackActSvg act={act} />
          ) : (
            <img
              src={meta.bannerSrc}
              alt={meta.bannerAlt}
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="block h-28 sm:h-36 w-full object-cover object-center transition-opacity dark:opacity-85 dark:brightness-[0.88] dark:sepia-[0.1]"
            />
          )}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-white/80 dark:bg-[#1C1A17]">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-[0.13em] text-brass-600 dark:text-[#E2B869]">
                {meta.title}
              </span>
              <span className="text-[11px] text-ink-500 dark:text-white/50">
                {meta.range}
              </span>
            </div>
            <p className="text-[11px] text-ink-700 dark:text-white/65 mt-0.5">
              {meta.subtitle}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {!imgFailed && (
              <span className="text-[10px] text-ink-500 dark:text-white/45">
                AI-generated art
              </span>
            )}
            <button
              type="button"
              onClick={onOpenSources}
              className="text-[11px] text-brass-600 dark:text-[#E2B869] hover:underline underline-offset-2"
            >
              Source &amp; Art Note
            </button>
          </div>
        </div>
      </div>
    </SmoothCollapse>
  );
}

/** Pre-blessing 1-line focus card directly beneath each Amidah section header */
export function AmidahBlessingCard({
  kavana,
  open,
  season,
  amidahService = 'shacharit',
  specialDay,
  betRafePronunciation = 'v',
  onOpenSource,
}: {
  kavana: AmidahSectionKavana;
  open: boolean;
  season: SeasonOption;
  amidahService?: AmidahServiceOption;
  specialDay: SpecialDay;
  betRafePronunciation?: BetRafePronunciation;
  onOpenSource: (key: AmidahSourceKey) => void;
}) {
  const activeNotes = kavana.conditionalNotes
    ? (Object.entries(kavana.conditionalNotes) as [SegmentCondition, string][]).filter(([cond]) =>
        isConditionActive(cond, season, specialDay, amidahService),
      )
    : [];

  return (
    <SmoothCollapse open={open}>
      <div className="no-print mb-3 rounded-xl border border-brass-500/30 bg-brass-500/[0.05] dark:bg-white/[0.03] px-3.5 py-2.5 flex items-start gap-3">
        <div className="mt-0.5 h-8 w-8 rounded-lg bg-brass-500/15 dark:bg-brass-500/20 flex items-center justify-center shrink-0">
          <AmidahMotifIcon motif={kavana.motif} />
        </div>

        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-brass-600 dark:text-[#E2B869]">
                {kavana.actLabel}
              </span>
              {kavana.bowBadge && (
                <span className="inline-flex items-center rounded-full border border-brass-500/45 bg-brass-500/15 px-2 py-0.5 text-[10px] font-semibold text-ink-900 dark:text-[#F6F2EA]">
                  {kavana.bowBadge}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => onOpenSource(kavana.sourceKey)}
              className="text-[11px] font-medium text-brass-600 dark:text-[#E2B869] underline decoration-brass-500/40 underline-offset-2 hover:opacity-80"
            >
              Source
            </button>
          </div>

          <p className="text-xs sm:text-[13px] font-medium text-ink-900 dark:text-[#F6F2EA] leading-snug">
            {kavana.focusLine}
          </p>

          {activeNotes.map(([cond, note]) => (
            <p
              key={cond}
              className="text-[11px] text-brass-600 dark:text-[#E5C17B] leading-snug border-l-2 border-brass-500/50 pl-2"
            >
              {formatLabelTranslit(note, betRafePronunciation)}
            </p>
          ))}
        </div>
      </div>
    </SmoothCollapse>
  );
}

/**
 * Focused inline ribbon rendered ONLY where there is real, non-redundant kavana:
 * - Single `OC 5:1` Name reminder on Avot opening (`avot-1`)
 * - Exact word-by-word bow steps on the 4 bowing points
 * - Distinct closing-line kavanot from Seder HaYom (Hebrew PD, AI-translated)
 */
export function AmidahBaruchAtahRibbon({
  cue,
  showNikud,
  hebrewFontClass,
  onOpenNameSource,
  onOpenBowSource,
  onOpenSource,
}: {
  cue: AmidahBaruchCue;
  showNikud: boolean;
  hebrewFontClass: string;
  onOpenNameSource: () => void;
  onOpenBowSource: () => void;
  onOpenSource: (key: AmidahSourceKey) => void;
}) {
  const he = (s: string) => formatHebrew(s, showNikud);

  return (
    <div
      className={`no-print my-3 rounded-xl border px-3 py-2 space-y-2 ${
        cue.bow
          ? 'border-brass-500/55 bg-brass-500/[0.1] dark:bg-brass-500/15'
          : 'border-brass-500/30 bg-brass-500/[0.04] dark:bg-white/[0.03]'
      }`}
    >
      {(cue.showNameAnchor || cue.bowLabel) && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5 min-w-0">
            {cue.showNameAnchor && (
              <button
                type="button"
                onClick={onOpenNameSource}
                className="inline-flex flex-wrap items-center gap-1 rounded-full border border-brass-500/35 bg-white/85 dark:bg-[#1C1A17] px-2.5 py-0.5 text-[10px] sm:text-[11px] text-ink-900 dark:text-[#F1ECE2] hover:border-brass-500/70 transition-colors"
                title="Shulchan Arukh, Orach Chayim 5:1 (applies to all blessings)"
              >
                <span className={`hebrew-text ${hebrewFontClass} font-bold text-brass-600 dark:text-[#E2B869]`} lang="he">
                  {he('בָּרוּךְ אַתָּה ה׳')}
                </span>
                <span className="text-ink-500 dark:text-white/35">·</span>
                <span>Lord over all · Was, Is, Will Be</span>
                <span className="ml-1 text-[10px] text-brass-600 dark:text-[#E2B869] underline decoration-brass-500/40 underline-offset-2">
                  OC 5:1
                </span>
              </button>
            )}
            {cue.kind === 'modim-bow' && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-brass-500/45 bg-white/85 dark:bg-[#1C1A17] px-2.5 py-0.5 text-[10px] sm:text-[11px] font-semibold text-ink-900 dark:text-[#F6F2EA]">
                <span>Bow on</span>
                <span className={`hebrew-text ${hebrewFontClass} text-brass-600 dark:text-[#E2B869]`} lang="he">
                  {he('מוֹדִים')}
                </span>
                <span className="text-ink-500 dark:text-white/35">·</span>
                <span className="font-normal text-ink-700 dark:text-white/70">No “Baruch” here</span>
              </span>
            )}
          </div>

          {cue.bowLabel && (
            <span className="text-[10px] font-semibold text-brass-600 dark:text-[#E2B869] shrink-0">
              {cue.bowLabel}
            </span>
          )}
        </div>
      )}

      {cue.sederHaYomCue && cue.sederHaYomSourceKey && (
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-[11px] sm:text-xs text-ink-900 dark:text-[#F1ECE2] leading-snug">
          <p className="min-w-0 flex-1">{cue.sederHaYomCue}</p>
          <button
            type="button"
            onClick={() => onOpenSource(cue.sederHaYomSourceKey!)}
            className="shrink-0 text-[10px] font-medium text-brass-600 dark:text-[#E2B869] underline decoration-brass-500/40 underline-offset-2 hover:opacity-80"
          >
            {cue.sederHaYomRefLabel ?? 'Seder HaYom'} · Hebrew PD
          </button>
        </div>
      )}

      {cue.bow && (
        <AmidahBowSteps
          mode={cue.kind === 'baruch-atah' ? 'baruch' : 'modim'}
          showNikud={showNikud}
          hebrewFontClass={hebrewFontClass}
          onOpenBowSource={onOpenBowSource}
        />
      )}
    </div>
  );
}

export interface SplitSegmentResult {
  beforeWords: WordToken[];
  afterWords: WordToken[];
  beforeTr: string;
  afterTr: string;
  beforeEn: string;
  afterEn: string;
}

const NIKUD_RE = /[\u0591-\u05C7]/g;

/**
 * Splits a PrayerSegment right before its `בָּרוּךְ אַתָּה ה׳` phrase at render time
 * so the inline cue sits directly above it without altering underlying data or flashcards.
 * Returns null if `בָּרוּךְ` is absent or already at index 0.
 */
export function splitSegmentBeforeBaruch(segment: PrayerSegment): SplitSegmentResult | null {
  const words = segment.words;
  let splitIdx = -1;
  for (let i = 0; i < words.length - 1; i++) {
    const clean = words[i].he.replace(NIKUD_RE, '').replace(/[^א-ת]/g, '');
    const next = words[i + 1].he.replace(NIKUD_RE, '').replace(/[^א-ת]/g, '');
    if (clean === 'ברוך' && next === 'אתה') {
      splitIdx = i;
      break;
    }
  }
  if (splitIdx <= 0) return null;

  const beforeWords = words.slice(0, splitIdx);
  const afterWords = words.slice(splitIdx);

  const trSource = segment.tr ?? words.map((w) => w.tr).join(' ');
  const trMatchIdx = trSource.search(/\bBa-RUCH\s+a-TAH\b/i);
  const beforeTr =
    trMatchIdx > 0 ? trSource.slice(0, trMatchIdx).trim() : beforeWords.map((w) => w.tr).join(' ');
  const afterTr =
    trMatchIdx > 0 ? trSource.slice(trMatchIdx).trim() : afterWords.map((w) => w.tr).join(' ');

  const enMatchIdx = segment.en.search(/\bBlessed are You\b/i);
  const beforeEn = enMatchIdx > 0 ? segment.en.slice(0, enMatchIdx).trim() : '';
  const afterEn = enMatchIdx > 0 ? segment.en.slice(enMatchIdx).trim() : segment.en;

  return { beforeWords, afterWords, beforeTr, afterTr, beforeEn, afterEn };
}

/** Accessible source modal with Tier 1 CC0/PD English quotes + Option A Hebrew PD reading links */
export function AmidahSourceModal({
  sourceKey,
  onClose,
}: {
  sourceKey: AmidahSourceKey | null;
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
  const entry: AmidahSourceModalEntry = AMIDAH_SOURCE_MODALS[sourceKey];

  return createPortal(
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={entry.title}
    >
      <div
        className="w-full max-w-lg max-h-[84dvh] overflow-y-auto rounded-2xl border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] p-5 shadow-2xl space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-sm font-bold text-ink-900 dark:text-[#F6F2EA]">
            {entry.title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close source"
            className="rounded-lg p-1 text-ink-500 hover:bg-parchment-100 dark:text-white/60 dark:hover:bg-white/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {entry.items.length > 0 && (
          <div className="space-y-3">
            {entry.items.map((item, i) => (
              <div
                key={i}
                className="rounded-xl border border-parchment-200 dark:border-white/10 bg-parchment-50/70 dark:bg-white/[0.03] p-3.5 space-y-2"
              >
                {item.quoteHe && (
                  <p
                    className="hebrew-text font-he-frank text-sm sm:text-[15px] text-right text-ink-900 dark:text-[#F6F2EA] leading-relaxed"
                    lang="he"
                    dir="rtl"
                  >
                    {item.quoteHe}
                  </p>
                )}
                <blockquote className="text-xs sm:text-[13px] text-ink-900 dark:text-[#F1ECE2] leading-relaxed italic">
                  “{item.quote}”
                </blockquote>
                <div className="flex flex-wrap items-center gap-2 text-[11px]">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-brass-600 dark:text-[#E2B869] hover:underline underline-offset-2"
                  >
                    <span>{item.label}</span>
                    <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                  </a>
                  {item.aiTranslated && (
                    <span className="inline-block rounded-full bg-amber-500/15 text-amber-900 dark:text-amber-300 px-1.5 py-0.5 text-[10px] font-semibold">
                      AI-translated from Hebrew PD
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {entry.note && (
          <p className="text-[11px] text-ink-700 dark:text-white/65 leading-relaxed border-t border-parchment-200 dark:border-white/10 pt-3">
            {entry.note}
          </p>
        )}

        {entry.furtherReading && entry.furtherReading.length > 0 && (
          <div className="border-t border-parchment-200 dark:border-white/10 pt-3 space-y-2">
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-ink-500 dark:text-white/55">
              <BookOpen className="h-3.5 w-3.5 text-brass-600 dark:text-[#E2B869]" aria-hidden="true" />
              <span>Further Hebrew Reading (Public Domain)</span>
            </div>
            <ul className="space-y-2">
              {entry.furtherReading.map((link, i) => (
                <li key={i} className="text-[11px] leading-snug space-y-0.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-ink-900 dark:text-[#F1ECE2] hover:text-brass-600 dark:hover:text-[#E2B869] underline decoration-parchment-300 dark:decoration-white/25 underline-offset-2"
                    >
                      <span>{link.label}</span>
                      <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                  <p className="text-ink-500 dark:text-white/55">{link.note}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}

/**
 * Whisper-quiet single-line cue used in Focus Mode (no bordered card boxes):
 * - Single-line bow timing cue on the 4 bowing points (+ OC 5:1 link once on avot-1)
 * - 1-line Seder HaYom closing cue with a subtle left brass rule
 */
export function AmidahFocusCueLine({
  cue,
  showNikud,
  hebrewFontClass,
  onOpenNameSource,
  onOpenBowSource,
  onOpenSource,
}: {
  cue: AmidahBaruchCue;
  showNikud: boolean;
  hebrewFontClass: string;
  onOpenNameSource: () => void;
  onOpenBowSource: () => void;
  onOpenSource: (key: AmidahSourceKey) => void;
}) {
  const he = (s: string) => formatHebrew(s, showNikud);

  return (
    <div className="no-print py-1 space-y-1.5">
      {cue.bow && (
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 border-l-2 border-brass-500/65 pl-2.5 text-[11px] sm:text-xs text-ink-900 dark:text-[#F1ECE2]">
          <p className="leading-snug">
            <span className="font-semibold text-brass-600 dark:text-[#E2B869]">
              {cue.bowLabel ?? 'Bow'}:
            </span>{' '}
            {cue.kind === 'baruch-atah' ? (
              <>
                bow on{' '}
                <span className={`hebrew-text ${hebrewFontClass} font-semibold`} lang="he">
                  {he('בָּרוּךְ')}
                </span>
                {' · stay on '}
                <span className={`hebrew-text ${hebrewFontClass} font-semibold`} lang="he">
                  {he('אַתָּה')}
                </span>
                {' · rise on '}
                <span className={`hebrew-text ${hebrewFontClass} font-semibold`} lang="he">
                  {he('ה׳')}
                </span>
              </>
            ) : (
              <>
                bow on{' '}
                <span className={`hebrew-text ${hebrewFontClass} font-semibold`} lang="he">
                  {he('מוֹדִים')}
                </span>
                {' (no Baruch) · stay on '}
                <span className={`hebrew-text ${hebrewFontClass} font-semibold`} lang="he">
                  {he('שֶׁאַתָּה הוּא')}
                </span>
                {' · rise on '}
                <span className={`hebrew-text ${hebrewFontClass} font-semibold`} lang="he">
                  {he('ה׳')}
                </span>
              </>
            )}
          </p>
          <div className="flex items-center gap-2.5 shrink-0 text-[10px]">
            {cue.showNameAnchor && (
              <button
                type="button"
                onClick={onOpenNameSource}
                className="text-brass-600 dark:text-[#E2B869] underline decoration-brass-500/40 underline-offset-2 hover:opacity-80"
              >
                OC 5:1
              </button>
            )}
            <button
              type="button"
              onClick={onOpenBowSource}
              className="text-brass-600 dark:text-[#E2B869] underline decoration-brass-500/40 underline-offset-2 hover:opacity-80"
            >
              OC 113
            </button>
          </div>
        </div>
      )}

      {cue.sederHaYomCue && cue.sederHaYomSourceKey && (
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 border-l-2 border-brass-500/35 pl-2.5 text-[11px] sm:text-xs text-ink-700 dark:text-white/70 italic">
          <p className="min-w-0 flex-1 leading-snug">{cue.sederHaYomCue}</p>
          <button
            type="button"
            onClick={() => onOpenSource(cue.sederHaYomSourceKey!)}
            className="shrink-0 not-italic text-[10px] text-brass-600 dark:text-[#E2B869] underline decoration-brass-500/40 underline-offset-2 hover:opacity-80"
          >
            {cue.sederHaYomRefLabel ?? 'Seder HaYom'}
          </button>
        </div>
      )}
    </div>
  );
}

/** Quiet, unboxed posture steps used inside Focus Mode for Opening and Closing */
function AmidahFocusPostureSteps({
  kind,
  isAseretYemei,
  onOpenSource,
}: {
  kind: 'opening' | 'closing';
  isAseretYemei: boolean;
  onOpenSource: () => void;
}) {
  const isOpen = kind === 'opening';
  const steps = isOpen
    ? [
        '3 small steps back (if space allows — Kaf HaChayim 95:7).',
        '3 small steps forward into God’s presence (OC 95:1).',
        'Feet together side by side, right hand over left over your heart (OC 95:1–3).',
        'Eyes softly downward, heart upward, whisper calmly (OC 95:2, 101:2).',
      ]
    : [
        'Bow forward once (OC 123:1).',
        'Take 3 small steps back, left foot first, toe beside heel (OC 123:3–4).',
        'Still bowed: turn left (“Oseh Shalom”), right (“Hu Ya’aseh”), then center (OC 123:1).',
        'In a minyan, wait until Kedusha or leader starts aloud before returning (OC 123:2).',
      ];

  return (
    <div className="no-print space-y-2 pb-4 border-b border-parchment-200/70 dark:border-white/10">
      <ol className="space-y-1.5 text-xs text-ink-700 dark:text-white/75 leading-snug">
        {steps.map((text, idx) => (
          <li key={idx} className="flex items-start gap-2.5">
            <span className="mt-0.5 text-[10px] font-bold text-brass-600 dark:text-[#E2B869] tabular-nums shrink-0">
              {idx + 1}.
            </span>
            <span>{text}</span>
          </li>
        ))}
      </ol>
      {!isOpen && isAseretYemei && (
        <p className="border-l-2 border-brass-500/50 pl-2.5 text-[11px] text-brass-600 dark:text-[#E5C17B]">
          Ten Days of Repentance: Say “Oseh HaShalom” (“the peace”).
        </p>
      )}
      <button
        type="button"
        onClick={onOpenSource}
        className="text-[10px] text-brass-600 dark:text-[#E2B869] underline decoration-brass-500/40 underline-offset-2 hover:opacity-80"
      >
        {isOpen ? 'Sources (OC 95 · 101:2 · Kaf HaChayim · Ben Ish Hai)' : 'Sources (OC 123:1–4 · MT 5:11)'}
      </button>
    </div>
  );
}

/**
 * Serene, uncluttered single-blessing Focus Mode:
 * - Lives directly on the parchment canvas (no nested card shells)
 * - Bespoke non-figurative animated brass SVGs for the first 3 blessings (Avot, Gevurot, Kedushat HaShem)
 * - Instant scroll reset to top + soft crossfade on Next/Prev so gaze stays calmly anchored
 * - Minimal sticky bottom pill (`‹ Prev · 1 / 21 · Next ›`) always within thumb reach
 */
export function AmidahFocusView({
  sections,
  activeIndex,
  onChangeIndex,
  season,
  amidahService = 'shacharit',
  specialDay,
  hebrewFontClass,
  showNikud,
  betRafePronunciation = 'v',
  isControlsDisabled,
  seasonBarOpen,
  seasonLabel,
  onToggleSeasonBar,
  onOpenSource,
  renderSegmentBlock,
  timerTopButton,
  timerOpeningLine,
  timerClosingLine,
}: {
  sections: PrayerSection[];
  activeIndex: number;
  onChangeIndex: (index: number) => void;
  season: SeasonOption;
  amidahService?: AmidahServiceOption;
  specialDay: SpecialDay;
  hebrewFontClass: string;
  showNikud: boolean;
  betRafePronunciation?: BetRafePronunciation;
  isControlsDisabled: boolean;
  seasonBarOpen: boolean;
  seasonLabel: string;
  onToggleSeasonBar: () => void;
  onOpenSource: (key: AmidahSourceKey) => void;
  renderSegmentBlock: (segment: PrayerSegment) => ReactNode;
  timerTopButton?: ReactNode;
  timerOpeningLine?: ReactNode;
  timerClosingLine?: ReactNode;
}) {
  const [browseOpen, setBrowseOpen] = useState(false);
  const [motionOn, setMotionOn] = useState(true);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const stripActiveRef = useRef<HTMLButtonElement | null>(null);

  const total = sections.length;
  const safeIndex = Math.max(0, Math.min(activeIndex, total - 1));
  const section = sections[safeIndex];
  const kavana = section ? AMIDAH_SECTION_KAVANA[section.id] : undefined;

  const goTo = (next: number) => {
    const clamped = Math.max(0, Math.min(next, total - 1));
    if (clamped === safeIndex) return;
    onChangeIndex(clamped);
    // Instant reset avoids dizzy smooth-scrolling; the fade-in keeps focus anchored calmly at the top
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  useEffect(() => {
    if (browseOpen) {
      stripActiveRef.current?.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  }, [browseOpen, safeIndex]);

  useEffect(() => {
    if (isControlsDisabled) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'ArrowRight' && safeIndex < total - 1) {
        e.preventDefault();
        goTo(safeIndex + 1);
      } else if (e.key === 'ArrowLeft' && safeIndex > 0) {
        e.preventDefault();
        goTo(safeIndex - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (!section || !kavana) return null;

  const visibleSegments = section.segments.filter((segment) =>
    isConditionActive(segment.when, season, specialDay, amidahService),
  );
  const activeNotes = kavana.conditionalNotes
    ? (Object.entries(kavana.conditionalNotes) as [SegmentCondition, string][]).filter(([cond]) =>
        isConditionActive(cond, season, specialDay, amidahService),
      )
    : [];

  const blessingStartIdx = sections.findIndex((s) => s.id === 'avot');
  const isOpening = section.id === 'amidah-opening';
  const isClosing = section.id === 'amidah-closing';
  const blessingNum =
    !isOpening && !isClosing && blessingStartIdx >= 0 ? safeIndex - blessingStartIdx + 1 : null;
  const totalBlessings = Math.max(
    1,
    sections.filter((s) => s.id !== 'amidah-opening' && s.id !== 'amidah-closing').length,
  );
  const progressPct = total > 1 ? ((safeIndex + 1) / total) * 100 : 100;

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    const t = e.touches[0];
    if (!t) return;
    touchStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    const t = e.changedTouches[0];
    if (!start || !t) return;
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.7) {
      if (dx < 0 && safeIndex < total - 1) goTo(safeIndex + 1);
      if (dx > 0 && safeIndex > 0) goTo(safeIndex - 1);
    }
  };

  return (
    <div className="no-print mx-auto max-w-2xl pb-6 space-y-5">
      {/* Ultra-slim top row */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2 text-[11px] text-ink-500 dark:text-white/55">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="font-semibold uppercase tracking-[0.12em] text-brass-600 dark:text-[#E2B869] truncate">
              {kavana.actLabel}
            </span>
            {!isOpening && !isClosing && blessingNum && (
              <span className="shrink-0 tabular-nums">
                · {blessingNum}/{totalBlessings}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {timerTopButton}
            <button
              type="button"
              aria-pressed={motionOn}
              onClick={() => setMotionOn((v) => !v)}
              className={`py-1.5 px-1.5 touch-manipulation hover:text-brass-600 dark:hover:text-[#E2B869] transition-colors ${
                motionOn ? 'text-brass-600 dark:text-[#E2B869]' : ''
              }`}
            >
              Motion: {motionOn ? 'On' : 'Off'}
            </button>

            <button
              type="button"
              onClick={onToggleSeasonBar}
              aria-expanded={seasonBarOpen}
              className={`inline-flex items-center gap-1 py-1.5 px-1.5 touch-manipulation hover:text-brass-600 dark:hover:text-[#E2B869] transition-colors ${
                seasonBarOpen ? 'text-brass-600 dark:text-[#E2B869] font-semibold' : ''
              }`}
            >
              <SlidersHorizontal className="h-3 w-3 shrink-0" />
              <span className="max-w-[7rem] truncate">{seasonLabel}</span>
            </button>

            <button
              type="button"
              onClick={() => setBrowseOpen((v) => !v)}
              aria-expanded={browseOpen}
              className={`inline-flex items-center gap-1 py-1.5 px-1.5 touch-manipulation hover:text-brass-600 dark:hover:text-[#E2B869] transition-colors ${
                browseOpen ? 'text-brass-600 dark:text-[#E2B869] font-semibold' : ''
              }`}
            >
              <LayoutGrid className="h-3 w-3 shrink-0" />
              <span>All {total}</span>
            </button>
          </div>
        </div>

        <div className="h-px w-full bg-parchment-200 dark:bg-white/10 overflow-hidden">
          <div
            className="h-full bg-brass-500 transition-[width] duration-300 ease-out"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Collapsible compact jump strip */}
      <SmoothCollapse open={browseOpen}>
        <div
          className="flex gap-2 overflow-x-auto pb-2 snap-x snap-mandatory"
          role="listbox"
          aria-label="Browse all Amidah cards"
        >
          {sections.map((sec, idx) => {
            const secKavana = AMIDAH_SECTION_KAVANA[sec.id];
            if (!secKavana) return null;
            const isCurrent = idx === safeIndex;
            return (
              <button
                key={sec.id}
                ref={isCurrent ? stripActiveRef : null}
                type="button"
                role="option"
                aria-selected={isCurrent}
                onClick={() => {
                  goTo(idx);
                  setBrowseOpen(false);
                }}
                className={`snap-center shrink-0 flex flex-col items-center gap-1 rounded-xl px-3 py-2 text-center transition-colors ${
                  isCurrent
                    ? 'bg-brass-500/15 text-ink-900 dark:text-[#F6F2EA] font-semibold'
                    : 'text-ink-700 dark:text-white/65 hover:bg-parchment-100 dark:hover:bg-white/5'
                }`}
              >
                <AmidahMotifIcon
                  motif={secKavana.motif}
                  className="h-4 w-4 text-brass-600 dark:text-[#E2B869]"
                />
                <span className="text-[10px] whitespace-nowrap">
                  {formatLabelTranslit(sec.shortLabel ?? sec.titleEn, betRafePronunciation)}
                </span>
              </button>
            );
          })}
        </div>
      </SmoothCollapse>

      {/* Open, box-free focus stage (keyed to replay fade + SVG animation smoothly) */}
      <article
        key={section.id}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        aria-live="polite"
        className="animate-amidah-focus-enter space-y-6 pt-2"
      >
        {/* Centered animated emblem + title + 1-line kavana */}
        <header className="flex flex-col items-center text-center space-y-3 pb-5 border-b border-parchment-200/80 dark:border-white/10">
          <AmidahAnimatedEmblem
            sectionId={section.id}
            season={season}
            specialDay={specialDay}
            motionOn={motionOn}
          />

          <div className="space-y-1">
            <h2
              className={`hebrew-text ${hebrewFontClass} text-2xl sm:text-3xl text-ink-900 dark:text-[#F6F2EA] leading-tight`}
              lang="he"
            >
              {formatHebrew(section.titleHe, showNikud)}
            </h2>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brass-600 dark:text-[#E2B869]">
              {formatLabelTranslit(section.titleEn, betRafePronunciation)}
            </p>
          </div>

          <p className="max-w-lg text-sm text-ink-700 dark:text-white/80 leading-relaxed">
            {kavana.focusLine}{' '}
            <button
              type="button"
              onClick={() => onOpenSource(kavana.sourceKey)}
              className="text-[11px] font-medium text-brass-600 dark:text-[#E2B869] underline decoration-brass-500/40 underline-offset-2 hover:opacity-80 whitespace-nowrap"
            >
              Source
            </button>
          </p>

          {activeNotes.map(([cond, note]) => (
            <p
              key={cond}
              className="max-w-lg text-xs text-brass-600 dark:text-[#E5C17B] leading-snug"
            >
              {formatLabelTranslit(note, betRafePronunciation)}
            </p>
          ))}
        </header>

        {isOpening && (
          <AmidahFocusPostureSteps
            kind="opening"
            isAseretYemei={false}
            onOpenSource={() => onOpenSource('opening')}
          />
        )}
        {isOpening && timerOpeningLine && (
          <div className="flex justify-center">{timerOpeningLine}</div>
        )}

        {/* Clean prayer text */}
        <div className="space-y-5">
          {visibleSegments.map((segment) => {
            const isClosingStepsSegment =
              segment.id === 'oseh-shalom-regular' || segment.id === 'oseh-shalom-aseret';
            return (
              <div key={segment.id} className="space-y-3">
                {isClosingStepsSegment && (
                  <AmidahFocusPostureSteps
                    kind="closing"
                    isAseretYemei={specialDay === 'aseret-yemei'}
                    onOpenSource={() => onOpenSource('closingSteps')}
                  />
                )}
                {segment.badge && (
                  <div className="inline-flex items-center rounded-full bg-brass-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-brass-600 dark:text-[#E5C17B]">
                    {segment.badge}
                  </div>
                )}
                {renderSegmentBlock(segment)}
              </div>
            );
          })}
        </div>
        {isClosing && timerClosingLine && (
          <div className="pt-4 border-t border-parchment-200/70 dark:border-white/10">
            {timerClosingLine}
          </div>
        )}
      </article>

      {/* Generous, thumb-friendly sticky bottom bar so Next never takes aiming while praying */}
      <div
        className="sticky z-20 flex justify-center pt-5 pointer-events-none"
        style={{ bottom: 'max(1rem, env(safe-area-inset-bottom))' }}
      >
        <div className="pointer-events-auto flex w-full max-w-md sm:max-w-lg items-center gap-2 rounded-full border border-parchment-200 dark:border-white/15 bg-parchment-50/95 dark:bg-[#1C1A17]/95 backdrop-blur-md p-1.5 shadow-lg">
          <button
            type="button"
            onClick={() => goTo(safeIndex - 1)}
            disabled={safeIndex === 0}
            aria-label="Previous blessing"
            className="inline-flex min-h-[48px] min-w-[5.25rem] items-center justify-center gap-1.5 rounded-full px-4 py-3 text-sm font-semibold text-ink-900 dark:text-[#F6F2EA] touch-manipulation hover:bg-parchment-200/65 dark:hover:bg-white/10 active:scale-[0.98] disabled:opacity-30 disabled:pointer-events-none transition-all"
          >
            <ChevronLeft className="h-5 w-5 shrink-0" />
            <span>Prev</span>
          </button>

          <span className="px-1.5 text-xs font-medium text-ink-500 dark:text-white/55 tabular-nums shrink-0">
            {safeIndex + 1} / {total}
          </span>

          <button
            type="button"
            onClick={() => goTo(safeIndex + 1)}
            disabled={safeIndex === total - 1}
            aria-label="Next blessing"
            className="flex-1 inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-full bg-brass-500/20 dark:bg-brass-500/25 px-6 py-3 text-sm font-semibold text-ink-900 dark:text-[#F6F2EA] touch-manipulation hover:bg-brass-500/30 active:scale-[0.98] disabled:opacity-30 disabled:pointer-events-none transition-all"
          >
            <span>{safeIndex < total - 1 ? 'Next' : 'Done'}</span>
            <ChevronRight className="h-5 w-5 shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
}
