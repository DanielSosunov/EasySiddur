import { BarChart3, BookOpen, ChevronDown, Coffee, Database, ExternalLink, FastForward, Gamepad2, GraduationCap, HeartHandshake, Languages, LayoutGrid, ListOrdered, Map as MapIcon, Menu, MessageCircleHeart, RotateCcw, ScrollText, SlidersHorizontal, Volume2, VolumeX, X } from 'lucide-react';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { GEMARA_LESSONS } from '../data/gemara/lessons';
import { getNusachMeta, NUSACH_OPTIONS, PRAYER_OPTIONS } from '../data/metadata';
import { isPrayerAvailable } from '../data/prayers';
import type { NusachId, PrayerId, ReaderSettings } from '../types/prayer';

export type AppView = 'pray' | 'study' | 'game-amidah' | 'alef-bet' | 'gemara' | 'hitbodedut' | 'stats' | 'settings' | 'export-data';
export type AmidahViewMode = 'map' | 'list' | 'order';

export interface GemaraTopBarControls {
  pageDone: boolean;
  showHebrew: boolean;
  soundOn: boolean;
  onSkip: () => void;
  onReplay: () => void;
  onToggleHebrew: () => void;
  onToggleSound: () => void;
}

interface TopBarProps {
  settings: ReaderSettings;
  activeView: AppView;
  activeGemaraSlug?: string | null;
  activeGemaraTitle?: string;
  gemaraControls?: GemaraTopBarControls;
  amidahViewMode?: AmidahViewMode;
  isShemaCosmic?: boolean;
  onChangeAmidahViewMode?: (mode: AmidahViewMode) => void;
  onChangeView: (view: AppView) => void;
  onOpenGemaraLibrary?: () => void;
  onSelectGemaraLesson?: (slug: string) => void;
  onSelectPrayer: (prayer: PrayerId) => void;
  onSelectNusach: (nusach: NusachId) => void;
}

const DEFAULT_LABEL_FONT_PX = 14;
const MIN_LABEL_FONT_PX = 10;

