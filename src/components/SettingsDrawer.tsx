import { AlignRight, LayoutGrid, Moon, Printer, RotateCcw, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { HebrewFont, ReaderSettings, TextScale, TranslitStyle } from '../types/prayer';

interface SettingsDrawerProps {
  settings: ReaderSettings;
  onUpdate: (patch: Partial<ReaderSettings>) => void;
  onToggleLayer: (layer: 'showHebrew' | 'showTranslit' | 'showEnglish') => void;
  onToggleDark: () => void;
  onPrint: () => void;
  onResetAllFlashcards: () => void;
  onClose: () => void;
}

const FONT_OPTIONS: { id: HebrewFont; label: string; className: string; desc: string }[] = [
  { id: 'frank', label: 'Frank Ruhl', className: 'font-he-frank', desc: 'Classic siddur serif' },
  { id: 'noto', label: 'Noto Serif', className: 'font-he-noto', desc: 'Crisp wide vowels' },
  { id: 'heebo', label: 'Heebo', className: 'font-he-heebo', desc: 'Clean modern sans' },
];

const SCALE_OPTIONS: { id: TextScale; label: string }[] = [
  { id: 'sm', label: 'S' },
  { id: 'md', label: 'M' },
  { id: 'lg', label: 'L' },
  { id: 'xl', label: 'XL' },
];

const LAYERS: { key: 'showHebrew' | 'showTranslit' | 'showEnglish'; short: string; label: string }[] = [
  { key: 'showHebrew', short: 'עב', label: 'Hebrew' },
  { key: 'showTranslit', short: 'Aa', label: 'Translit' },
  { key: 'showEnglish', short: 'EN', label: 'English' },
];

export function SettingsDrawer({
  settings,
  onUpdate,
  onToggleLayer,
  onToggleDark,
  onPrint,
  onResetAllFlashcards,
  onClose,
}: SettingsDrawerProps) {
  const [confirmResetAll, setConfirmResetAll] = useState(false);
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const activeCount = LAYERS.filter((l) => settings[l.key]).length;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Settings"
    >
      <div
        className="w-full max-w-2xl max-h-[75dvh] flex flex-col rounded-2xl border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="shrink-0 flex items-center justify-between px-5 py-3 border-b border-parchment-200 dark:border-white/10">
          <h2 className="text-sm font-semibold text-ink-900 dark:text-[#F1ECE2]">
            Settings
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="h-8 w-8 flex items-center justify-center rounded-lg text-ink-500 dark:text-white/60 hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
            aria-label="Close settings"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto flex-1 p-4 sm:p-5 grid gap-4 sm:gap-5 sm:grid-cols-2">
          {/* Visible Layers & Nikud */}
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-500 dark:text-white/50 mb-2">
              Text Layers &amp; Vowels
            </div>
            <div className="flex flex-wrap gap-1.5">
              {LAYERS.map((layer) => {
                const active = settings[layer.key];
                const locked = active && activeCount === 1;
                return (
                  <button
                    key={layer.key}
                    type="button"
                    onClick={() => onToggleLayer(layer.key)}
                    disabled={locked}
                    title={locked ? 'At least one layer must remain visible' : `Toggle ${layer.label}`}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all border flex items-center gap-1.5 ${
                      active
                        ? 'bg-ink-900 text-white border-ink-900 dark:bg-[#F1ECE2] dark:text-[#141311] dark:border-[#F1ECE2] shadow-sm'
                        : 'bg-parchment-50 dark:bg-white/5 text-ink-700 dark:text-white/70 border-parchment-300/80 dark:border-white/10 hover:bg-parchment-100 dark:hover:bg-white/10'
                    } ${locked ? 'cursor-default' : 'cursor-pointer'}`}
                  >
                    <span className={layer.key === 'showHebrew' ? 'font-he-frank text-sm leading-none' : 'opacity-80'}>
                      {layer.short}
                    </span>
                    <span>{layer.label}</span>
                  </button>
                );
              })}

              <button
                type="button"
                disabled={!settings.showHebrew}
                onClick={() => onUpdate({ showNikud: !settings.showNikud })}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all border flex items-center gap-1 ${
                  !settings.showHebrew
                    ? 'opacity-45 cursor-not-allowed bg-parchment-50 dark:bg-white/5 text-ink-500 dark:text-white/50 border-parchment-300/80 dark:border-white/10'
                    : settings.showNikud
                      ? 'bg-brass-500/15 text-brass-600 dark:text-[#E2B869] border-brass-500/40'
                      : 'bg-parchment-50 dark:bg-white/5 text-ink-500 dark:text-white/60 border-parchment-300/80 dark:border-white/10'
                }`}
                title={
                  settings.showHebrew
                    ? 'Toggle Hebrew vowels (nikud)'
                    : 'Enable Hebrew to toggle Nikud'
                }
              >
                <span className="font-he-frank text-sm leading-none">
                  {settings.showNikud ? 'בָּ' : 'ב'}
                </span>
                <span>Nikud {settings.showNikud ? 'On' : 'Off'}</span>
              </button>
            </div>
          </div>

          {/* Reading Mode (Sentence vs Vocab) */}
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-500 dark:text-white/50 mb-2">
              Reading Mode
            </div>
            <div
              className="grid grid-cols-2 rounded-lg bg-parchment-100 dark:bg-white/10 p-1"
              role="group"
              aria-label="Reading mode"
            >
              <button
                type="button"
                onClick={() => onUpdate({ displayMode: 'sentence' })}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                  settings.displayMode === 'sentence'
                    ? 'bg-white dark:bg-[#2A2621] text-ink-900 dark:text-white shadow-sm'
                    : 'text-ink-700 dark:text-white/65 hover:text-ink-900'
                }`}
              >
                <AlignRight className="h-3.5 w-3.5" />
                <span>Sentence</span>
              </button>
              <button
                type="button"
                onClick={() => onUpdate({ displayMode: 'vocab' })}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                  settings.displayMode === 'vocab'
                    ? 'bg-white dark:bg-[#2A2621] text-ink-900 dark:text-white shadow-sm'
                    : 'text-ink-700 dark:text-white/65 hover:text-ink-900'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>Vocab</span>
              </button>
            </div>
          </div>

          {/* Hebrew Font Picker with Live Nikud Preview */}
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-1 mb-2">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-500 dark:text-white/50">
                Hebrew Font (Nikud Preview)
              </div>
              {!settings.showHebrew && (
                <span className="text-[10px] text-ink-500/80 dark:text-white/40">
                  Enable Hebrew to select this option
                </span>
              )}
            </div>
            <div className={`grid grid-cols-3 gap-1.5 ${!settings.showHebrew ? 'opacity-45' : ''}`}>
              {FONT_OPTIONS.map((font) => (
                <button
                  key={font.id}
                  type="button"
                  disabled={!settings.showHebrew}
                  onClick={() => onUpdate({ hebrewFont: font.id })}
                  title={settings.showHebrew ? font.desc : 'Enable Hebrew to select a font'}
                  className={`rounded-lg border px-2 py-1.5 text-center transition-all ${
                    !settings.showHebrew ? 'cursor-not-allowed' : ''
                  } ${
                    settings.hebrewFont === font.id
                      ? 'border-brass-500 bg-brass-500/10 text-ink-900 dark:text-white'
                      : 'border-parchment-200 dark:border-white/15 hover:bg-parchment-100 dark:hover:bg-white/5'
                  }`}
                >
                  <div className={`hebrew-text text-base leading-snug ${font.className}`}>שָׁלוֹם</div>
                  <div className="text-[10px] text-ink-500 dark:text-white/55 mt-0.5 truncate">
                    {font.label}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Hebrew Text Size */}
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-500 dark:text-white/50 mb-2">
              Hebrew Text Size
            </div>
            <div className="grid grid-cols-4 gap-1 rounded-lg bg-parchment-100 dark:bg-white/10 p-1">
              {SCALE_OPTIONS.map((scale) => (
                <button
                  key={scale.id}
                  type="button"
                  onClick={() => onUpdate({ textScale: scale.id })}
                  className={`py-1.5 rounded-md text-xs font-semibold transition-all ${
                    settings.textScale === scale.id
                      ? 'bg-white dark:bg-[#2A2621] text-ink-900 dark:text-white shadow-sm'
                      : 'text-ink-700 dark:text-white/65'
                  }`}
                >
                  {scale.label}
                </button>
              ))}
            </div>
          </div>

          {/* English Text Size (Trans / Translit) */}
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-500 dark:text-white/50 mb-2">
              English Size (Trans / Translit)
            </div>
            <div className="grid grid-cols-4 gap-1 rounded-lg bg-parchment-100 dark:bg-white/10 p-1">
              {SCALE_OPTIONS.map((scale) => (
                <button
                  key={scale.id}
                  type="button"
                  onClick={() => onUpdate({ englishTextScale: scale.id })}
                  className={`py-1.5 rounded-md text-xs font-semibold transition-all ${
                    (settings.englishTextScale ?? settings.textScale) === scale.id
                      ? 'bg-white dark:bg-[#2A2621] text-ink-900 dark:text-white shadow-sm'
                      : 'text-ink-700 dark:text-white/65'
                  }`}
                >
                  {scale.label}
                </button>
              ))}
            </div>
          </div>

          {/* Transliteration Style */}
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-1 mb-2">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-500 dark:text-white/50">
                Transliteration
              </div>
              {!settings.showTranslit && (
                <span className="text-[10px] text-ink-500/80 dark:text-white/40">
                  Enable Translit to select this option
                </span>
              )}
            </div>
            <div className={`grid grid-cols-2 gap-1.5 ${!settings.showTranslit ? 'opacity-45' : ''}`}>
              {(
                [
                  { id: 'beginner', label: 'Beginner', sample: 'te-hi-la-TE-cha' },
                  { id: 'advanced', label: 'Advanced', sample: 'tehilaTEcha' },
                ] as { id: TranslitStyle; label: string; sample: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  disabled={!settings.showTranslit}
                  onClick={() => onUpdate({ translitStyle: opt.id })}
                  title={settings.showTranslit ? undefined : 'Enable Translit to select this option'}
                  className={`rounded-lg border px-2 py-1.5 text-center transition-all ${
                    !settings.showTranslit ? 'cursor-not-allowed' : ''
                  } ${
                    settings.translitStyle === opt.id
                      ? 'border-brass-500 bg-brass-500/10 text-ink-900 dark:text-white'
                      : 'border-parchment-200 dark:border-white/15 hover:bg-parchment-100 dark:hover:bg-white/5'
                  }`}
                >
                  <div className="text-xs font-semibold">{opt.label}</div>
                  <div className="font-translit text-[11px] text-brass-600 dark:text-[#E2B869] mt-0.5 truncate">
                    {opt.sample}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Shul Cues */}
          <div className="sm:col-span-2">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-500 dark:text-white/50 mb-2">
              Study Helpers
            </div>
            <label className="flex items-center justify-between gap-3 rounded-lg border border-parchment-200 dark:border-white/15 px-3 py-2 cursor-pointer hover:bg-parchment-50 dark:hover:bg-white/5">
              <div>
                <div className="text-xs font-semibold text-ink-900 dark:text-[#F1ECE2]">
                  Posture &amp; Custom Cues
                </div>
                <div className="text-[11px] text-ink-500 dark:text-white/55">
                  Bowing, kavanah &amp; notes
                </div>
              </div>
              <input
                type="checkbox"
                checked={settings.showCues}
                onChange={(e) => onUpdate({ showCues: e.target.checked })}
                className="h-4 w-4 accent-[#A67C32]"
              />
            </label>
          </div>

          {/* Appearance & Print */}
          <div className="sm:col-span-2">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-500 dark:text-white/50 mb-2">
              Appearance &amp; Print
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={onToggleDark}
                className="flex items-center justify-center gap-2 rounded-lg border border-parchment-200 dark:border-white/15 px-3 py-2 text-xs font-semibold text-ink-900 dark:text-[#F1ECE2] hover:bg-parchment-50 dark:hover:bg-white/5 transition-colors"
              >
                {settings.darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                <span>{settings.darkMode ? 'Light Mode' : 'Dark Mode'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onPrint();
                }}
                className="flex items-center justify-center gap-2 rounded-lg border border-parchment-200 dark:border-white/15 px-3 py-2 text-xs font-semibold text-ink-900 dark:text-[#F1ECE2] hover:bg-parchment-50 dark:hover:bg-white/5 transition-colors"
              >
                <Printer className="h-4 w-4" />
                <span>Print Study Sheet</span>
              </button>
            </div>
          </div>

          {/* Study & Progress */}
          <div className="sm:col-span-2 pt-2 border-t border-parchment-200 dark:border-white/10">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-500 dark:text-white/50 mb-2">
              Study &amp; Progress
            </div>
            {!confirmResetAll ? (
              <button
                type="button"
                onClick={() => setConfirmResetAll(true)}
                className="w-full flex items-center justify-center gap-2 rounded-lg border border-rose-300/80 dark:border-rose-500/30 px-3 py-2 text-xs font-semibold text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset All Flashcard Progress</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onResetAllFlashcards();
                    setConfirmResetAll(false);
                  }}
                  className="flex-1 rounded-lg bg-rose-600 px-3 py-2 text-xs font-semibold text-white hover:bg-rose-700 transition-colors"
                >
                  Yes, Reset All Progress
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmResetAll(false)}
                  className="rounded-lg border border-parchment-200 dark:border-white/15 px-3 py-2 text-xs font-medium text-ink-600 dark:text-white/70 hover:bg-parchment-50 dark:hover:bg-white/5"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
