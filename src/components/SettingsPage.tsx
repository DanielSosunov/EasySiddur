import { AlignRight, ArrowLeft, LayoutGrid, Moon, Printer, RotateCcw, Sun } from 'lucide-react';
import { useState } from 'react';
import { NUSACH_OPTIONS } from '../data/metadata';
import type { BetRafePronunciation, HebrewFont, NusachId, ReaderSettings, TextScale } from '../types/prayer';

interface SettingsPageProps {
  settings: ReaderSettings;
  ashkenaziAvailable: boolean;
  onUpdate: (patch: Partial<ReaderSettings>) => void;
  onSelectNusach: (nusach: NusachId) => void;
  onToggleLayer: (layer: 'showHebrew' | 'showTranslit' | 'showEnglish') => void;
  onToggleDark: () => void;
  onPrint: () => void;
  onResetAllFlashcards: () => void;
  onBackToReader: () => void;
}

const FONT_OPTIONS: { id: HebrewFont; label: string; className: string; desc: string }[] = [
  { id: 'frank', label: 'Frank Ruhl', className: 'font-he-frank', desc: 'Classic siddur serif' },
  { id: 'noto', label: 'Noto Serif', className: 'font-he-noto', desc: 'Crisp wide vowels' },
  { id: 'heebo', label: 'Heebo', className: 'font-he-heebo', desc: 'Clean modern sans' },
];

const PRONUNCIATION_OPTIONS: {
  id: BetRafePronunciation;
  preview: string;
  label: string;
  desc: string;
}[] = [
  {
    id: 'v',
    preview: 'av-ra-HAM',
    label: 'V (Standard)',
    desc: 'Standard Sephardic, Israeli, Caucasian, Persian, Bukhari, and Georgian',
  },
  {
    id: 'b',
    preview: 'ab-ra-HAM',
    label: 'B (Syrian / Iraqi)',
    desc: 'Traditional Syrian (Halabi/Shami) and Iraqi (Bavli) pronunciation',
  },
  {
    id: 'ashkenazi',
    preview: 'e-MES',
    label: 'Ashkenazi',
    desc: 'Standard American Ashkenazi (“o”-style holam, ArtScroll / Metsudah convention)',
  },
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

export function SettingsPage({
  settings,
  ashkenaziAvailable,
  onUpdate,
  onSelectNusach,
  onToggleLayer,
  onToggleDark,
  onPrint,
  onResetAllFlashcards,
  onBackToReader,
}: SettingsPageProps) {
  const [confirmResetAll, setConfirmResetAll] = useState(false);
  const activeCount = LAYERS.filter((l) => settings[l.key]).length;

  return (
    <main className="flex-1 w-full max-w-3xl mx-auto px-4 py-6 sm:py-8">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-ink-900 dark:text-[#F1ECE2]">
            Settings
          </h1>
          <p className="text-xs sm:text-sm text-ink-500 dark:text-white/55 mt-0.5">
            Customize text layers, Hebrew font, sizing, and appearance.
          </p>
        </div>
        <button
          type="button"
          onClick={onBackToReader}
          className="no-print inline-flex items-center gap-1.5 rounded-lg border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] px-3 py-1.5 text-xs font-semibold text-ink-800 dark:text-[#F1ECE2] hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Reader</span>
        </button>
      </div>

      <div className="rounded-2xl border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] shadow-sm p-4 sm:p-6 grid gap-5 sm:gap-6 sm:grid-cols-2">
        {/* Nusach (Prayer Rite) */}
        <div className="sm:col-span-2">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-500 dark:text-white/50 mb-2">
            Nusach (Prayer Text)
          </div>
          <div className="grid grid-cols-2 gap-2" role="group" aria-label="Select nusach">
            {NUSACH_OPTIONS.map((opt) => {
              const active = settings.nusach === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onSelectNusach(opt.id)}
                  className={`rounded-xl border px-3 py-2.5 text-left transition-all flex items-center justify-between gap-2 ${
                    active
                      ? 'border-brass-500 bg-brass-500/10 text-ink-900 dark:text-white shadow-sm'
                      : 'border-parchment-200 dark:border-white/15 hover:bg-parchment-100 dark:hover:bg-white/5 text-ink-800 dark:text-[#F1ECE2]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-semibold truncate">{opt.label}</div>
                    <div className="text-[10px] sm:text-[11px] text-ink-500 dark:text-white/55 truncate mt-0.5">
                      {opt.description}
                    </div>
                  </div>
                  <span
                    className="hebrew-text font-he-frank text-sm sm:text-base text-brass-600 dark:text-[#E2B869] shrink-0"
                    lang="he"
                  >
                    {opt.hebrewLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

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

        {/* Pronunciation (V / B / Ashkenazi) */}
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-1 mb-2">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-500 dark:text-white/50">
              Pronunciation
            </div>
            {!settings.showTranslit ? (
              <span className="text-[10px] text-ink-500/80 dark:text-white/40">
                Enable Translit to select this option
              </span>
            ) : (
              !ashkenaziAvailable && (
                <span className="text-[10px] text-ink-500/80 dark:text-white/40">
                  Ashkenazi available on Ashkenaz prayers
                </span>
              )
            )}
          </div>
          <div className={`grid grid-cols-3 gap-1.5 ${!settings.showTranslit ? 'opacity-45' : ''}`}>
            {PRONUNCIATION_OPTIONS.map((opt) => {
              const isDisabled =
                !settings.showTranslit || (opt.id === 'ashkenazi' && !ashkenaziAvailable);
              const isActive = (settings.betRafePronunciation ?? 'v') === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={isDisabled}
                  onClick={() => onUpdate({ betRafePronunciation: opt.id })}
                  title={
                    !settings.showTranslit
                      ? 'Enable Translit to select pronunciation'
                      : opt.id === 'ashkenazi' && !ashkenaziAvailable
                        ? 'Switch to an Ashkenaz prayer for Ashkenazi pronunciation'
                        : opt.desc
                  }
                  className={`rounded-lg border px-1.5 py-1.5 text-center transition-all ${
                    isDisabled ? 'cursor-not-allowed opacity-50' : ''
                  } ${
                    isActive
                      ? 'border-brass-500 bg-brass-500/10 text-ink-900 dark:text-white'
                      : 'border-parchment-200 dark:border-white/15 hover:bg-parchment-100 dark:hover:bg-white/5'
                  }`}
                >
                  <div className="font-translit text-xs sm:text-sm font-medium leading-snug text-brass-600 dark:text-[#E2B869] truncate">
                    {opt.preview}
                  </div>
                  <div className="text-[10px] text-ink-500 dark:text-white/55 mt-0.5 truncate">
                    {opt.label}
                  </div>
                </button>
              );
            })}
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
              onClick={onPrint}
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
    </main>
  );
}
