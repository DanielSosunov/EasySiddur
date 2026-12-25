import { BookOpen, ChevronDown, GraduationCap, HeartHandshake, Menu, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { NUSACH_OPTIONS, PRAYER_OPTIONS } from '../data/edot-hamizrach/aleinu';
import type { NusachId, PrayerId, ReaderSettings } from '../types/prayer';

interface TopBarProps {
  settings: ReaderSettings;
  activeView: 'pray' | 'study' | 'shema-kavana' | 'hitbodedut' | 'settings';
  dueCount?: number;
  onChangeView: (view: 'pray' | 'study' | 'shema-kavana' | 'hitbodedut' | 'settings') => void;
  onChangeNusach: (nusach: NusachId) => void;
  onChangePrayer: (prayer: PrayerId) => void;
}

const DEFAULT_LABEL_FONT_PX = 14;
const MIN_LABEL_FONT_PX = 10;

export function TopBar({
  settings,
  activeView,
  dueCount = 0,
  onChangeView,
  onChangeNusach,
  onChangePrayer,
}: TopBarProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [kabbalahOpen, setKabbalahOpen] = useState(false);
  const [tzedakahOpen, setTzedakahOpen] = useState(false);
  const [nusachOpen, setNusachOpen] = useState(false);
  const [prayerOpen, setPrayerOpen] = useState(false);
  const [labelFontPx, setLabelFontPx] = useState(DEFAULT_LABEL_FONT_PX);

  const headerRef = useRef<HTMLDivElement>(null);
  const nusachLabelRef = useRef<HTMLSpanElement>(null);
  const prayerLabelRef = useRef<HTMLSpanElement>(null);

  const activeNusach = NUSACH_OPTIONS.find((n) => n.id === settings.nusach) ?? NUSACH_OPTIONS[0];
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
    if (!nusachOpen && !prayerOpen && !sidebarOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [nusachOpen, prayerOpen, sidebarOpen]);

  const isKavana = activeView === 'shema-kavana' || activeView === 'hitbodedut';

  return (
    <header
      className={`no-print ${
        isKavana
          ? 'bg-transparent'
          : 'border-b border-parchment-200 dark:border-white/10 bg-parchment-50/95 dark:bg-[#141311]/95 backdrop-blur-md'
      }`}
    >
      <div
        ref={headerRef}
        className="mx-auto max-w-4xl px-4 py-3 flex items-center justify-between gap-2.5 sm:gap-3"
      >
        {/* Left: Sidebar Menu + Nusach (& Prayer when not in Kavana view) */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={() => {
              setSidebarOpen(true);
              setNusachOpen(false);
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

          <div className="relative min-w-0">
            <button
              type="button"
              onClick={() => {
                setNusachOpen((o) => !o);
                setPrayerOpen(false);
              }}
              className={`max-w-full flex items-center gap-1.5 rounded-lg px-2 py-1 text-left transition-colors ${
                isKavana
                  ? 'hover:bg-white/10'
                  : 'hover:bg-parchment-100 dark:hover:bg-white/10'
              }`}
              aria-expanded={nusachOpen}
              aria-label="Select nusach"
            >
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
                  <ChevronDown className="h-3.5 w-3.5 opacity-60 shrink-0" />
                </div>
              </div>
            </button>

            {nusachOpen &&
              createPortal(
                <div
                  className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
                  onClick={() => setNusachOpen(false)}
                  role="dialog"
                  aria-modal="true"
                  aria-label="Select nusach"
                >
                  <div
                    className="w-full max-w-sm max-h-[75dvh] flex flex-col rounded-2xl border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] shadow-2xl"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="shrink-0 flex items-center justify-between px-5 py-3 border-b border-parchment-200 dark:border-white/10">
                      <h2 className="text-sm font-semibold text-ink-900 dark:text-[#F1ECE2]">
                        Select Nusach
                      </h2>
                      <button
                        type="button"
                        onClick={() => setNusachOpen(false)}
                        className="h-8 w-8 flex items-center justify-center rounded-lg text-ink-500 dark:text-white/60 hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
                        aria-label="Close nusach selector"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="overflow-y-auto flex-1 p-2 space-y-1">
                      {NUSACH_OPTIONS.map((option) => (
                        <button
                          key={option.id}
                          type="button"
                          disabled={!option.available}
                          onClick={() => {
                            if (option.available) {
                              onChangeNusach(option.id);
                              setNusachOpen(false);
                            }
                          }}
                          className={`w-full text-left rounded-xl px-3 py-2.5 transition-colors flex items-start justify-between gap-2 ${
                            option.id === settings.nusach
                              ? 'bg-parchment-100 dark:bg-white/10'
                              : option.available
                                ? 'hover:bg-parchment-50 dark:hover:bg-white/5'
                                : 'opacity-55 cursor-not-allowed'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-semibold text-ink-900 dark:text-[#F1ECE2]">
                                {option.label}
                              </span>
                              <span className="hebrew-text font-he-frank text-sm text-ink-500 dark:text-white/60">
                                {option.hebrewLabel}
                              </span>
                            </div>
                            <p className="text-xs text-ink-500 dark:text-white/55 mt-0.5 leading-snug">
                              {option.description}
                            </p>
                          </div>
                          {!option.available && (
                            <span className="shrink-0 rounded-full bg-parchment-200/80 dark:bg-white/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-ink-700 dark:text-white/70">
                              Soon
                            </span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>,
                document.body,
              )}
          </div>

          {/* Prayer Dropdown Selector */}
          {!isKavana && (
            <div className="relative min-w-0">
          <button
            type="button"
            onClick={() => {
              setPrayerOpen((o) => !o);
              setNusachOpen(false);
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

        {/* Right: Logo */}
        {!isKavana && (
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

              <div className="p-3 space-y-1 flex-1">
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
                  className={`w-full flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                    activeView === 'study'
                      ? 'bg-ink-900 text-parchment-50 dark:bg-brass-500 dark:text-white'
                      : 'text-ink-800 dark:text-[#F1ECE2] hover:bg-parchment-100 dark:hover:bg-white/10'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <GraduationCap className="h-4 w-4" />
                    <span>Study</span>
                  </span>
                  {dueCount > 0 && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                        activeView === 'study'
                          ? 'bg-white/20 text-white'
                          : 'bg-brass-500/15 text-brass-700 dark:text-brass-300'
                      }`}
                    >
                      {dueCount}
                    </span>
                  )}
                </button>

                <div className="my-2 border-t border-parchment-200 dark:border-white/10" />

                {/* Kabbalah Dropdown */}
                <div>
                  <button
                    type="button"
                    onClick={() => setKabbalahOpen((o) => !o)}
                    aria-expanded={kabbalahOpen}
                    className={`w-full flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                      activeView === 'shema-kavana' || activeView === 'hitbodedut'
                        ? 'text-brass-600 dark:text-[#E2B869] bg-brass-500/10'
                        : 'text-ink-800 dark:text-[#F1ECE2] hover:bg-parchment-100 dark:hover:bg-white/10'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Sparkles className="h-4 w-4" />
                      <span>Kabbalah</span>
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 opacity-60 transition-transform ${
                        kabbalahOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {kabbalahOpen && (
                    <div className="mt-1 pl-7 space-y-1">
                      <button
                        type="button"
                        onClick={() => {
                          onChangeView('shema-kavana');
                          setSidebarOpen(false);
                        }}
                        className={`w-full flex items-center rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                          activeView === 'shema-kavana'
                            ? 'bg-ink-900 text-parchment-50 dark:bg-brass-500 dark:text-white'
                            : 'text-ink-700 dark:text-white/80 hover:bg-parchment-100 dark:hover:bg-white/10'
                        }`}
                      >
                        Shema Declaration
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onChangeView('hitbodedut');
                          setSidebarOpen(false);
                        }}
                        className={`w-full flex items-center rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                          activeView === 'hitbodedut'
                            ? 'bg-ink-900 text-parchment-50 dark:bg-brass-500 dark:text-white'
                            : 'text-ink-700 dark:text-white/80 hover:bg-parchment-100 dark:hover:bg-white/10'
                        }`}
                      >
                        Hitbodedut (Personal Prayer)
                      </button>
                    </div>
                  )}
                </div>

                {/* Tzedakah Dropdown */}
                <div>
                  <button
                    type="button"
                    onClick={() => setTzedakahOpen((o) => !o)}
                    aria-expanded={tzedakahOpen}
                    className="w-full flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-ink-800 dark:text-[#F1ECE2] hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
                  >
                    <span className="flex items-center gap-3">
                      <HeartHandshake className="h-4 w-4" />
                      <span>Tzedakah</span>
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 opacity-60 transition-transform ${
                        tzedakahOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {tzedakahOpen && (
                    <div className="mt-1 pl-7 space-y-1">
                      <a
                        href="https://mitzvahalert.org"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setSidebarOpen(false)}
                        className="w-full flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-ink-700 dark:text-white/80 hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
                      >
                        <img
                          src="https://www.google.com/s2/favicons?domain=mitzvahalert.org&sz=64"
                          alt="Mitzvah Alert logo"
                          className="h-4 w-4 rounded-sm shrink-0"
                        />
                        <span>Mitzvah Alert</span>
                      </a>
                    </div>
                  )}
                </div>

                <div className="my-2 border-t border-parchment-200 dark:border-white/10" />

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
              </div>
            </nav>
          </div>,
          document.body,
        )}

    </header>
  );
}
