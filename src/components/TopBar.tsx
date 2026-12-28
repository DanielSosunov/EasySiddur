import { BookOpen, ChevronDown, Coffee, Database, ExternalLink, Gamepad2, GraduationCap, HeartHandshake, Languages, LayoutGrid, Map as MapIcon, Menu, MessageCircleHeart, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { NUSACH_OPTIONS, PRAYER_OPTIONS } from '../data/metadata';
import type { PrayerId, ReaderSettings } from '../types/prayer';

export type AppView = 'pray' | 'study' | 'game-amidah' | 'alef-bet' | 'shema-kavana' | 'hitbodedut' | 'settings' | 'export-data';
export type AmidahViewMode = 'map' | 'list';

interface TopBarProps {
  settings: ReaderSettings;
  activeView: AppView;
  amidahViewMode?: AmidahViewMode;
  onChangeAmidahViewMode?: (mode: AmidahViewMode) => void;
  onChangeView: (view: AppView) => void;
  onChangePrayer: (prayer: PrayerId) => void;
}

const DEFAULT_LABEL_FONT_PX = 14;
const MIN_LABEL_FONT_PX = 10;

export function TopBar({
  settings,
  activeView,
  amidahViewMode = 'map',
  onChangeAmidahViewMode,
  onChangeView,
  onChangePrayer,
}: TopBarProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [prayerOpen, setPrayerOpen] = useState(false);
  const [labelFontPx, setLabelFontPx] = useState(DEFAULT_LABEL_FONT_PX);

  const headerRef = useRef<HTMLDivElement>(null);
  const nusachLabelRef = useRef<HTMLSpanElement>(null);
  const prayerLabelRef = useRef<HTMLSpanElement>(null);

  const activeNusach = NUSACH_OPTIONS[0];
  const activePrayer = PRAYER_OPTIONS.find((p) => p.id === settings.prayer) ?? PRAYER_OPTIONS[0];

  useLayoutEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const fitLabels = () => {
      const nusachEl = nusachLabelRef.current;
      const prayerEl = prayerLabelRef.current;
      if (!nusachEl || !prayerEl) return;

      let size = DEFAULT_LABEL_FONT_PX;
      nusachEl.style.fontSize = `${size}px`;
      prayerEl.style.fontSize = `${size}px`;

      while (
        size > MIN_LABEL_FONT_PX &&
        (nusachEl.scrollWidth > nusachEl.clientWidth || prayerEl.scrollWidth > prayerEl.clientWidth)
      ) {
        size -= 1;
        nusachEl.style.fontSize = `${size}px`;
        prayerEl.style.fontSize = `${size}px`;
      }

      setLabelFontPx(size);
    };

    fitLabels();

    const observer = new ResizeObserver(fitLabels);
    observer.observe(header);
    return () => observer.disconnect();
  }, [activeNusach.label, activePrayer.label]);

  useEffect(() => {
    if (!prayerOpen && !sidebarOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [prayerOpen, sidebarOpen]);

  const isKavana = activeView === 'shema-kavana' || activeView === 'hitbodedut';
  const isGameMap = activeView === 'game-amidah' && amidahViewMode === 'map';
  const showPrayerSelector = !isKavana && activeView !== 'game-amidah' && activeView !== 'alef-bet';

  return (
    <header
      className={`no-print ${
        isKavana
          ? 'bg-transparent'
          : isGameMap
            ? 'bg-parchment-50/90 dark:bg-[#141311]/90 backdrop-blur-md'
            : 'border-b border-parchment-200 dark:border-white/10 bg-parchment-50/95 dark:bg-[#141311]/95 backdrop-blur-md'
      }`}
    >
      <div
        ref={headerRef}
        className={`mx-auto flex items-center justify-between gap-2.5 sm:gap-3 ${
          isGameMap ? 'max-w-5xl px-3 sm:px-4 py-2.5' : 'max-w-4xl px-4 py-3'
        }`}
      >
        {/* Left: Menu Button (+ Map/List in Game Map mode, or Nusach & Prayer otherwise) */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={() => {
              setSidebarOpen(true);
              setPrayerOpen(false);
            }}
            className={`h-9 w-9 shrink-0 rounded-xl border flex items-center justify-center transition-colors ${
              isKavana
                ? 'border-white/15 bg-white/5 text-[#F4EFE6] hover:bg-white/10'
                : 'border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] text-ink-900 dark:text-[#F1ECE2] hover:bg-parchment-100 dark:hover:bg-white/10'
            }`}
            aria-label="Open navigation menu"
            aria-expanded={sidebarOpen}
          >
            <Menu className="h-4 w-4" />
          </button>

          {isGameMap ? (
            <div
              role="group"
              aria-label="Amidah view mode"
              className="inline-flex items-center gap-0.5 rounded-xl border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] p-0.5 shadow-sm"
            >
              <button
                type="button"
                onClick={() => onChangeAmidahViewMode?.('map')}
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold bg-ink-900 text-parchment-50 dark:bg-brass-500 dark:text-[#1C1A17] transition-colors"
              >
                <MapIcon className="h-3.5 w-3.5" />
                <span>Map</span>
              </button>
              <button
                type="button"
                onClick={() => onChangeAmidahViewMode?.('list')}
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-ink-600 dark:text-white/75 hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>List</span>
              </button>
            </div>
          ) : (
            <div className="relative min-w-0">
              <div className="max-w-full flex items-center gap-1.5 rounded-lg px-2 py-1 text-left">
                <div className="min-w-0">
                  <div
                    className={`text-[11px] uppercase tracking-wider font-medium leading-none ${
                      isKavana ? 'text-[#E5C158]' : 'text-brass-600 dark:text-brass-500'
                    }`}
                  >
                    Nusach
                  </div>
                  <div
                    className={`flex items-center gap-1.5 font-semibold min-w-0 ${
                      isKavana ? 'text-[#FAF6EE]' : 'text-ink-900 dark:text-[#F1ECE2]'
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

          {/* Prayer Dropdown Selector */}
          {showPrayerSelector && (
            <div className="relative min-w-0">
          <button
            type="button"
            onClick={() => {
              setPrayerOpen((o) => !o);
            }}
            className="max-w-full flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-left hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors border border-parchment-200/80 dark:border-white/10"
            aria-expanded={prayerOpen}
            aria-label="Select prayer"
          >
            <div className="min-w-0">
              <div className="text-[11px] uppercase tracking-wider font-medium text-brass-600 dark:text-brass-500 leading-none">
                Prayer
              </div>
              <div className="flex items-center gap-1.5 font-semibold text-ink-900 dark:text-[#F1ECE2] min-w-0">
                <span
                  ref={prayerLabelRef}
                  style={{ fontSize: `${labelFontPx}px` }}
                  className="truncate"
                >
                  {activePrayer.label}
                </span>
                <ChevronDown className="h-3.5 w-3.5 opacity-60 shrink-0" />
              </div>
            </div>
          </button>

          {prayerOpen &&
            createPortal(
              <div
                className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
                onClick={() => setPrayerOpen(false)}
                role="dialog"
                aria-modal="true"
                aria-label="Select prayer"
              >
                <div
                  className="w-full max-w-sm max-h-[75dvh] flex flex-col rounded-2xl border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] shadow-2xl"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="shrink-0 flex items-center justify-between px-5 py-3 border-b border-parchment-200 dark:border-white/10">
                    <h2 className="text-sm font-semibold text-ink-900 dark:text-[#F1ECE2]">
                      Select Prayer
                    </h2>
                    <button
                      type="button"
                      onClick={() => setPrayerOpen(false)}
                      className="h-8 w-8 flex items-center justify-center rounded-lg text-ink-500 dark:text-white/60 hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
                      aria-label="Close prayer selector"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="overflow-y-auto flex-1 p-2 space-y-1">
                    {PRAYER_OPTIONS.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        disabled={!p.available}
                        onClick={() => {
                          if (p.available) {
                            onChangePrayer(p.id);
                            setPrayerOpen(false);
                          }
                        }}
                        className={`w-full text-left rounded-xl px-3 py-2.5 transition-colors flex items-center justify-between gap-2 ${
                          p.id === settings.prayer
                            ? 'bg-parchment-100 dark:bg-white/10 font-semibold'
                            : p.available
                              ? 'hover:bg-parchment-50 dark:hover:bg-white/5'
                              : 'opacity-55 cursor-not-allowed'
                        }`}
                      >
                        <span className="text-sm text-ink-900 dark:text-[#F1ECE2]">{p.label}</span>
                        <span className="hebrew-text font-he-frank text-sm text-ink-500 dark:text-white/60">
                          {p.hebrewLabel}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>,
              document.body,
            )}
            </div>
          )}
        </div>

        {/* Right: Nusach in Game Map mode, or Logo in normal views */}
        {isGameMap ? (
          <div className="text-right min-w-0 shrink-0">
            <div className="text-[10px] uppercase tracking-wider font-medium text-brass-600 dark:text-brass-500 leading-none">
              Nusach
            </div>
            <div className="text-xs sm:text-sm font-semibold text-ink-900 dark:text-[#F1ECE2] truncate mt-0.5">
              {activeNusach.label}
            </div>
          </div>
        ) : (
          !isKavana && (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onChangeView('pray')}
                className="h-9 w-9 shrink-0 rounded-xl bg-ink-900 dark:bg-brass-500 text-parchment-50 flex items-center justify-center shadow-sm hover:opacity-90 transition-opacity"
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
                  <div className="h-8 w-8 rounded-lg bg-ink-900 dark:bg-brass-500 text-parchment-50 flex items-center justify-center">
                    <BookOpen className="h-4 w-4" strokeWidth={1.9} />
                  </div>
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

                <button
                  type="button"
                  onClick={() => {
                    onChangeView('pray');
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                    activeView === 'pray'
                      ? 'bg-ink-900 text-parchment-50 dark:bg-brass-500 dark:text-white'
                      : 'text-ink-800 dark:text-[#F1ECE2] hover:bg-parchment-100 dark:hover:bg-white/10'
                  }`}
                >
                  <BookOpen className="h-4 w-4" />
                  <span>Pray</span>
                </button>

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

                <div className="my-2 border-t border-parchment-200 dark:border-white/10" />

                <button
                  type="button"
                  onClick={() => {
                    onChangeView('shema-kavana');
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                    activeView === 'shema-kavana'
                      ? 'bg-ink-900 text-parchment-50 dark:bg-brass-500 dark:text-white'
                      : 'text-ink-800 dark:text-[#F1ECE2] hover:bg-parchment-100 dark:hover:bg-white/10'
                  }`}
                >
                  <Sparkles className="h-4 w-4 shrink-0" />
                  <span>Kabbalah - Shema Declaration</span>
                </button>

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
