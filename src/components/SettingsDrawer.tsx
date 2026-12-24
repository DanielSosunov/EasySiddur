import { AlignRight, LayoutGrid, X } from 'lucide-react';
import { useEffect } from 'react';
import type { HebrewFont, ReaderSettings, TextScale, TranslitStyle } from '../types/prayer';

interface SettingsDrawerProps {
  settings: ReaderSettings;
  onUpdate: (patch: Partial<ReaderSettings>) => void;
  onToggleLayer: (layer: 'showHebrew' | 'showTranslit' | 'showEnglish') => void;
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

export function SettingsDrawer({ settings, onUpdate, onToggleLayer, onClose }: SettingsDrawerProps) {
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const activeCount = LAYERS.filter((l) => settings[l.key]).length;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Display & Reading Settings"
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-parchment-200 dark:border-white/10">
          <h2 className="text-sm font-semibold text-ink-900 dark:text-[#F1ECE2]">
            Display &amp; Reading Settings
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
        <div className="p-5 grid gap-5 sm:grid-cols-2">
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

              {settings.showHebrew && (
                <button
                  type="button"
                  onClick={() => onUpdate({ showNikud: !settings.showNikud })}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all border flex items-center gap-1 ${
                    settings.showNikud
                      ? 'bg-brass-500/15 text-brass-600 dark:text-[#E2B869] border-brass-500/40'
                      : 'bg-parchment-50 dark:bg-white/5 text-ink-500 dark:text-white/60 border-parchment-300/80 dark:border-white/10'
                  }`}
                  title="Toggle Hebrew vowels (nikud)"
                >
                  <span className="font-he-frank text-sm leading-none">
                    {settings.showNikud ? 'בָּ' : 'ב'}
                  </span>
                  <span>Nikud {settings.showNikud ? 'On' : 'Off'}</span>
                </button>
              )}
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

          {/* Quick Presets */}
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-500 dark:text-white/50 mb-2">
              Quick View Presets
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[
                { label: 'All 3', patch: { showHebrew: true, showTranslit: true, showEnglish: true } },
                { label: 'Hebrew Only', patch: { showHebrew: true, showTranslit: false, showEnglish: false } },
                { label: 'Translit Only', patch: { showHebrew: false, showTranslit: true, showEnglish: false } },
                { label: 'English Only', patch: { showHebrew: false, showTranslit: false, showEnglish: true } },
                { label: 'Heb + EN', patch: { showHebrew: true, showTranslit: false, showEnglish: true } },
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => onUpdate(preset.patch)}
                  className="px-2.5 py-1 rounded-md text-xs font-medium border border-parchment-200 dark:border-white/15 hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Hebrew Font Picker with Live Nikud Preview */}
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-500 dark:text-white/50 mb-2">
              Hebrew Font (Nikud Preview)
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {FONT_OPTIONS.map((font) => (
                <button
                  key={font.id}
                  type="button"
                  onClick={() => onUpdate({ hebrewFont: font.id })}
                  title={font.desc}
                  className={`rounded-lg border px-2 py-1.5 text-center transition-all ${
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

          {/* Text Size */}
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-500 dark:text-white/50 mb-2">
              Text Size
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

          {/* Transliteration Style */}
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-500 dark:text-white/50 mb-2">
              Transliteration
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  { id: 'beginner', label: 'Beginner', sample: 'te-hi-la-TE-cha' },
                  { id: 'advanced', label: 'Advanced', sample: 'tehilaTEcha' },
                ] as { id: TranslitStyle; label: string; sample: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onUpdate({ translitStyle: opt.id })}
                  className={`rounded-lg border px-2 py-1.5 text-center transition-all ${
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
        </div>
      </div>
    </div>
  );
}