export function TopBar({
  settings,
  activeView,
  activeGemaraSlug,
  activeGemaraTitle,
  gemaraControls,
  amidahViewMode = 'map',
  isShemaCosmic = false,
  onChangeAmidahViewMode,
  onChangeView,
  onOpenGemaraLibrary,
  onSelectGemaraLesson,
  onSelectPrayer,
  onSelectNusach,
}: TopBarProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [gemaraOpen, setGemaraOpen] = useState(activeView === 'gemara');
  const [labelFontPx, setLabelFontPx] = useState(DEFAULT_LABEL_FONT_PX);

  useEffect(() => {
    if (activeView === 'gemara') setGemaraOpen(true);
  }, [activeView]);

  const headerRef = useRef<HTMLDivElement>(null);
  const nusachLabelRef = useRef<HTMLSpanElement>(null);

  const activeNusach = getNusachMeta(settings.nusach);

  useLayoutEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const fitLabels = () => {
      const nusachEl = nusachLabelRef.current;
      if (!nusachEl) return;

      let size = DEFAULT_LABEL_FONT_PX;
      nusachEl.style.fontSize = `${size}px`;

      while (size > MIN_LABEL_FONT_PX && nusachEl.scrollWidth > nusachEl.clientWidth) {
        size -= 1;
        nusachEl.style.fontSize = `${size}px`;
      }

      setLabelFontPx(size);
    };

    fitLabels();

    const observer = new ResizeObserver(fitLabels);
    observer.observe(header);
    return () => observer.disconnect();
  }, [activeNusach.label]);

  useEffect(() => {
    if (!sidebarOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [sidebarOpen]);

  const isKavana = activeView === 'hitbodedut';
  const isGemara = activeView === 'gemara';
  const useCosmicPalette = isKavana || isShemaCosmic;
  const showAmidahTopToggle = activeView === 'game-amidah';

  return (
    <header
      className={`no-print transition-colors duration-700 ease-in-out ${
        isKavana
          ? 'bg-transparent'
          : showAmidahTopToggle
            ? amidahViewMode === 'map'
              ? 'bg-parchment-50/90 dark:bg-[#141311]/90 backdrop-blur-md'
              : 'border-b border-parchment-200 dark:border-white/10 bg-parchment-50/95 dark:bg-[#141311]/95 backdrop-blur-md'
            : isShemaCosmic
              ? 'border-b border-[#D4AF37]/20 bg-[#070912]/80 backdrop-blur-md'
              : 'border-b border-parchment-200 dark:border-white/10 bg-parchment-50/95 dark:bg-[#141311]/95 backdrop-blur-md'
      }`}
    >
      <div
        ref={headerRef}
        className={`mx-auto flex items-center justify-between gap-2.5 sm:gap-3 ${
          showAmidahTopToggle ? 'max-w-5xl px-3 sm:px-4 py-2.5' : 'max-w-4xl px-4 py-3'
        }`}
      >
        {/* Left: Menu Button (+ Map/List/Order in Game Amidah, or Nusach otherwise) */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className={`h-9 w-9 shrink-0 rounded-xl border flex items-center justify-center transition-colors duration-700 ease-in-out ${
              useCosmicPalette
                ? 'border-white/15 bg-white/5 text-[#F4EFE6] hover:bg-white/10'
                : 'border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] text-ink-900 dark:text-[#F1ECE2] hover:bg-parchment-100 dark:hover:bg-white/10'
            }`}
            aria-label="Open navigation menu"
            aria-expanded={sidebarOpen}
          >
            <Menu className="h-4 w-4" />
          </button>

          {showAmidahTopToggle ? (
            <div
              role="group"
              aria-label="Amidah view mode"
              className="inline-flex items-center gap-0.5 rounded-xl border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] p-0.5 shadow-sm shrink-0"
            >
              <button
                type="button"
                onClick={() => onChangeAmidahViewMode?.('map')}
                className={`inline-flex items-center gap-1 sm:gap-1.5 rounded-lg px-2 sm:px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                  amidahViewMode === 'map'
                    ? 'bg-ink-900 text-parchment-50 dark:bg-brass-500 dark:text-[#1C1A17]'
                    : 'text-ink-600 dark:text-white/75 hover:bg-parchment-100 dark:hover:bg-white/10'
                }`}
              >
                <MapIcon className="h-3.5 w-3.5 shrink-0" />
                <span>Map</span>
              </button>
              <button
                type="button"
                onClick={() => onChangeAmidahViewMode?.('list')}
                className={`inline-flex items-center gap-1 sm:gap-1.5 rounded-lg px-2 sm:px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                  amidahViewMode === 'list'
                    ? 'bg-ink-900 text-parchment-50 dark:bg-brass-500 dark:text-[#1C1A17]'
                    : 'text-ink-600 dark:text-white/75 hover:bg-parchment-100 dark:hover:bg-white/10'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5 shrink-0" />
                <span>List</span>
              </button>
              <button
                type="button"
                onClick={() => onChangeAmidahViewMode?.('order')}
                className={`inline-flex items-center gap-1 sm:gap-1.5 rounded-lg px-2 sm:px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                  amidahViewMode === 'order'
                    ? 'bg-ink-900 text-parchment-50 dark:bg-brass-500 dark:text-[#1C1A17]'
                    : 'text-ink-600 dark:text-white/75 hover:bg-parchment-100 dark:hover:bg-white/10'
                }`}
              >
                <ListOrdered className="h-3.5 w-3.5 shrink-0" />
                <span>Order</span>
              </button>
            </div>
          ) : isGemara ? (
            <div className="min-w-0 px-1 py-0.5">
              {activeGemaraSlug ? (
                <>
                  <button
                    type="button"
                    onClick={() => onOpenGemaraLibrary?.()}
                    className="block text-[11px] uppercase tracking-wider font-medium leading-none text-brass-600 dark:text-[#E2B869] hover:underline underline-offset-2"
                    title="Back to all Gemara lessons"
                  >
                    &larr; Lessons in Gemara
                  </button>
                  <div className="text-sm font-semibold text-ink-900 dark:text-[#F1ECE2] truncate mt-0.5">
                    {activeGemaraTitle ?? 'Lessons in Gemara'}
                  </div>
                </>
              ) : (
                <>
                  <div className="text-[11px] uppercase tracking-wider font-medium leading-none text-brass-600 dark:text-[#E2B869]">
                    Easy Siddur
                  </div>
                  <div className="text-sm font-semibold text-ink-900 dark:text-[#F1ECE2] truncate mt-0.5">
                    Lessons in Gemara
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="relative min-w-0">
              <div className="max-w-full flex items-center gap-1.5 rounded-lg px-2 py-1 text-left">
                <div className="min-w-0">
                  <div
                    className={`text-[11px] uppercase tracking-wider font-medium leading-none transition-colors duration-700 ease-in-out ${
                      useCosmicPalette ? 'text-[#E5C158]' : 'text-brass-600 dark:text-brass-500'
                    }`}
                  >
                    Nusach
                  </div>
                  <div
                    className={`flex items-center gap-1.5 font-semibold min-w-0 transition-colors duration-700 ease-in-out ${
                      useCosmicPalette ? 'text-[#FAF6EE]' : 'text-ink-900 dark:text-[#F1ECE2]'
                    }`}
                  >
                    <span
                      ref={nusachLabelRef}
                      style={{ fontSize: `${labelFontPx}px` }}
                      className="truncate"
                    >
                      {activeNusach.label}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right: Nusach in Game Amidah, or Logo in normal views */}
        {showAmidahTopToggle ? (
          <div className="text-right min-w-0">
            <div className="text-[10px] uppercase tracking-wider font-medium text-brass-600 dark:text-brass-500 leading-none">
              Nusach
            </div>
            <div className="text-xs sm:text-sm font-semibold text-ink-900 dark:text-[#F1ECE2] truncate mt-0.5">
              {activeNusach.label}
            </div>
          </div>
        ) : isGemara && gemaraControls ? (
          <div className="flex items-center gap-1.5 shrink-0">
            {!gemaraControls.pageDone ? (
              <button
                type="button"
                onClick={gemaraControls.onSkip}
                className="h-8 px-2 sm:px-2.5 shrink-0 rounded-xl border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] text-ink-900 dark:text-[#F1ECE2] hover:bg-parchment-100 dark:hover:bg-white/10 inline-flex items-center gap-1 text-xs font-semibold transition-colors"
                aria-label="Skip animation"
                title="Show full page immediately"
              >
                <FastForward className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Skip</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={gemaraControls.onReplay}
                className="h-8 px-2 sm:px-2.5 shrink-0 rounded-xl border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] text-ink-900 dark:text-[#F1ECE2] hover:bg-parchment-100 dark:hover:bg-white/10 inline-flex items-center gap-1 text-xs font-semibold transition-colors"
                aria-label="Replay animation"
                title="Replay this page's animation"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Replay</span>
              </button>
            )}

            <button
              type="button"
              onClick={gemaraControls.onToggleHebrew}
              aria-pressed={gemaraControls.showHebrew}
              aria-label={gemaraControls.showHebrew ? 'Hide Hebrew text' : 'Show Hebrew text'}
              title="Toggle optional Aramaic/Hebrew source text"
              className={`h-8 px-2 shrink-0 rounded-xl border inline-flex items-center gap-1 text-[11px] font-semibold transition-colors ${
                gemaraControls.showHebrew
                  ? 'border-brass-500 bg-brass-500/15 text-brass-600 dark:text-[#E2B869]'
                  : 'border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] text-ink-700 dark:text-white/75 hover:bg-parchment-100 dark:hover:bg-white/10'
              }`}
            >
              <Languages className="h-3.5 w-3.5" />
              <span>HE</span>
            </button>

            <button
              type="button"
              onClick={gemaraControls.onToggleSound}
              aria-pressed={gemaraControls.soundOn}
              aria-label={gemaraControls.soundOn ? 'Mute sound effects' : 'Enable sound effects'}
              title={gemaraControls.soundOn ? 'Sound on' : 'Sound off'}
              className={`h-8 w-8 shrink-0 rounded-xl border inline-flex items-center justify-center transition-colors ${
                gemaraControls.soundOn
                  ? 'border-brass-500/50 bg-brass-500/10 text-brass-600 dark:text-[#E2B869]'
                  : 'border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] text-ink-500 dark:text-white/50 hover:bg-parchment-100 dark:hover:bg-white/10'
              }`}
            >
              {gemaraControls.soundOn ? (
                <Volume2 className="h-3.5 w-3.5" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        ) : (
          !isKavana && !isGemara && (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onChangeView(activeView === 'settings' ? 'pray' : 'settings')}
                className={`h-9 w-9 shrink-0 rounded-xl border flex items-center justify-center transition-colors duration-700 ease-in-out ${
                  activeView === 'settings'
                    ? 'border-brass-500 bg-brass-500/15 text-brass-600 dark:text-[#E2B869]'
                    : isShemaCosmic
                      ? 'border-white/15 bg-white/5 text-[#F4EFE6] hover:bg-white/10'
                      : 'border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] text-ink-900 dark:text-[#F1ECE2] hover:bg-parchment-100 dark:hover:bg-white/10'
                }`}
                aria-label={activeView === 'settings' ? 'Close settings' : 'Open settings'}
                aria-pressed={activeView === 'settings'}
                title={activeView === 'settings' ? 'Back to Reader' : 'Settings'}
              >
                <SlidersHorizontal className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onChangeView('pray')}
                className={`h-9 w-9 shrink-0 rounded-xl flex items-center justify-center shadow-sm transition-colors duration-700 ease-in-out ${
                  isShemaCosmic
                    ? 'bg-[#D4AF37] text-[#070912] hover:bg-[#E5C158]'
                    : 'bg-ink-900 dark:bg-brass-500 text-parchment-50 hover:opacity-90'
                }`}
                aria-label="Easy Siddur Home"
                title="Easy Siddur"
              >
                <BookOpen className="h-4 w-4" strokeWidth={1.9} />
              </button>
            </div>
          )
        )}
      </div>

      {/* Left Slide-Over Sidebar */}
      {sidebarOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex bg-black/50 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <nav
              className="w-72 max-w-[82vw] h-full bg-white dark:bg-[#1C1A17] border-r border-parchment-200 dark:border-white/15 shadow-2xl flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-4 py-3.5 border-b border-parchment-200 dark:border-white/10">
                <div className="flex items-center gap-2.5">
                  <img
                    src="/logo.svg"
                    alt="EasySiddur"
                    className="h-9 w-9 shrink-0 dark:rounded-[22%] dark:border dark:border-white/15"
                  />
                  <span className="text-sm font-semibold text-ink-900 dark:text-[#F1ECE2]">
                    Easy Siddur
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  className="h-8 w-8 flex items-center justify-center rounded-lg text-ink-500 dark:text-white/60 hover:bg-parchment-100 dark:hover:bg-white/10"
                  aria-label="Close navigation menu"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-3 space-y-1 flex-1 overflow-y-auto">
                <a
                  href="https://buymeacoffee.com/easysiddur"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setSidebarOpen(false)}
                  className="w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold bg-[#FFDD00] text-[#0D0C22] hover:bg-[#f5d400] shadow-sm transition-colors"
                >
                  <Coffee className="h-4 w-4 shrink-0" />
                  <span>Buy me a coffee</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-60 ml-auto shrink-0" aria-hidden="true" />
                </a>

                <div className="my-2 border-t border-parchment-200 dark:border-white/10" />

                <div className="px-3 pt-1 pb-1.5 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-brass-600 dark:text-[#E2B869]">
                    Nusach
                  </span>
                </div>
                <div
                  className="mx-1 mb-2 grid grid-cols-2 gap-1 rounded-xl bg-parchment-100 dark:bg-white/10 p-1"
                  role="group"
                  aria-label="Switch nusach"
                >
                  {NUSACH_OPTIONS.map((opt) => {
                    const active = settings.nusach === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onSelectNusach(opt.id)}
                        className={`rounded-lg px-2 py-1.5 text-[11px] font-semibold transition-all truncate ${
                          active
                            ? 'bg-white dark:bg-[#2A2621] text-ink-900 dark:text-white shadow-sm'
                            : 'text-ink-600 dark:text-white/65 hover:text-ink-900 dark:hover:text-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                <div className="px-3 pt-1 pb-1 text-[11px] font-bold uppercase tracking-[0.14em] text-brass-600 dark:text-[#E2B869]">
                  Prayers
                </div>

                {PRAYER_OPTIONS.map((p) => {
                  const isAvailable = p.available && isPrayerAvailable(settings.nusach, p.id);
                  const isActive = activeView === 'pray' && settings.prayer === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      disabled={!isAvailable}
                      onClick={() => {
                        if (!isAvailable) return;
                        onSelectPrayer(p.id);
                        setSidebarOpen(false);
                      }}
                      className={`w-full flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-ink-900 text-parchment-50 dark:bg-brass-500 dark:text-white'
                          : isAvailable
                            ? 'text-ink-800 dark:text-[#F1ECE2] hover:bg-parchment-100 dark:hover:bg-white/10'
                            : 'opacity-55 cursor-not-allowed text-ink-500 dark:text-white/40'
                      }`}
                    >
                      <span className="flex items-center gap-1.5 min-w-0">
                        <span className="truncate">{p.label}</span>
                        {!isAvailable && (
                          <span className="shrink-0 rounded-full bg-parchment-200/80 dark:bg-white/10 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-ink-500 dark:text-white/50">
                            Soon
                          </span>
                        )}
                      </span>
                      <span
                        className={`hebrew-text font-he-frank text-sm shrink-0 ${
                          isActive ? 'text-white/85' : 'text-ink-500 dark:text-white/55'
                        }`}
                        lang="he"
                      >
                        {p.hebrewLabel}
                      </span>
                    </button>
                  );
                })}

                {settings.nusach !== 'edot-hamizrach' &&
                  PRAYER_OPTIONS.some((p) => p.available && !isPrayerAvailable(settings.nusach, p.id)) && (
                    <p className="px-3 pt-1 pb-0.5 text-[11px] leading-snug text-ink-500 dark:text-white/50">
                      Switch to{' '}
                      <button
                        type="button"
                        onClick={() => onSelectNusach('edot-hamizrach')}
                        className="font-semibold text-brass-600 dark:text-[#E2B869] underline underline-offset-2 hover:opacity-80"
                      >
                        Edot HaMizrach
                      </button>{' '}
                      above to open all 5 prayers.
                    </p>
                  )}

                <div className="my-2 border-t border-parchment-200 dark:border-white/10" />

                <button
                  type="button"
                  onClick={() => {
                    onChangeView('study');
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                    activeView === 'study'
                      ? 'bg-ink-900 text-parchment-50 dark:bg-brass-500 dark:text-white'
                      : 'text-ink-800 dark:text-[#F1ECE2] hover:bg-parchment-100 dark:hover:bg-white/10'
                  }`}
                >
                  <GraduationCap className="h-4 w-4" />
                  <span>Study</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onChangeView('game-amidah');
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                    activeView === 'game-amidah'
                      ? 'bg-ink-900 text-parchment-50 dark:bg-brass-500 dark:text-white'
                      : 'text-ink-800 dark:text-[#F1ECE2] hover:bg-parchment-100 dark:hover:bg-white/10'
                  }`}
                >
                  <Gamepad2 className="h-4 w-4 shrink-0" />
                  <span>Game - Amidah</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onChangeView('alef-bet');
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                    activeView === 'alef-bet'
                      ? 'bg-ink-900 text-parchment-50 dark:bg-brass-500 dark:text-white'
                      : 'text-ink-800 dark:text-[#F1ECE2] hover:bg-parchment-100 dark:hover:bg-white/10'
                  }`}
                >
                  <Languages className="h-4 w-4 shrink-0" />
                  <span>Learn the Hebrew Alphabet</span>
                </button>

                {/* Lessons in Gemara — clickable hub page + separate dropdown chevron */}
                <div>
                  <div
                    className={`w-full flex items-center rounded-xl transition-colors ${
                      activeView === 'gemara' && !activeGemaraSlug
                        ? 'bg-ink-900 text-parchment-50 dark:bg-brass-500 dark:text-white'
                        : 'text-ink-900 dark:text-[#F1ECE2] hover:bg-parchment-100 dark:hover:bg-white/10'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onOpenGemaraLibrary?.();
                        setSidebarOpen(false);
                      }}
                      className="flex-1 min-w-0 flex items-center gap-3 px-3 py-2.5 text-left text-sm font-medium"
                    >
                      <ScrollText className="h-4 w-4 shrink-0" />
                      <span className="truncate">Lessons in Gemara</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setGemaraOpen((prev) => !prev)}
                      aria-expanded={gemaraOpen}
                      aria-label={gemaraOpen ? 'Collapse Gemara lessons list' : 'Expand Gemara lessons list'}
                      className={`p-2.5 shrink-0 rounded-r-xl border-l opacity-80 hover:opacity-100 ${
                        activeView === 'gemara' && !activeGemaraSlug
                          ? 'border-white/20'
                          : 'border-parchment-200 dark:border-white/10'
                      }`}
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          gemaraOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>
                  {gemaraOpen && (
                    <div className="mt-1 ml-4 pl-3 border-l border-parchment-200 dark:border-white/15 space-y-0.5">
                      <button
                        type="button"
                        onClick={() => {
                          onOpenGemaraLibrary?.();
                          setSidebarOpen(false);
                        }}
                        className={`w-full flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-semibold transition-colors ${
                          activeView === 'gemara' && !activeGemaraSlug
                            ? 'text-brass-600 dark:text-[#E2B869] bg-brass-500/10 dark:bg-[#E2B869]/10'
                            : 'text-brass-600 dark:text-[#E2B869] hover:bg-parchment-100 dark:hover:bg-white/10'
                        }`}
                      >
                        <span>All lessons ({GEMARA_LESSONS.length})</span>
                        <span aria-hidden="true">&rarr;</span>
                      </button>
                      {GEMARA_LESSONS.map((lesson) => {
                        const isLessonActive =
                          activeView === 'gemara' && activeGemaraSlug === lesson.slug;
                        return (
                          <button
                            key={lesson.slug}
                            type="button"
                            onClick={() => {
                              onSelectGemaraLesson?.(lesson.slug);
                              setSidebarOpen(false);
                            }}
                            className={`w-full flex flex-col items-start gap-0.5 rounded-lg px-2.5 py-2 text-left transition-colors ${
                              isLessonActive
                                ? 'bg-ink-900 text-parchment-50 dark:bg-brass-500 dark:text-white'
                                : 'text-ink-700 dark:text-white/80 hover:bg-parchment-100 dark:hover:bg-white/10'
                            }`}
                          >
                            <span className="text-[13px] font-medium leading-snug">{lesson.title}</span>
                            <span
                              className={`text-[10px] font-semibold uppercase tracking-wider leading-none ${
                                isLessonActive ? 'text-white/75' : 'text-brass-600/85 dark:text-[#E2B869]/80'
                              }`}
                            >
                              {lesson.tractateRef}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="my-2 border-t border-parchment-200 dark:border-white/10" />

                <button
                  type="button"
                  onClick={() => {
                    onChangeView('hitbodedut');
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                    activeView === 'hitbodedut'
                      ? 'bg-ink-900 text-parchment-50 dark:bg-brass-500 dark:text-white'
                      : 'text-ink-800 dark:text-[#F1ECE2] hover:bg-parchment-100 dark:hover:bg-white/10'
                  }`}
                >
                  <MessageCircleHeart className="h-4 w-4 shrink-0" />
                  <span>Hitbodedut (Personal Prayer)</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onChangeView('stats');
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                    activeView === 'stats'
                      ? 'bg-ink-900 text-parchment-50 dark:bg-brass-500 dark:text-white'
                      : 'text-ink-800 dark:text-[#F1ECE2] hover:bg-parchment-100 dark:hover:bg-white/10'
                  }`}
                >
                  <BarChart3 className="h-4 w-4 shrink-0" />
                  <span>My Stats</span>
                </button>

                <div className="my-2 border-t border-parchment-200 dark:border-white/10" />

                <a
                  href="https://mitzvahalert.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setSidebarOpen(false)}
                  className="w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-ink-800 dark:text-[#F1ECE2] hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
                >
                  <HeartHandshake className="h-4 w-4 shrink-0" />
                  <span>Tzedakah (Mitzvah Alert)</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-50 ml-auto shrink-0" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => {
                    setSidebarOpen(false);
                    onChangeView('settings');
                  }}
                  className={`w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                    activeView === 'settings'
                      ? 'bg-ink-900 text-white dark:bg-[#F1ECE2] dark:text-[#141311]'
                      : 'text-ink-800 dark:text-[#F1ECE2] hover:bg-parchment-100 dark:hover:bg-white/10'
                  }`}
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  <span>Settings</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSidebarOpen(false);
                    onChangeView('export-data');
                  }}
                  className={`w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                    activeView === 'export-data'
                      ? 'bg-ink-900 text-white dark:bg-[#F1ECE2] dark:text-[#141311]'
                      : 'text-ink-800 dark:text-[#F1ECE2] hover:bg-parchment-100 dark:hover:bg-white/10'
                  }`}
                >
                  <Database className="h-4 w-4 shrink-0" />
                  <span>Export / Import Data</span>
                </button>
              </div>
            </nav>
          </div>,
          document.body,
        )}

    </header>
  );
}
